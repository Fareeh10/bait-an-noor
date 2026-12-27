import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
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
  const { classId } = useParams();
  const navigate = useNavigate();

  const normalizedClass = classId?.toLowerCase();
  const theme = CLASS_THEMES[normalizedClass] || {
    label: classId,
    color: 'bg-slate-800 hover:bg-slate-900',
    badge: 'bg-slate-100 text-slate-700',
  };

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Upload modal state
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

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
      where('classCategory', '==', normalizedClass)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetchedNotes = snapshot.docs
          .map((docItem) => ({
            id: docItem.id,
            ...docItem.data(),
          }))
          .sort((a, b) => {
            const timeA = a.createdAt?.toMillis?.() || 0;
            const timeB = b.createdAt?.toMillis?.() || 0;
            return timeB - timeA; // Newest first
          });

        setNotes(fetchedNotes);
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching notes:', err);
        setError('Could not load notes.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [normalizedClass]);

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
      // 1. Read the HTML file as a plain text string
      const htmlContent = await file.text();

      // 2. Save directly to Firestore (no Firebase Storage needed)
      await addDoc(collection(db, 'notes'), {
        title: title.trim(),
        classCategory: normalizedClass,
        fileName: file.name,
        htmlContent,
        createdAt: serverTimestamp(),
      });

      // Reset and close modal
      setTitle('');
      setFile(null);
      setIsUploadOpen(false);
    } catch (err) {
      console.error('Upload error:', err);
      setError('Failed to save note. Please try again later.');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteNote = async (note) => {
    if (!window.confirm(`Delete "${note.title}"? This cannot be undone.`)) return;

    try {
      await deleteDoc(doc(db, 'notes', note.id));
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete the note.');
    }
  };

  const handleOpenInNewTab = (note) => {
    if (!note.htmlContent) return;
    const blob = new Blob([note.htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank', 'noopener,noreferrer');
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
                      {note.fileName} &bull; Uploaded {formatDate(note.createdAt)}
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
                    onClick={() => handleOpenInNewTab(note)}
                    className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-100"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleDeleteNote(note)}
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
    </div>
  );
};

export default ClassNotes;