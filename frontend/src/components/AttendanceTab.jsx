import { useEffect, useState } from "react";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase";

const BATCHES = [
  { id: "buds_mal", name: "Buds (Mal))" },
  { id: "blooms_mal", name: "Blooms (Mal)" },
  { id: "blossoms_mal", name: "Blossoms (Mal)" },
  { id: "blossoms_eng", name: "Blossoms (Eng)" }, 
  { id: "brilliants1_mal", name: "Brilliants 1 (Mal)" },
  { id: "brilliants2_mal", name: "Brilliants 2 (Mal)" },
  { id: "brilliants1_eng", name: "Brilliants 1 (Eng)" },
  { id: "brilliants2_eng", name: "Brilliants 2 (Eng)" },
  { id: "beacons_eng", name: "Beacons (Eng)" },
];

// { id: "blossoms_mal", name: "Blossoms - Malayalam" },
//   { id: "blossoms_eng", name: "Blossoms - English" },
//   { id: "brilliants1_mal", name: "Brilliants 1 - Malayalam" },
//   { id: "brilliants2_mal", name: "Brilliants 2 - Malayalam" },
//   { id: "brilliants1_eng", name: "Brilliants 1 - English" },
//   { id: "brilliants2_eng", name: "Brilliants 2 - English" },
//   { id: "beacons_eng", name: "Beacons - English" },

// Fallback demo data so your prototype works even before adding students to Firestore
const DEMO_STUDENTS = {
  buds_mal: [
    { id: "demo_b1", name: "Amina Rahman" },
    { id: "demo_b2", name: "Yusuf Ali" },
    { id: "demo_b3", name: "Fatima Zahra" },
    { id: "demo_b4", name: "Omar Farooq" },
  ],
  blooms_mal: [
    { id: "demo_bl1", name: "Zainab Malik" },
    { id: "demo_bl2", name: "Ibrahim Khan" },
    { id: "demo_bl3", name: "Maryam Noor" },
  ],
  blossoms_mal: [
    { id: "demo_bs1", name: "Hafsa Siddiqui" },
    { id: "demo_bs2", name: "Bilal Ahmed" },
  ],
  blossoms_eng: [
    { id: "demo_bs3", name: "Aisha Patel" },
    { id: "demo_bs4", name: "Rehan Kumar" },
  ],
  brilliants1_mal: [
    { id: "demo_br1", name: "Safiya Hassan" },
    { id: "demo_br2", name: "Tariq Mahmood" },
  ],
  brilliants2_mal: [
    { id: "demo_br3", name: "Zainab Malik" },
    { id: "demo_br4", name: "Ibrahim Khan" },
  ],
    brilliants1_eng: [
    { id: "demo_br5", name: "Aisha Patel" },
    { id: "demo_br6", name: "Rehan Kumar" },
  ],
  brilliants2_eng: [
    { id: "demo_br7", name: "Safiya Hassan" },
    { id: "demo_br8", name: "Tariq Mahmood" },
  ],
  beacons_eng: [
    { id: "demo_bc1", name: "Khadija Ansari" },
    { id: "demo_bc2", name: "Hamza Sheikh" },
  ],
};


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
  const [usingDemoData, setUsingDemoData] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let isCurrent = true;

    async function loadData() {
      setLoading(true);
      setMessage("");

      try {
        let loadedStudents = [];

        // In Firestore, documents are stored under the "students" collection.
        // Each batch document has a `batch` field and a `students` array.
        const studentsQuery = query(
          collection(db, "students"),
          where("batch", "==", selectedBatch)
        );
        const studentSnap = await getDocs(studentsQuery);

        if (!studentSnap.empty) {
          const namesArray = studentSnap.docs[0].data().students || [];
          loadedStudents = namesArray.map((name) => ({
            id: name,
            name,
          }));
          if (isCurrent) setUsingDemoData(false);
        } else {

            loadedStudents = DEMO_STUDENTS[selectedBatch] || [];
          if (isCurrent) setUsingDemoData(true);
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
      setMessage(`Attendance saved for ${selectedBatch.toUpperCase()} (${selectedDate})!`);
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

      {/* Demo Data Notice */}
      {usingDemoData && !loading && (
        <div className="mb-4 rounded-lg bg-amber-50 px-3.5 py-2 text-xs text-amber-800">
          Showing demo students. Students not added to database yet. Attendance will not be saved for demo students.
        </div>
      )}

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

      {/* Save Button & Feedback */}
      <div className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
        <p className="text-sm font-medium text-emerald-700">{message}</p>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving || loading || students.length === 0}
          className="rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Attendance"}
        </button>
      </div>
    </div>
  );
}