
import React, { useState } from 'react';
import type { Note } from '../types';
import Card from '../components/Card';
import Modal from '../components/Modal';

const mockNotes: Note[] = [
  { id: 1, title: 'React Hooks Cheatsheet', content: 'useState for state, useEffect for side effects, useContext for context...', tags: ['react', 'frontend'], color: 'bg-blue-100 dark:bg-blue-900/40' },
  { id: 2, title: 'TypeScript Interfaces vs Types', content: 'Interfaces can be extended, types can use unions and intersections. Both can be used for object shapes.', tags: ['typescript'], color: 'bg-sky-100 dark:bg-sky-900/40' },
  { id: 3, title: 'Tailwind CSS Concepts', content: 'Utility-first CSS framework. Use classes like `p-4`, `m-2`, `flex`, `items-center`.', tags: ['css', 'tailwind'], color: 'bg-teal-100 dark:bg-teal-900/40' },
  { id: 4, title: 'Async/Await in JS', content: 'Syntactic sugar over Promises. `async` functions return a Promise. `await` pauses execution until a Promise settles.', tags: ['javascript', 'es6'], color: 'bg-yellow-100 dark:bg-yellow-900/40' },
  { id: 5, title: 'Flexbox Guide', content: 'Key properties: display: flex, flex-direction, justify-content, align-items.', tags: ['css', 'layout'], color: 'bg-pink-100 dark:bg-pink-900/40' },
];

const Notes: React.FC = () => {
    const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  return (
    <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {mockNotes.map(note => (
                <Card key={note.id} className={`${note.color} flex flex-col justify-between cursor-pointer transform hover:-translate-y-1 transition-transform`} onClick={() => setSelectedNote(note)}>
                    <div className="p-5">
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">{note.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3">{note.content}</p>
                    </div>
                    <div className="p-5 pt-0">
                        {note.tags.map(tag => (
                            <span key={tag} className="inline-block bg-slate-200 dark:bg-slate-700 rounded-full px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 mr-2 mb-2">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </Card>
            ))}
        </div>

        <Modal isOpen={!!selectedNote} onClose={() => setSelectedNote(null)} title={selectedNote?.title || ''}>
            <p className="text-slate-600 dark:text-slate-400 whitespace-pre-wrap">{selectedNote?.content}</p>
            <div className="mt-4">
                {selectedNote?.tags.map(tag => (
                     <span key={tag} className="inline-block bg-slate-200 dark:bg-slate-700 rounded-full px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 mr-2 mb-2">
                         #{tag}
                     </span>
                ))}
            </div>
        </Modal>
    </div>
  );
};

export default Notes;
