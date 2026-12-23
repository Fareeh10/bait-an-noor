import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  BookOpen,
  FileText,
  LogOut,
  Upload,
} from "lucide-react";
import {
  getDownloadURL,
  getMetadata,
  listAll,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import { auth, storage } from "../firebase";

const CLASSES = [
  { id: "buds", name: "Buds", ages: "Ages 3–4" },
  { id: "blooms", name: "Blooms", ages: "Ages 5–7" },
  { id: "blossoms", name: "Blossoms", ages: "Ages 8–10" },
  { id: "brilliants", name: "Brilliants", ages: "Ages 10–12" },
  { id: "beacons", name: "Beacons", ages: "Ages 12–15" },
];

export default function Teacher() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [notes, setNotes] = useState({});
  const [progress, setProgress] = useState({});
  const [messages, setMessages] = useState({});

  useEffect(() => onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
    setAuthReady(true);
    if (!currentUser) {
      navigate("/login", { replace: true });
      return;
    }
    if (!currentUser.email?.toLowerCase().endsWith("teacher@gmail.com")) {
      navigate("/student", { replace: true });
    }
  }), [navigate]);

  useEffect(() => {
    if (!user) return;

    let isCurrent = true;
    async function loadNotes() {
      const nextNotes = {};
      await Promise.all(CLASSES.map(async (classItem) => {
        try {
          const folder = ref(storage, `notes/${classItem.id}`);
          const result = await listAll(folder);
          nextNotes[classItem.id] = await Promise.all(result.items.map(async (fileRef) => {
            const [metadata, url] = await Promise.all([
              getMetadata(fileRef),
              getDownloadURL(fileRef),
            ]);
            return {
              name: metadata.customMetadata?.originalName ?? fileRef.name,
              url,
              createdAt: metadata.timeCreated,
            };
          }));
        } catch {
          nextNotes[classItem.id] = [];
        }
      }));
      if (isCurrent) setNotes(nextNotes);
    }

    loadNotes();
    return () => {
      isCurrent = false;
    };
  }, [user]);

  const username = user?.email?.replace(/teacher@gmail\.com$/i, "") || "Teacher";

  function handleUpload(classItem, file) {
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) {
      setMessages((current) => ({ ...current, [classItem.id]: "Files must be 20 MB or smaller." }));
      return;
    }

    const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.presentationml.presentation"];
    if (!allowedTypes.includes(file.type)) {
      setMessages((current) => ({ ...current, [classItem.id]: "Upload a PDF, Word document, PowerPoint, or JPG/PNG image." }));
      return;
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileRef = ref(storage, `notes/${classItem.id}/${user.uid}/${Date.now()}_${safeName}`);
    const task = uploadBytesResumable(fileRef, file, {
      customMetadata: { originalName: file.name },
    });

    setMessages((current) => ({ ...current, [classItem.id]: "" }));
    setProgress((current) => ({ ...current, [classItem.id]: 0 }));
    task.on("state_changed", (snapshot) => {
      const percentage = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
      setProgress((current) => ({ ...current, [classItem.id]: percentage }));
    }, () => {
      setProgress((current) => ({ ...current, [classItem.id]: null }));
      setMessages((current) => ({ ...current, [classItem.id]: "Upload failed. Check Storage setup and try again." }));
    }, async () => {
      const [metadata, url] = await Promise.all([
        getMetadata(task.snapshot.ref),
        getDownloadURL(task.snapshot.ref),
      ]);
      const uploadedNote = {
        name: metadata.customMetadata?.originalName ?? file.name,
        url,
        createdAt: metadata.timeCreated,
      };
      setNotes((current) => ({
        ...current,
        [classItem.id]: [uploadedNote, ...(current[classItem.id] ?? [])],
      }));
      setProgress((current) => ({ ...current, [classItem.id]: null }));
      setMessages((current) => ({ ...current, [classItem.id]: "Note uploaded." }));
    });
  }

  async function handleLogout() {
    setSigningOut(true);
    try {
      await signOut(auth);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Sign out failed:", error);
      setSigningOut(false);
    }
  }

  if (!authReady || !user || !user.email?.toLowerCase().endsWith("teacher@gmail.com")) {
    return <main className="min-h-screen pt-32 text-center text-gray-600">Checking teacher access...</main>;
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 pt-32.5">
      {/* Header Row */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-block rounded-full bg-[#D4A037]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#A6761E]">
            Teacher Portal
          </span>
          <h1 className="mt-2 text-2xl font-bold text-gray-900 capitalize">
            Welcome back, {username}
          </h1>
          <p className="text-sm text-gray-600">
            Upload and manage learning notes for your classes.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={signingOut}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-[#D4A037] hover:text-[#A6761E] disabled:opacity-60"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          {signingOut ? "Signing out..." : "Sign out"}
        </button>
      </div>

      <section aria-labelledby="class-notes-heading">
        <div className="mb-5 flex items-center gap-3">
          <BookOpen className="h-5 w-5 text-[#A6761E]" aria-hidden="true" />
          <h2 id="class-notes-heading" className="text-lg font-semibold text-gray-900">
            Class notes
          </h2>
        </div>

        <div className="space-y-4">
          {CLASSES.map((classItem) => (
            <article key={classItem.id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{classItem.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">{classItem.ages}</p>
                </div>
                <label className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4A037] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#B88628]">
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  Upload notes
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png"
                    className="sr-only"
                    onChange={(event) => {
                      handleUpload(classItem, event.target.files?.[0]);
                      event.target.value = "";
                    }}
                    aria-label={`Upload notes for ${classItem.name}`}
                  />
                </label>
              </div>

              {progress[classItem.id] != null && (
                <div className="mt-4" aria-live="polite">
                  <div className="mb-1 flex justify-between text-xs text-gray-600">
                    <span>Uploading notes</span><span>{progress[classItem.id]}%</span>
                  </div>
                  <progress className="h-2 w-full accent-[#D4A037]" value={progress[classItem.id]} max="100" />
                </div>
              )}

              {messages[classItem.id] && (
                <p className="mt-3 text-sm text-gray-600" role="status">{messages[classItem.id]}</p>
              )}

              <div className="mt-4 border-t border-gray-100 pt-3">
                {(notes[classItem.id] ?? []).length === 0 ? (
                  <p className="text-sm text-gray-500">No notes uploaded yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {notes[classItem.id].map((note) => (
                      <li key={note.url} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                        <span className="inline-flex min-w-0 items-center gap-2 text-gray-700">
                          <FileText className="h-4 w-4 shrink-0 text-[#A6761E]" aria-hidden="true" />
                          <span className="break-all">{note.name}</span>
                        </span>
                        <a href={note.url} target="_blank" rel="noreferrer" className="font-semibold text-[#39338b] hover:underline">
                          Open
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-gray-500">
          Accepted files: PDF, Word, PowerPoint, JPG, or PNG. Maximum size: 20 MB.
        </p>
      </section>
    </main>
  );
}