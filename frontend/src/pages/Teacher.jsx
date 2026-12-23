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

const CLASS_CATEGORIES = [
  {
    id: 'buds',
    level: 'Level 1',
    name: 'Buds',
    description: 'Manage and upload introductory lesson notes for Buds students.',
    border: 'border-t-emerald-500',
    badge: 'bg-emerald-50 text-emerald-600',
    action: 'text-emerald-600',
  },
  {
    id: 'blooms',
    level: 'Level 2',
    name: 'Blooms',
    description: 'Manage and upload foundational lesson notes for Blooms students.',
    border: 'border-t-amber-500',
    badge: 'bg-amber-50 text-amber-600',
    action: 'text-amber-600',
  },
  {
    id: 'blossoms',
    level: 'Level 3',
    name: 'Blossoms',
    description: 'Manage and upload intermediate lesson notes for Blossoms students.',
    border: 'border-t-pink-500',
    badge: 'bg-pink-50 text-pink-600',
    action: 'text-pink-600',
  },
  {
    id: 'brilliants',
    level: 'Level 4',
    name: 'Brilliants',
    description: 'Manage and upload advanced lesson notes for Brilliants students.',
    border: 'border-t-blue-500',
    badge: 'bg-blue-50 text-blue-600',
    action: 'text-blue-600',
  },
  {
    id: 'beacons',
    level: 'Level 5',
    name: 'Beacons',
    description: 'Manage and upload senior-level lesson notes for Beacons students.',
    border: 'border-t-violet-500',
    badge: 'bg-violet-50 text-violet-600',
    action: 'text-violet-600',
  },
];

export default function Teacher() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [notes, setNotes] = useState({});
  const [progress, setProgress] = useState({});
  const [messages, setMessages] = useState({});

  const handleCardClick = (classId) => {
    navigate(`/teacher/notes/${classId}`);
  };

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
    <div className="min-h-screen bg-slate-50 px-5 py-10 pt-[130px] text-slate-800">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 text-center">
          <h1 className="mb-2 text-3xl font-bold text-slate-900">
            Upload Notes
          </h1>
          <p className="text-base text-slate-500">
            Select a class category to view or upload HTML lesson notes.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CLASS_CATEGORIES.map((cls) => (
            <div
              key={cls.id}
              onClick={() => handleCardClick(cls.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleCardClick(cls.id);
              }}
              role="button"
              tabIndex={0}
              className={`flex cursor-pointer flex-col justify-between rounded-2xl border-t-4 bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg ${cls.border}`}
            >
              <div>
                <span
                  className={`mb-4 inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${cls.badge}`}
                >
                  {cls.level}
                </span>
                <h2 className="mb-2 text-2xl font-bold text-slate-900">
                  {cls.name}
                </h2>
                <p className="mb-5 text-sm leading-relaxed text-slate-500">
                  {cls.description}
                </p>
              </div>
              <span
                className={`flex items-center gap-1.5 text-sm font-semibold ${cls.action}`}
              >
                Open Notes <span aria-hidden="true">&rarr;</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}