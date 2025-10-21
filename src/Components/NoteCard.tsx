import React from "react";
import type { SimplifiedNote } from "../Pages/NoteList";
import { NavLink } from "react-router-dom";

export interface NoteCardProps {
  note: SimplifiedNote;
}
const NoteCard = ({ note }: NoteCardProps) => {
  const { id, title, tags } = note;

  return (
    <NavLink to={`/${id}`}>
      <div className="border h-[200px] border-gray-200 py-7 pt-4 px-4 rounded-md flex-center shadow-[2px_2px_9px_-3px_#ddd] hover:tranform hover:-translate-y-[5px] hover:transition-all hover:duration-200 hover:shadow-[0_5px_9px_-5px_#333] overflow-auto">
        <h3 className="text-xl font-medium mb-3">{title}</h3>
        <div className="tagsContainer flex flex-wrap gap-3 ">
          {tags.length > 0 &&
            tags.map((tag) => {
              return (
                <div
                  key={tag.id}
                  className="text-white bg-blue-600 py2 px-4 rounded-md"
                >
                  {tag.label}
                </div>
              );
            })}
        </div>
      </div>
    </NavLink>
  );
};

export default NoteCard;
