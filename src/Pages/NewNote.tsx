import React from "react";
import NoteForm from "../Components/NoteForm";
import type { NoteData, Tag } from "../App";

export interface NewNoteProps {
  onSubmit: (data: NoteData) => void;
  onAddTag: (newTag: Tag) => void;
  availableTags: Tag[];
}
const NewNote = ({ onSubmit, availableTags, onAddTag }: NewNoteProps) => {
  return (
    <div>
      <h1 className="mb-4 text-3xl font-semibold">New Note</h1>
      <NoteForm
        onSubmit={onSubmit}
        onAddTag={onAddTag}
        availableTags={availableTags}
      />
    </div>
  );
};

export default NewNote;
