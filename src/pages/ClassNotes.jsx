import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase'; // No storage import needed
import { ArrowLeft, Plus } from 'lucide-react';

const CLASS_THEMES = {
  buds: { label: 'Buds', color: 'bg-emerald-600 hover:bg-emerald-700', badge: 'bg-emerald-50 text-emerald-700' },
  blooms: { label: 'Blooms', color: 'bg-amber-600 hover:bg-amber-700', badge: 'bg-amber-50 text-amber-700' },
  blossoms: { label: 'Blossoms', color: 'bg-pink-600 hover:bg-pink-700', badge: 'bg-pink-50 text-pink-700' },
  brilliants1: { label: 'Brilliants 1', color: 'bg-blue-600 hover:bg-blue-700', badge: 'bg-blue-50 text-blue-700' },
  brilliants2: { label: 'Brilliants 2', color: 'bg-blue-600 hover:bg-blue-700', badge: 'bg-blue-50 text-blue-700' },
  beacons: { label: 'Beacons', color: 'bg-violet-600 hover:bg-violet-700', badge: 'bg-violet-50 text-violet-700' },
};

const MAX_HTML_SIZE = 900 * 1024; // ~900 KB safety cap (Firestore doc limit is 1 MiB)

const ClassNotes = () => {
  const { classId } = useParams(); //lets a component read dynamic values directly from the current URL path
  const navigate = useNavigate();

  const theme = CLASS_THEMES[classId];

  if (!theme) {
    return (
      <div className="min-h-screen bg-slate-50 px-5 pt-32 text-center">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">Class not found</h1>
        <button
          onClick={() => navigate('/teacher')}
          className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Upload modal state
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const [noteToDelete, setNoteToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  // Preview modal state
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch notes for this class in real time
  useEffect(() => {
    setLoading(true);
    const q = query(
      collection(db, 'notes'),
      where('classCategory', '==', classId)
    );

    const unsubscribe = onSnapshot( //unsubscribe is a function returned by Firestore's onSnapshot() that stops listening to the database.
      // onSnapshot() is Firestore's real-time listener function. Instead of fetching data once (like getDocs() or getDoc()), it opens a live connection to a document, collection, or query and automatically re-runs your callback every time the matching data changes on the server.
      q, // 1. What to watch (query, collection, or doc ref)
      (snapshot) => { // 2. Success callback (runs on initial load + every change)
        const fetchedNotes = snapshot.docs // snapshot.docs is an array of the matching documents, and you call docItem.data() on each one to get its fields.
          .map((docItem) => ({ //{...} instead of return { id: docItem.id,...docItem.data()};
            id: docItem.id,
            ...docItem.data(),
          }))
          .sort((a, b) => { //A callback is simply a function passed into another function as an argument, so that the outer function can "call it back" (run it) at the right time.
            const timeA = a.createdAt?.toMillis?.() || 0;
            const timeB = b.createdAt?.toMillis?.() || 0;
            return timeB - timeA; // Newest first
          });

        // In Firestore, each item in snapshot.docs is a QueryDocumentSnapshot—not a plain JavaScript object. Its ID is stored separately from its fields:
        // docItem.id gets the document's ID (needed later as React's key={note.id} and for deleting the note).
        // ...docItem.data() calls .data() to get the document's fields (title, classCategory, fileName, createdAt, etc.) and uses the spread operator (...) to copy all of them into the new object.
        // The ({ ... }) parentheses tell JavaScript's arrow function to immediately return an object literal (without the parentheses, { would be treated as the start of a function body).

        setNotes(fetchedNotes);
        setLoading(false);
      }, 
      (err) => { // 3. Error callback (optional)
        console.error('Error fetching notes:', err);
        setError('Could not load notes.');
        setLoading(false);
      }
    );


    return () => unsubscribe();
  }, [classId]);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    if (!selected.name.toLowerCase().endsWith('.html')) {
      setError('Please select a valid .html file.');
      setFile(null);
      return;
    }

    if (selected.size > MAX_HTML_SIZE) {
      setError('File is too large for Firestore (max ~900 KB).');
      setFile(null);
      return;
    }

    setError('');
    setFile(selected);
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !file) {
      setError('Please enter a lesson title and select an HTML file.');
      return;
    }

    setUploading(true);
    setError('');

    try {
      //Reads the HTML file as a plain text string
      const htmlContent = await file.text();

      const noteRef = await addDoc(collection(db, 'notes'), { //addDoc returns document reference - a lightweight pointer to the document with a few useful properties:
        title: title.trim(),
        classCategory: classId,
        fileName: file.name,
        createdAt: serverTimestamp(),
      });

      // Reset and close modal
      setTitle('');
      setFile(null);
      setIsUploadOpen(false);

      await setDoc(doc(db, 'noteContents', noteRef.id), {
        htmlContent,
      });
    } catch (err) {
      console.error('Upload error:', err);
      setError('Failed to save note. Please try again later.');
    } finally {
      setUploading(false);
    }
  };

  const confirmDeleteNote = async () => {
      if (!noteToDelete) return;

      setDeleting(true);
      setDeleteError('');

      try {
        await Promise.all([
          deleteDoc(doc(db, 'notes', noteToDelete.id)),
          deleteDoc(doc(db, 'noteContents', noteToDelete.id)),
        ]);
        setNoteToDelete(null);
      } catch (err) {
        console.error('Delete error:', err);
        setDeleteError('Failed to delete the note. Please try again.');
      } finally {
        setDeleting(false);
      }
    };

  const handleOpenInNewTab = async (id) => {
  // Open the tab immediately during the click event so Safari/Firefox don't block it
  const newTab = window.open('', '_blank');

  if (!newTab) {
    alert('Popup blocked! Please allow popups for this site.');
    return;
  }

  newTab.document.write('<p style="font-family: sans-serif;">Loading note...</p>');

  try {
    const snap = await getDoc(doc(db, 'noteContents', id));

    if (!snap.exists() || !snap.data()?.htmlContent) {
      newTab.close();
      alert('Note content not found.');
      return;
    }

    const blob = new Blob([snap.data().htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    // Load the Blob URL into the already-open tab
    newTab.location.href = url;

    // Free up memory after the tab finishes loading
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  } catch (err) {
    newTab.close();
    console.error('Error fetching note:', err);
    alert('Could not load note. Please check your connection.');
  }
};


  const formatDate = (timestamp) => {
    if (!timestamp) return 'Just now';
    return timestamp.toDate().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 px-5 py-8 pt-32 text-slate-800">
      <div className="mx-auto max-w-5xl">
        {/* Top Bar */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <button
              type="button"
              onClick={() => navigate('/teacher')}
              className="mb-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
              aria-label="Back to Dashboard"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </button>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold capitalize text-slate-900">
                {theme.label} Notes
              </h1>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.badge}`}>
                {notes.length} {notes.length === 1 ? 'Note' : 'Notes'}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setError('');
              setIsUploadOpen(true);
            }}
            className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition ${theme.color}`}
          >
            <Plus className="h-4 w-4 mr-1.5" />
            <span>Upload HTML Note</span>
          </button>
        </div>

        {/* Notes List */}
        {loading ? (
          <div className="py-16 text-center text-slate-500">Loading notes...</div>
        ) : notes.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-12 text-center">
            <p className="mb-1 text-lg font-medium text-slate-700">
              No notes uploaded for {theme.label} yet.
            </p>
            <p className="text-sm text-slate-500">
              Click "Upload HTML Note" above to add your first lesson.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {notes.map((note) => (
              <div
                key={note.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  {/* <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold uppercase text-slate-600">
                    HTML
                  </div> */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {note.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Uploaded {formatDate(note.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:shrink-0">
                  {/* <button
                    onClick={() => setSelectedNote(note)}
                    className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
                  >
                    View
                  </button> */}
                  <button
                    onClick={() => handleOpenInNewTab(note.id)}
                    className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-100"
                  >
                    View
                  </button>
                  <button
                      onClick={() => {
                        setDeleteError('');
                        setNoteToDelete(note);
                      }}
                      className="rounded-lg bg-rose-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-rose-700"
                      >
                      Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-xl font-bold text-slate-900">
              Upload Note to {theme.label}
            </h2>

            {error && (
              <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Lesson / Note Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Lesson 1: Introduction"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  HTML Document (.html)
                </label>
                <input
                  type="file"
                  accept=".html,text/html"
                  onChange={handleFileChange}
                  className="w-full cursor-pointer rounded-lg border border-slate-300 bg-slate-50 p-2 text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-slate-200 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-slate-700 hover:file:bg-slate-300"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  disabled={uploading}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className={`rounded-lg px-5 py-2 text-sm font-semibold text-white transition disabled:opacity-50 ${theme.color}`}
                >
                  {uploading ? 'Saving...' : 'Upload Note'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* HTML Preview Modal */}
      {selectedNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedNote.title}
                </h3>
                <p className="text-xs text-slate-500">{selectedNote.fileName}</p>
              </div>
              <button
                onClick={() => setSelectedNote(null)}
                className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-200"
              >
                Close
              </button>
            </div>
            <iframe
              title={selectedNote.title}
              srcDoc={selectedNote.htmlContent}
              sandbox=""
              className="h-full w-full border-0 bg-white"
            />
          </div>
        </div>
      )}

      {/* confirm delete modal */}

      {noteToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="mb-2 text-lg font-bold text-slate-900">Delete Note?</h2>
            <p className="mb-5 text-sm text-slate-600">
              Are you sure you want to delete{' '}
              <span className="font-semibold text-slate-900">"{noteToDelete.title}"</span>?
              This action cannot be undone.
            </p>

            {deleteError && (
              <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {deleteError}
              </div>
            )}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setNoteToDelete(null)}
                disabled={deleting}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteNote}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
              >
                {deleting && (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                )}
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassNotes;