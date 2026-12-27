import { useEffect, useState, useRef} from "react";
import {
    doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { X } from "lucide-react";

const BATCHES = [
  { id: "buds_mal", name: "Buds" },
  { id: "blooms_mal", name: "Blooms" },
  { id: "blossoms_mal", name: "Blossoms (Mal)" },
  { id: "blossoms_eng", name: "Blossoms (Eng)" }, 
  { id: "brilliants1_mal", name: "Brilliants 1 (Mal)" },
  { id: "brilliants2_mal", name: "Brilliants 2 (Mal)" },
  { id: "brilliants1_eng", name: "Brilliants 1 (Eng)" },
  { id: "brilliants2_eng", name: "Brilliants 2 (Eng)" },
  { id: "beacons_eng", name: "Beacons" },
];

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function AttendanceTab() {
  const [selectedBatch, setSelectedBatch] = useState("buds_mal");
  const [selectedDate, setSelectedDate] = useState(getTodayDateString());
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [showSavedToast, setShowSavedToast] = useState(false);

  const toastTimerRef = useRef(null);

    useEffect(() => {
      return () => {
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      };
    }, []);

  useEffect(() => {
    let isCurrent = true;

    async function loadData() {
      setLoading(true);
      setMessage("");

      try {
        let loadedStudents = [];

        // In Firestore, documents are stored under the "students" collection.
        // Each batch document has a `batch` field and a `students` array.
        // const studentsQuery = query(
        //   collection(db, "students"),
        //   where("batch", "==", selectedBatch)
        // );

        const studentDocRef = doc(db, "students", selectedBatch);
        const studentSnap = await getDoc(studentDocRef);

        console.log(studentSnap)

        if (studentSnap.exists()) {
          const namesArray = studentSnap.data().students || [];
          loadedStudents = namesArray.map((name) => ({
            id: name,
            name,
          }));
        } else {
          if (isCurrent) {
            setStudents([]);
            setRecords({});
            setLoading(false);
          }
          return; // Stops here so it skips fetching attendance
        }
        
        // 2. Check if attendance was already saved for this batch + date
        const attendanceRef = doc(db, "attendance", `${selectedBatch}_${selectedDate}`);
        const attendanceSnap = await getDoc(attendanceRef);

        const initialRecords = {};
        if (attendanceSnap.exists()) {
          const saved = attendanceSnap.data().records || {};
          loadedStudents.forEach((s) => {
            initialRecords[s.id] = saved[s.id] || "present";
          });
        } else {
          loadedStudents.forEach((s) => {
            initialRecords[s.id] = "present";
          });
        }

        if (isCurrent) {
          setStudents(loadedStudents);
          setRecords(initialRecords);
        }
      } catch (err) {
        console.error("Failed to load attendance:", err);
        if (isCurrent) {
          setMessage("Could not load data from Firestore.");
        }
      } finally {
        if (isCurrent) setLoading(false);
      }
    }

    loadData();
    return () => {
      isCurrent = false;
    };
  }, [selectedBatch, selectedDate]);

  const setStatus = (studentId, status) => {
    setRecords((prev) => ({ ...prev, [studentId]: status }));
    setMessage("");
  };

  const markAll = (status) => {
    const next = {};
    students.forEach((s) => {
      next[s.id] = status;
    });
    setRecords(next);
    setMessage("");
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      const docId = `${selectedBatch}_${selectedDate}`;
      await setDoc(doc(db, "attendance", docId), {
        batch: selectedBatch,
        date: selectedDate,
        records,
        updatedAt: serverTimestamp(),
      });
      setShowSavedToast(true);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => {
        setShowSavedToast(false);
      }, 3000);
    } catch (err) {
      console.error("Error saving attendance:", err);
      setMessage("Failed to save attendance. Check Firestore rules.");
    } finally {
      setSaving(false);
    }
  };

  const presentCount = students.filter((s) => records[s.id] === "present").length;
  const absentCount = students.length - presentCount;

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Controls: Batch Selector & Date Picker */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Select Batch
          </label>
          <div className="relative">
            <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="h-10.5 w-full appearance-none rounded-xl border border-slate-300 bg-slate-50 px-3.5 pr-9 text-sm font-medium text-slate-800 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            >
                {BATCHES.map((b) => (
                <option key={b.id} value={b.id}>
                    {b.name}
                </option>
                ))}
            </select>
            {/* Custom dropdown arrow since appearance-none hides the default one */}
            <span className="pointer-events-none absolute right-3 top-1/3 text-xs text-slate-500">
                ▼
            </span>
            </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          />
        </div>
      </div>

      {/* Summary & Quick Actions */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex gap-3 text-sm font-semibold">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
            Present: {presentCount}
          </span>
          <span className="rounded-full bg-red-50 px-3 py-1 text-red-700">
            Absent: {absentCount}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => markAll("present")}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Mark All Present
          </button>
          <button
            type="button"
            onClick={() => markAll("absent")}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Mark All Absent
          </button>
        </div>
      </div>

      {/* Student List */}
      {loading ? (
        <div className="py-10 text-center text-sm text-slate-500">
          Loading students...
        </div>
      ) : students.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-500">
          No students found for this batch.
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {students.map((student) => {
            const status = records[student.id] || "present";
            return (
              <div
                key={student.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <span className="text-sm font-medium text-slate-800">
                  {student.name}
                </span>
                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setStatus(student.id, "present")}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      status === "present"
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    Present
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus(student.id, "absent")}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      status === "absent"
                        ? "bg-red-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    Absent
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      
        <button
          type="button"
          onClick={handleSave}
          disabled={saving || loading || students.length === 0}
          className="rounded-xl px-6 w-full mt-4 py-2.5 text-sm font-semibold text-white shadow-sm transition button hover:bg-[#BF8B28] disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Attendance"}
        </button>

        {showSavedToast && (
          <div className="fixed right-5 top-5 z-50 flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 shadow-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              ✓
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-800">Attendance saved</p>
              <p className="text-xs text-slate-500">Changes have been saved successfully.</p>
            </div>
            <button
              type="button"
              onClick={() => setShowSavedToast(false)}
              className="ml-2 text-lg leading-none text-slate-400 hover:text-slate-700"
              aria-label="Close notification"
            >
              <X size={20} />
            </button>
          </div>
        )}
    
    </div>
  );
}