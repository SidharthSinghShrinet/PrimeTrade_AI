import { useState } from "react";
import AxiosInstance from "../routes/AxiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { setAllNotes } from "../redux/notesSlice";

function EditNote() {
    const dispatch = useDispatch();
  let [open, setOpen] = useState(false);
  let editIdx = useSelector((state) => state.notes.editIdx);
  let allNotes = useSelector((state) => state.notes.allNotes);
//   console.log(allNotes)
//   console.log(editIdx)
  let [updateNotes, setupdateNotes] = useState({ title: "", body: "" });
  function handleChange(e) {
    let { name, value } = e.target;
    setupdateNotes({ ...updateNotes, [name]: value });
  }
  async function handleUpdate(e) {
    e.preventDefault();
    try {
        let response = await AxiosInstance.put(`/notes/update/${allNotes[editIdx]._id}`,updateNotes);
        console.log(response);
        if(response.data.response.success){
            let response = await AxiosInstance.get("/notes/notes");
            if (response.data.response.success) {
                dispatch(setAllNotes(response.data.response.data));
                setOpen(false);
            }
        }
    } catch (error) {
        console.log(error);
    }
  }
  return (
    <div>
      <div onClick={() => setOpen(!open)}>
        <span>Edit</span>
      </div>
      {open && (
        <div className="absolute z-10 top-[15%] left-[12.5%] w-[75%] h-[75%] bg-black">
          <div className="flex justify-end w-full h-fit">
            <span
              onClick={() => setOpen(false)}
              className="font-extrabold text-white pr-2 text-2xl"
            >
              X
            </span>
          </div>
          <div className="flex flex-col items-center">
            <input
              className="bg-gray-300 w-[60%] text-gray-800"
              type="text"
              name="title"
              value={updateNotes.title}
              onChange={handleChange}
              placeholder="Edit Title"
            />
            <br />
            <input
              className="bg-gray-300 w-[60%] text-gray-800"
              type="text"
              name="body"
              value={updateNotes.body}
              onChange={handleChange}
              placeholder="Edit Body"
            />
            <br />
            <div className="bg-blue-400 px-2 py-1 rounded-lg text-xl" onClick={handleUpdate}>Edit</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EditNote;
