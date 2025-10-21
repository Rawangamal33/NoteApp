import { NavLink, useNavigate } from "react-router-dom";
import { useNote } from "../Components/NoteLayout";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
export interface ShowDeltailsProps {
  onDelete: (id: string) => void;
}
const ShowNoteDetails = ({ onDelete }: ShowDeltailsProps) => {
  const navigate = useNavigate();
  const displayedNote = useNote();
  console.log(displayedNote.markdown);
  return (
    <div className="flex flex-col mx-2">
      <nav className="flex items-center justify-between gap-4">
        <div className="flex flex-col  gap-1.5">
          <h1 className="text-3xl font-medium">{displayedNote.title}</h1>
          <div className="tags container flex flex-wrap justify-evenly gap-2">
            {displayedNote.tags.length > 0 &&
              displayedNote.tags.map((tag) => {
                return (
                  <div
                    className="text-white bg-blue-600 py2 px-4 rounded-md"
                    key={displayedNote.id}
                  >
                    {tag.label}
                  </div>
                );
              })}
          </div>
        </div>
        <div className="text-white flex items-center mt-3 justify-end  gap-3">
          <NavLink to={`/${displayedNote.id}/edit`}>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 py-1.5 text-lg px-4 rounded-md cursor-pointer"
            >
              Edit
            </button>
          </NavLink>

          <button
            type="submit"
            className="text-red-500 border border-[#777777] py-1.5 hover:bg-red-600 hover:text-white text-lg px-4 rounded-md cursor-pointer"
            onClick={() => {
              onDelete(displayedNote.id);
              navigate("/");
            }}
          >
            Delete
          </button>

          <NavLink to="/">
            {" "}
            <button
              type="button"
              className="text-[#333] border border-[#777777] py-1.5 px-3 text-lg  hover:bg-gray-400 hover:text-white rounded-md cursor-pointer"
            >
              Back
            </button>
          </NavLink>
        </div>
      </nav>
      <div className="mt-5">
        {" "}
        <Markdown remarkPlugins={[remarkGfm]}>
          {displayedNote.markdown}
        </Markdown>
      </div>{" "}
    </div>
  );
};

export default ShowNoteDetails;
