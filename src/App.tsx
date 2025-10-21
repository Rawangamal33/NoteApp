import React, { useMemo } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import NewNote from "./Pages/NewNote";
import Layout from "./Components/Layout";
import useLocalStorage from "./Hooks/useLocalStorage";
import { v4 as uuidv4 } from "uuid";
import NoteList from "./Pages/NoteList";
import NoteLayout from "./Components/NoteLayout";
import ShowNoteDetails from "./Pages/ShowNoteDetails";
import EditNote from "./Pages/EditNote";
export interface Note extends NoteData {
  id: string;
}

export interface RawNote extends RawNoteData {
  id: string;
}

export interface RawNoteData {
  title: string;
  markdown: string;
  tagIds: string[];
}
export interface Tag {
  id: string;
  label: string;
}
export interface NoteData {
  title: string;
  markdown: string;
  tags: Tag[];
}
const App = () => {
  const [notes, setNotes] = useLocalStorage<RawNote[]>("NOTES", []);
  const [tags, setTags] = useLocalStorage<Tag[]>("TAGS", []);

  const notesWithTags = useMemo(() => {
    return notes.map((note) => {
      return {
        ...note,
        tags: tags.filter((tag) => note.tagIds.includes(tag.id)),
      };
    });
  }, [notes, tags]);

  const onCreateNote = ({ tags, ...data }: NoteData) => {
    setNotes((prevNotes) => {
      return [
        ...prevNotes,
        { ...data, id: uuidv4(), tagIds: tags.map((tag) => tag.id) },
      ];
    });
  };

  const onAddTag = (newTag: Tag) => {
    setTags((prev) => [...prev, newTag]);
  };

  //data is title and markdown
  const onUpdateNote = (id: string, { tags, ...data }: NoteData) => {
    setNotes((prevNotes) => {
      return prevNotes.map((note) => {
        if (note.id === id) {
          return { ...note, ...data, tagIds: tags.map((tag) => tag.id) };
        } else {
          return note;
        }
      });
    });
  };

  const updateTags = (id: string, label: string) => {
    setTags((prevTags) => {
      return prevTags.map((tag) => {
        if (tag.id === id) {
          return { ...tag, label: label };
        } else {
          return tag;
        }
      });
    });
  };

  const deleteTags = (id: string) => {
    setTags((prevTags) => {
      return prevTags.filter((tag) => {
        return tag.id !== id;
      });
    });
  };

  const onDelete = (id: string) => {
    setNotes((prevNotes) => {
      return prevNotes.filter((note) => note.id !== id);
    });
  };
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route
          index
          element={
            <NoteList
              availableTags={tags}
              deleteTags={deleteTags}
              updateTags={updateTags}
              notes={notesWithTags}
            />
          }
        />
        <Route
          path="new"
          element={
            <NewNote
              onSubmit={onCreateNote}
              onAddTag={onAddTag}
              availableTags={tags}
            />
          }
        />
        <Route path=":id" element={<NoteLayout notes={notesWithTags} />}>
          <Route index element={<ShowNoteDetails onDelete={onDelete} />} />
          <Route
            path="edit"
            element={
              <EditNote
                onSubmit={onUpdateNote}
                onAddTag={onAddTag}
                availableTags={tags}
              />
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    </Routes>
  );
};

export default App;
