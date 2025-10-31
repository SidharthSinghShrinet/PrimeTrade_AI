import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAllNotes, setTotalSearchNotes } from "../redux/notesSlice";
import EditNote from "./EditNote";
import AxiosInstance from "../routes/AxiosInstance";

function Searchnotes() {
  const dispatch = useDispatch();
  let search = useSelector((state) => state.notes.search);
  let allNotes = useSelector((state) => state.notes.allNotes);
  let totalSearchedNotes = useSelector((state) => state.notes.totalSearchNotes);

  useEffect(() => {
    const filteredNotes = allNotes.filter((note) =>
      note.title.toLowerCase().includes(search.toLowerCase())
    );
    dispatch(setTotalSearchNotes(filteredNotes));
  }, [search]);
  return (
    <div className="w-full">
      {totalSearchedNotes.length > 0 ?
        totalSearchedNotes.map((note, idx) => (
          <div key={idx} className="grid grid-cols-3 w-full items-center mb-2">
            <p className="md:w-[30%] lg:w-[30%]">{note.title}</p>
            <p className="md:w-[70%] lg:w-[70%]">{note.body}</p>
          </div>
        )):(<div className="w-full flex justify-center items-center p-15">
          <p className="text-2xl font-semibold">No notes found</p>
        </div>)}
    </div>
  );
}

export default Searchnotes;
