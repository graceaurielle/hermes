import type { Note } from "../types";

export default function NotesCard({ note }: { note: Note }) {
  return (
    <section className="rounded-[15px] bg-white p-5 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-ink">Notes</h2>
        <button type="button" className="text-sm text-brand hover:opacity-80">
          Ajouter +
        </button>
      </div>

      <div className="mt-4 rounded-[15px] bg-[#f9fafb] p-4 shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
        <p className="text-sm text-muted">{note.content}</p>
        <p className="mt-3 text-right text-[11px] text-muted">{note.author}</p>
      </div>
    </section>
  );
}
