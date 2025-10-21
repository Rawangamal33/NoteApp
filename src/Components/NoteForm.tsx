import React, { useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import CreatableSelect from "react-select/creatable";
import type { NoteData, Tag } from "../App";
import { v4 as uuidv4 } from "uuid";

//Creatable Multiselect Example
//value need controlled state react state  like usestate
//deaultvalue is uncontrolled user can type anything
interface NoteFormProps extends Partial<NoteData> {
  onSubmit: (data: NoteData) => void;
  onAddTag: (newTag: Tag) => void;
  availableTags: Tag[];
}
const NoteForm = ({
  onSubmit,
  title = "",
  markdown = "",
  tags = [],
  onAddTag,
  availableTags,
}: NoteFormProps) => {
  const navigate = useNavigate();
  const [selectedTags, setSelectedTags] = useState<Tag[]>(tags);
  const titleRef = useRef<HTMLInputElement>(null);
  const markdownRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({
      // ! This is like telling typescript: trust me, this will NEVER be null
      title: titleRef.current!.value,
      markdown: markdownRef.current!.value,
      tags: selectedTags,
    });
    navigate("-1");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex gap-8">
        <div className="flex flex-col mb-3 grow">
          <label htmlFor="title" className="mb-2">
            Title
          </label>
          <input
            ref={titleRef}
            type="text"
            defaultValue={title}
            id="title"
            className="border border-gray-300 outline-none rounded-sm py-1 focus:border-4 focus:border-double  focus:border-cyan-500 "
          />
        </div>
        <div className="flex flex-col grow">
          <label htmlFor="tags" className="mb-2">
            Tags
          </label>
          <CreatableSelect
            isMulti
            id="tags"
            options={availableTags.map((tag) => {
              return { label: tag.label, value: tag.id };
            })}
            value={selectedTags.map((tag) => {
              return { label: tag.label, value: tag.id };
            })}
            //label is the inputValue what the user typed
            onCreateOption={(label) => {
              const newTag = { id: uuidv4(), label };
              onAddTag(newTag);
              setSelectedTags((prev) => [...prev, newTag]);
            }}
            onChange={(tags) => {
              setSelectedTags(
                tags.map((tag) => {
                  return { label: tag.label, id: tag.value };
                })
              );
            }}
          />
        </div>
      </div>
      <div className="flex flex-col mb-3 ">
        <label htmlFor="body" className="mb-2">
          Body
        </label>
        <textarea
          ref={markdownRef}
          required
          id="body"
          defaultValue={markdown}
          rows={15}
          className="border border-gray-300 outline-none rounded-sm py-1 focus:border-4 focus:border-double  focus:border-cyan-500"
        />
      </div>
      <div className="text-white flex items-center justify-end mt-6 gap-3">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-500 py-1.5 text-lg px-4 rounded-md cursor-pointer"
        >
          Save
        </button>
        <NavLink to="-1">
          {" "}
          <button
            type="button"
            className="bg-gray-500 py-1.5 px-3 text-lg hover:bg-gray-400 rounded-md cursor-pointer"
          >
            Cancel
          </button>
        </NavLink>
      </div>
    </form>
  );
};

export default NoteForm;
