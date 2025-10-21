import React, { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import type { Note, Tag } from "../App";
import Select from "react-select";
import NoteCard from "../Components/NoteCard";
import TagsPortal from "../Components/TagsPortal";

export interface SimplifiedNote {
  id: string;
  title: string;
  tags: Tag[];
}

export interface NodeListProps {
  availableTags: Tag[];
  notes: SimplifiedNote[];
  deleteTags: (id: string) => void;
  updateTags: (id: string, label: string) => void;
}
const NoteList = ({
  availableTags,
  notes,
  updateTags,
  deleteTags,
}: NodeListProps) => {
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);
  const [title, setTitle] = useState<string>("");

  const [isOpen, setIsOpen] = useState<boolean>(false);
  //every Show only notes that have ALL the tags the user selected.
  //"For EVERY tag that the user selected, does this note have it?"
  //to make sure our appearing notes have all the tags we are searching for

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesTitle =
        title === "" ||
        note.title.toLocaleLowerCase().includes(title.toLocaleLowerCase());

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every((tag) =>
          note.tags.some((noteTag) => noteTag.id === tag.id)
        );
      return matchesTitle && matchesTags;
    });
  }, [title, selectedTags, notes]);
  const onOpen = () => {
    setIsOpen(true);
  };
  const onClose = () => {
    setIsOpen(false);
  };
  return (
    <div className="flex flex-col">
      <nav className="flex justify-between items-center mb-4.5">
        <h1 className="text-3xl font-semibold"> Notes</h1>
        <div className="text-white flex items-center justify-end  gap-3">
          <NavLink to="/new">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 py-1.5 text-lg px-4 rounded-md cursor-pointer"
            >
              Create
            </button>
          </NavLink>
          {/* <NavLink to="/edit"> */}{" "}
          <button
            type="button"
            className="text-gray-500 border border-gray-700 py-1.5 px-3 text-lg hover:bg-gray-400 hover:text-white rounded-md cursor-pointer"
            onClick={onOpen}
          >
            Edit Tags
          </button>
          {/* </NavLink> */}
        </div>
      </nav>
      <form className="flex gap-8">
        <div className="flex flex-col mb-3 grow">
          <label htmlFor="title" className="mb-2">
            Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            id="title"
            className="border border-gray-300 outline-none rounded-sm py-1 focus:border-4 focus:border-double  focus:border-cyan-500 "
          />
        </div>
        <div className="flex flex-col grow">
          <label htmlFor="tags" className="mb-2">
            Tags
          </label>
          <Select
            isMulti
            id="tags"
            options={availableTags.map((tag) => {
              return { label: tag.label, value: tag.id };
            })}
            value={selectedTags.map((tag) => {
              return { label: tag.label, value: tag.id };
            })}
            onChange={(tags) => {
              setSelectedTags(
                tags.map((tag) => {
                  return { label: tag.label, id: tag.value };
                })
              );
            }}
          />
        </div>
      </form>
      <section className="grid grid-cols-1 sm:grid-col-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-5">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note) => {
            return (
              <div key={note.id} className=" ">
                <NoteCard note={note} />
              </div>
            );
          })
        ) : (
          <p className="text-center text-3xl text-blue-700 font-mediums">
            Let's Add New Notes
          </p>
        )}
      </section>
      {isOpen && (
        <TagsPortal
          isOpen={isOpen}
          onOpen={onOpen}
          onClose={onClose}
          updateTags={updateTags}
          deleteTags={deleteTags}
          availableTags={availableTags}
        />
      )}
    </div>
  );
};

export default NoteList;
