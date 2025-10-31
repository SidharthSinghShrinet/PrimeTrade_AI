import { useEffect, useState } from "react";
import AxiosInstance from "../routes/AxiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { setAllNotes, setEditIdx } from "../redux/notesSlice";
import AddNewNote from "./AddNewNote";
import EditNote from "./EditNote";
import Search from "./Searchbox";
import Searchnotes from "./Searchnotes";

function NoteSection() {
  const allNotes = useSelector((state) => state.notes.allNotes);
  const filterOption = ["Title A to Z", "Title Z to A"];
  const [selectedOption, setSelectedOption] = useState("");
  console.log(selectedOption);
  let search = useSelector((state) => state.notes.search);
  let dispatch = useDispatch();
  useEffect(()=>{
    if(selectedOption === "Title A to Z"){
      let sortedNotes = [...allNotes].sort((a,b)=>a.title.localeCompare(b.title));
      dispatch(setAllNotes(sortedNotes));
    } else if(selectedOption === "Title Z to A"){
      let sortedNotes = [...allNotes].sort((a,b)=>b.title.localeCompare(a.title));
      dispatch(setAllNotes(sortedNotes));
    }
  },[selectedOption]);
  function handleEdit(idx) {
    dispatch(setEditIdx(idx));
  }
  async function handleDelete(idx) {
    let notes = [...allNotes];
    try {
      let response = await AxiosInstance.delete(
        `/notes/delete/${notes[idx]._id}`
      );
      if (response.data.response.success) {
        notes.splice(idx, 1);
        dispatch(setAllNotes(notes));
      }
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    async function getNotes() {
      try {
        let response = await AxiosInstance.get("/notes/notes");
        if (response.data.response.success) {
          dispatch(setAllNotes(response.data.response.data));
        }
      } catch (error) {
        console.log(error);
      }
    }
    getNotes();
  }, []);
  return (
    <>
      <div className="border relative container mx-auto p-3 bg-gray-200 flex flex-col justify-start items-center md:w-[75%] lg:w-[50%]">
        <p className="text-4xl font-bold">Note Section(CRUD)</p>
        <div className="flex flex-wrap md:flex-row md:justify-between lg:flex-row lg:justify-between lg:items-center lg:gap-4">
          <div className="flex gap-5 m-4 items-center">
            <Search />
            <div>
              <select name="filter" id="filter" value={selectedOption} onChange={(e)=>setSelectedOption(e.target.value)}>
                <option value="" disabled>SortBy: Select filter</option>
                {filterOption.map((option,idx)=>(
                  <option value={option} key={idx}>{option}</option>
                ))}
              </select>
            </div>
            <AddNewNote />
          </div>
        </div>
        <div className="grid grid-cols-3 w-full items-center text-xl font-bold">
          <p>Title</p>
          <p>Body</p>
          <p>Action</p>
        </div>
        {search ? (
          <Searchnotes/>
        ) : (
          <div className="w-full">
            {allNotes?.length > 0 ?
              allNotes.map((note, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-3 w-full items-center mb-2"
                >
                  <p className="md:w-[30%] lg:w-[30%]">{note.title}</p>
                  <p className="md:w-[70%] lg:w-[70%]">{note.body}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(idx)}
                      className="bg-blue-400 text-white text-md px-3 py-2 rounded-xl"
                    >
                      <EditNote />
                    </button>
                    <button
                      onClick={() => handleDelete(idx)}
                      className="bg-red-400 text-white text-md px-3 py-2 rounded-xl"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )):
              (<div className="w-full flex justify-center items-center p-15">
                <p className="text-2xl font-semibold">No notes available</p>
              </div>)}
          </div>
        )}
      </div>
    </>
  );
}

export default NoteSection;
