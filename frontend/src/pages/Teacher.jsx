import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { collection, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebase";

const CLASS_CATEGORIES = [
  {
    id: "buds",
    name: "Buds",
    description: "Manage and upload introductory lesson notes for Buds students.",
    attendanceDesc: "Mark and review daily attendance for Buds students.",
    border: "border-t-emerald-500",
    badge: "bg-emerald-50 text-emerald-700",
    action: "text-emerald-600",
  },
  {
    id: "blooms",
    name: "Blooms",
    description: "Manage and upload foundational lesson notes for Blooms students.",
    attendanceDesc: "Mark and review daily attendance for Blooms students.",
    border: "border-t-amber-500",
    badge: "bg-amber-50 text-amber-700",
    action: "text-amber-600",
  },
  {
    id: "blossoms",
    name: "Blossoms",
    description: "Manage and upload intermediate lesson notes for Blossoms students.",
    attendanceDesc: "Mark and review daily attendance for Blossoms students.",
    border: "border-t-pink-500",
    badge: "bg-pink-50 text-pink-700",
    action: "text-pink-600",
  },
  {
    id: "brilliants1",
    name: "Brilliants 1",
    description: "Manage and upload advanced lesson notes for Brilliants students.",
    attendanceDesc: "Mark and review daily attendance for Brilliants students.",
    border: "border-t-blue-500",
    badge: "bg-blue-50 text-blue-700",
    action: "text-blue-600",
  },
  {
    id: "brilliants2",
    name: "Brilliants 2",
    description: "Manage and upload advanced lesson notes for Brilliants students.",
    attendanceDesc: "Mark and review daily attendance for Brilliants students.",
    border: "border-t-blue-500",
    badge: "bg-blue-50 text-blue-700",
    action: "text-blue-600",
  },
  {
    id: "beacons",
    name: "Beacons",
    description: "Manage and upload senior-level lesson notes for Beacons students.",
    attendanceDesc: "Mark and review daily attendance for Beacons students.",
    border: "border-t-violet-500",
    badge: "bg-violet-50 text-violet-700",
    action: "text-violet-600",
  },
];

export default function Teacher() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  // Active segmented tab: "notes" or "attendance"
  const [activeTab, setActiveTab] = useState("notes");

  // Live note stats from Firestore
  const [noteCounts, setNoteCounts] = useState({});
  const [totalNotes, setTotalNotes] = useState(0);
  const [latestNoteTitle, setLatestNoteTitle] = useState("None yet");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (!currentUser) {
        navigate("/login", { replace: true });
        return;
      }
      if (!currentUser.email?.toLowerCase().endsWith("teacher@gmail.com")) {
        navigate("/student", { replace: true });
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // Listen to Firestore notes collection for live counts & latest upload
  useEffect(() => {
    if (!user) return;

    const unsubscribe = onSnapshot(collection(db, "notes"), (snapshot) => {
      const counts = {};
      let latestTimestamp = 0;
      let latestTitle = "None yet";

      snapshot.forEach((doc) => {
        const data = doc.data();
        const cat = data.classCategory?.toLowerCase();
        if (cat) {
          counts[cat] = (counts[cat] || 0) + 1;
        }
        const createdMillis = data.createdAt?.toMillis?.() || 0;
        if (createdMillis > latestTimestamp) {
          latestTimestamp = createdMillis;
          latestTitle = data.title || "Untitled Note";
        }
      });

      setNoteCounts(counts);
      setTotalNotes(snapshot.size);
      setLatestNoteTitle(latestTitle);
    });

    return () => unsubscribe();
  }, [user]);

  const handleCardClick = (classId) => {
    if (activeTab === "notes") {
      navigate(`/notes/${classId}`);
    } else {
      navigate(`/attendance/${classId}`);
    }
  };

  if (
    !authReady ||
    !user ||
    !user.email?.toLowerCase().endsWith("teacher@gmail.com")
  ) {
    return (
      <main className="min-h-screen pt-32 text-center text-gray-600">
        Checking teacher access...
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-5 py-10 pt-[130px] text-slate-800">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-6 text-center">
          <h1 className="mb-2 text-3xl font-bold text-slate-900">
            Teacher Dashboard
          </h1>
          <p className="text-base text-slate-500">
            {activeTab === "notes"
              ? "Select a class category to manage lessons and upload HTML notes."
              : "Select a class category to mark or review student attendance."}
          </p>
        </header>

        {/* Segmented Tab Switcher */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex rounded-xl bg-slate-200/80 p-1 shadow-inner">
            <button
              type="button"
              onClick={() => setActiveTab("notes")}
              className={`rounded-lg px-6 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeTab === "notes"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Notes
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("attendance")}
              className={`rounded-lg px-6 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeTab === "attendance"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Attendance
            </button>
          </div>
        </div>

        {/* 5 Class Cards (Flex wrap centers the bottom row cleanly) */}
        <div className="flex flex-wrap justify-center gap-6">
          {CLASS_CATEGORIES.map((cls) => {
            const count = noteCounts[cls.id] || 0;
            return (
              <div
                key={cls.id}
                onClick={() => handleCardClick(cls.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ")
                    handleCardClick(cls.id);
                }}
                role="button"
                tabIndex={0}
                className={`flex w-full cursor-pointer flex-col justify-between rounded-2xl border-t-4 bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] ${cls.border}`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h2 className="text-2xl font-bold text-slate-900">
                      {cls.name}
                    </h2>
                    {activeTab === "notes" && (
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${cls.badge}`}
                      >
                        {count} {count === 1 ? "Note" : "Notes"}
                      </span>
                    )}
                  </div>
                  <p className="mb-5 text-sm leading-relaxed text-slate-500">
                    {activeTab === "notes" ? cls.description : cls.attendanceDesc}
                  </p>
                </div>
                <span
                  className={`flex items-center gap-1.5 text-sm font-semibold ${cls.action}`}
                >
                  {activeTab === "notes" ? "Open Notes" : "Take Attendance"}{" "}
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}