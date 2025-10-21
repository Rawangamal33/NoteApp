import {
  Navigate,
  Outlet,
  useOutletContext,
  useParams,
} from "react-router-dom";
import type { Note } from "../App";

export interface NoteLayoutProps {
  notes: Note[];
}

const NoteLayout = ({ notes }: NoteLayoutProps) => {
  const { id } = useParams();
  const displayedNote = notes.find((note) => note.id === id);

  //because find returns undefined not null
  if (!displayedNote) return <Navigate to="/" replace />;
  return <Outlet context={displayedNote} />;
};

export const useNote = () => {
  return useOutletContext<Note>();
};

export default NoteLayout;
