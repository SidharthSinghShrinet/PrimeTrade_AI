import Navbar from "../component/Navbar"
import NoteSection from "../component/NoteSection"
import Profile from "../component/Profile"

function Dashboard() {
  return (
    <div>
      <Navbar/>
      <Profile/>
      <NoteSection/>
    </div>
  )
}

export default Dashboard