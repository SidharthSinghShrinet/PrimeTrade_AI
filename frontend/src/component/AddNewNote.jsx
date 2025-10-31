import React, { useState } from "react";
import { Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import AxiosInstance from "../routes/AxiosInstance";
import { setAllNotes } from "../redux/notesSlice";

function AddNewNote() {
  const [open, setOpen] = useState(false);
  let allNotes = useSelector((state) => state.notes.allNotes);
  let dispatch = useDispatch();
  let [addNotes, setaddNotes] = useState({ title: "", body: "" });
  function handleChange() {
    let { name, value } = event.target;
    setaddNotes({ ...addNotes, [name]: value });
  }
  async function handleUpdate(){
    try {
      let response = await AxiosInstance.post(`/notes/create`,addNotes);
      // console.log(response);
      if(response.data.response.success){
        dispatch(setAllNotes([...allNotes,response.data.response.data]));
        setOpen(false);
      }
    } catch (error) {
      console.log(error);
    }
    // console.log(addNotes);
  }
  return (
    <div className="">
      <Button onClick={() => setOpen(!open)} variant="contained">
        <span className="text-sm">Add Note</span>
      </Button>
      {open && (
        <div className="absolute z-10 top-[15%] left-[12.5%] w-[75%] h-[75%] bg-black">
          <button className="flex justify-end w-full h-fit">
            <span onClick={()=>setOpen(false)} className="font-extrabold text-white pr-2 text-2xl">X</span>
          </button>
          <div className="flex flex-col items-center">
            <input className="bg-gray-300 w-[60%] text-gray-800" type="text" name="title" value={addNotes.title} onChange={handleChange} placeholder="Add Title"/>
            <br />
            <input className="bg-gray-300 w-[60%] text-gray-800" type="text" name="body" value={addNotes.body} onChange={handleChange} placeholder="Add Body"/>
            <br />
            <Button onClick={handleUpdate} variant="contained">Add</Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddNewNote;
