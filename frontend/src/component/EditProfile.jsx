import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import AxiosInstance from "../routes/AxiosInstance";
import { toast } from "react-toastify";
import {useDispatch} from "react-redux";
import { setResponse } from "../redux/profileStore";
function EditProfile({setOpenEdit}) {
  let [updateDetails,setUpdateDetails] = useState({
    username:"",
    email:""
  });
  const dispatch = useDispatch();
  function handleChange(e){
    let {name,value } = e.target;
    setUpdateDetails({...updateDetails,[name]:value});
  }
  async function handleUpdate(e){
    e.preventDefault();
    try {
      let response = await AxiosInstance.put("/profile/update",updateDetails);
      if(response.data.response.success){
        toast.success(response.data.response.message);
        setOpenEdit(false);
        dispatch(setResponse(response.data.response.data));
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.response.message);
    }
  }
  console.log(updateDetails);
  return (
    <div className="w-full h-[300px] bg-gray-100 flex flex-col items-center p-5 justify-evenly">
      <p className="text-3xl font-bold">Edit Profile</p>
      <form action="" className="flex flex-col gap-5">
        <TextField
          id="username-input"
          name="username"
          label="Username"
          variant="outlined"
          value={updateDetails.username}
          onChange={handleChange}
        />
        <TextField
          id="email-input"
          name="email"
          label="Email"
          variant="outlined"
          value={updateDetails.email}
          onChange={handleChange}
        />
        <Button onClick={handleUpdate} variant="contained">
          Update Details
        </Button>
      </form>
    </div>
  );
}

export default EditProfile;
