import React from "react";
import NoteForm from "../Components/NoteForm";
import type { NoteData, Tag } from "../App";
import { useNote } from "../Components/NoteLayout";

export interface EditNoteProps {
  onSubmit: (id: string, data: NoteData) => void;
  onAddTag: (tag: Tag) => void;
  availableTags: Tag[];
}
const EditNote = ({ onSubmit, availableTags, onAddTag }: EditNoteProps) => {
  const displayedNote = useNote();
  return (
    <div>
      <h1 className="mb-4 text-3xl font-semibold">Edit Note</h1>
      <NoteForm
        title={displayedNote.title}
        markdown={displayedNote.markdown}
        tags={displayedNote.tags}
        //data is from the form title,markdown,tags
        onSubmit={(data) => onSubmit(displayedNote.id, data)}
        onAddTag={onAddTag}
        availableTags={availableTags}
      />
    </div>
  );
};

export default EditNote;
