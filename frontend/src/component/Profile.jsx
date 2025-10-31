import { useState } from "react";
import { useSelector } from "react-redux";

import EditProfile from "./EditProfile";

function Profile() {
  const profileDetails = useSelector((state) => state.profile.response);
  let [openEdit, setOpenEdit] = useState(false);
  function handleCancel(){
    setOpenEdit(false);
  }
  return (
    <>
      <div className="w-full h-[250px] border flex-col flex justify-start items-center gap-5 mt-10 p-5">
        <p className="text-3xl font-bold">Profile Section</p>
        <p className="text-xl font-semibold">
          Username: {profileDetails?.username || "Guest"}
        </p>
        <p className="text-xl font-semibold">
          Email: {profileDetails?.email || "guest@gmail.com"}
        </p>
        <div className="flex gap-4">
          <button
            onClick={() => setOpenEdit(!openEdit)}
            className="text-lg bg-green-400 p-2 rounded-xl"
          >
            Edit Profile
          </button>
          <button onClick={handleCancel} className="text-lg bg-blue-500 p-2 rounded-xl">Cancel</button>
        </div>
      </div>
      {openEdit?<EditProfile setOpenEdit={setOpenEdit}/>:null}
    </>
  );
}

export default Profile;
