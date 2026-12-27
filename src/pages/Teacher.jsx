import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // useNavigate is a React Router hook that lets you programmatically change the URL / redirect the user to another page from inside your JavaScript code (instead of waiting for them to click a <Link>).
import { onAuthStateChanged } from "firebase/auth"; // Imports the listener function that fires whenever the user's sign-in state changes (logged in, out, or token refreshed)
import { collection, onSnapshot, query, where, getCountFromServer } from "firebase/firestore"; // point-in-time copy of data returned when you read from a database location, document, or quer
import { auth, db } from "../firebase";
import AttendanceTab from "../components/AttendanceTab";

const CLASS_CATEGORIES = [
  {
    id: "buds",
    name: "Buds",
    description: "Manage and upload introductory lesson notes for Buds students.",
    border: "border-t-emerald-500",
    badge: "bg-emerald-50 text-emerald-700",
    action: "text-emerald-600",
  },
  {
    id: "blooms",
    name: "Blooms",
    description: "Manage and upload foundational lesson notes for Blooms students.",
    border: "border-t-amber-500",
    badge: "bg-amber-50 text-amber-700",
    action: "text-amber-600",
  },
  {
    id: "blossoms",
    name: "Blossoms",
    description: "Manage and upload intermediate lesson notes for Blossoms students.",
    border: "border-t-pink-500",
    badge: "bg-pink-50 text-pink-700",
    action: "text-pink-600",
  },
  {
    id: "brilliants1",
    name: "Brilliants 1",
    description: "Manage and upload advanced lesson notes for Brilliants students.",
    border: "border-t-blue-500",
    badge: "bg-blue-50 text-blue-700",
    action: "text-blue-600",
  },
  {
    id: "brilliants2",
    name: "Brilliants 2",
    description: "Manage and upload advanced lesson notes for Brilliants students.",
    border: "border-t-blue-500",
    badge: "bg-blue-50 text-blue-700",
    action: "text-blue-600",
  },
  {
    id: "beacons",
    name: "Beacons",
    description: "Manage and upload senior-level lesson notes for Beacons students.",
    border: "border-t-violet-500",
    badge: "bg-violet-50 text-violet-700",
    action: "text-violet-600",
  },
];

export default function Teacher() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [countsLoading, setCountsLoading] = useState(true)

  // Active segmented tab: "notes" or "attendance"
  const [activeTab, setActiveTab] = useState("notes");

  // Live note counts from Firestore
  const [noteCounts, setNoteCounts] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
  }, [navigate]); //re-run it only if the navigate function reference ever changes

  // Fetching only the note counts in parallel (no HTML downloaded)
  useEffect(() => {
    if (!user) return;

    let isCurrent = true;

    async function fetchCounts() {
      try {
        const results = await Promise.all(
          CLASS_CATEGORIES.map(async (cls) => {
            const q = query(
              collection(db, "notes"),
              where("classCategory", "==", cls.id)
            );
            const snap = await getCountFromServer(q);
            return [cls.id, snap.data().count];
          })
        );

        //How it happens step by step
                // CLASS_CATEGORIES.map(...) runs synchronously
                // It loops through all 6 classes (buds, blooms, blossoms, brilliants1, brilliants2, beacons) in less than a millisecond.
                // Each async callback fires its network request and immediately pauses at await
                // Iteration 1 (buds) sends request #1 to Firestore, hits await getCountFromServer(q), and immediately returns a pending Promise without waiting for Firebase to reply.
                // Iteration 2 (blooms) does the same—sends request #2 and returns a pending Promise.
                // ...and so on for all 6 classes.
                // The browser handles all 6 network requests concurrently
                // While JavaScript moves on, the browser/OS network layer has all 6 HTTP/gRPC requests traveling to Google's servers simultaneously.
                // await Promise.all(...) waits for the slowest one
                // Because .map() returned an array of 6 pending Promises ([Promise, Promise, Promise, Promise, Promise, Promise]), Promise.all simply sits and waits until all 6 Promises resolve, then hands you the final results array in the exact same order as CLASS_CATEGORIES.

        if (isCurrent) {
          setNoteCounts(Object.fromEntries(results));
          setCountsLoading(false)
          // [
          //   ["buds", 4],
          //   ["blooms", 2],
          //   ["blossoms", 5],
          //   ["brilliants1", 3],
          //   ["brilliants2", 1],
          //   ["beacons", 2]
          // ]

          // {
          //   buds: 4,
          //   blooms: 2,
          //   blossoms: 5,
          //   brilliants1: 3,
          //   brilliants2: 1,
          //   beacons: 2
          // }
        }
      } catch (err) {
        console.error("Error fetching note counts:", err);
      }
    }

    fetchCounts();

    return () => {
      isCurrent = false;
      //So the side effect isCurrent = false is preventing is an outdated network response updating your React state (called a stale update or race condition)
      // What happens without it
          // Imagine a real-world timeline:
          // You open the Teacher Dashboard. useEffect starts fetching the note counts from Firestore (this takes 500ms).
          // After 100ms, the teacher clicks a different route (e.g., /login or a class card) and leaves the Teacher Dashboard. React unmounts the component.
          // At 500ms, Firestore finally replies with the counts.
          // Without isCurrent: JavaScript still tries to call setNoteCounts(...) for a component that isn't even on the screen anymore. Even worse, if user changes quickly (Teacher A logs out, Teacher B logs in), Teacher A's slow response could arrive after Teacher B's and overwrite Teacher B's data with the wrong counts.
    };
  }, [user]);

  const handleCardClick = (classId) => {
    navigate(`/notes/${classId}`);
  };

  if (
    !authReady ||
    !user ||
    !user.email?.toLowerCase().endsWith("teacher@gmail.com")
  ) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-slate-600">
        <div className="mb-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-emerald-600" />
        <p className="text-sm font-medium">Checking teacher access...</p>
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
              : "Select a batch and date to mark or review student attendance."}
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

        {/* Tab Content */}
        {activeTab === "notes" ? (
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
                  
                        {countsLoading ? (
                          <span className="inline-block h-4 w-12 animate-pulse rounded-full bg-slate-200" />
                        ) : (
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${cls.badge}`}>
                            {count} {count === 1 ? "Note" : "Notes"}
                          </span>
                        )}
                      
                    </div>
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
              );
            })}
          </div>
        ) : (
          <AttendanceTab />
        )}
      </div>
    </div>
  );
}