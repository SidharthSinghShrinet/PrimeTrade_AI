import TextField from "@mui/material/TextField";
import { useDispatch, useSelector } from "react-redux";
import { setSearch } from "../redux/notesSlice";
function Search() {
    const dispatch = useDispatch();
    const search = useSelector((state)=>state.notes.search);
  return (
    <div>
      <TextField id="outlined-basic" value={search} onChange={(e)=>dispatch(setSearch(e.target.value))} label="Search Title" variant="outlined" />
    </div>
  );
}

export default Search;
