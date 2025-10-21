import React from "react";
import ReactDOM from "react-dom";
import type { Tag } from "../App";
export interface TagsPortalProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  availableTags: Tag[];
  updateTags: (id: string, label: string) => void;
  deleteTags: (id: string) => void;
}
const TagsPortal = ({
  isOpen,
  onOpen,
  onClose,
  updateTags,
  deleteTags,
  availableTags,
}: TagsPortalProps) => {
  const tagsPortal = document.getElementById("tagsPortal");

  if (!tagsPortal) return null;
  return ReactDOM.createPortal(
    <div className="flex justify-center items-center">
      <div
        className="bg-black/50 fixed inset-0 flex justify-center items-center"
        onClick={onClose}
      ></div>
      {/*  */}
      <div className="bg-white rounded-md w-[540px] h-[500px] fixed top-1/5 py-3.5 px-5 overflow-auto">
        <section className="flex justify-between border-b border-[#ddd] pb-4">
          <h2 className="text-xl font-[500]">Edit Tags</h2>
          <span
            onClick={onClose}
            className="transform scale-x-120 text-gray-600 text-xl cursor-pointer"
          >
            X
          </span>
        </section>
        <div className="tagsContainer mt-3 flex flex-col gap-5">
          {availableTags.map((tag) => {
            return (
              <div
                key={tag.id}
                className="tagLine flex justify-between items-center gap-8 "
              >
                <input
                  className="text-xl border border-[#ddd] rounded-md py-1.5 px-2.5 grow"
                  value={tag.label}
                  onChange={(e) => updateTags(tag.id, e.target.value)}
                />

                <span
                  className="transform scale-x-120 text-gray-600 border border-[#333] py-2 px-3 rounded-lg cursor-pointer"
                  onClick={() => deleteTags(tag.id)}
                >
                  X
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>,
    tagsPortal
  );
};

export default TagsPortal;
