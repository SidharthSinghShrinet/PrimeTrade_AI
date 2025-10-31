import { createSlice } from "@reduxjs/toolkit";


const notesSlice = createSlice({
    name:"notes",
    initialState:{
        allNotes:null,
        editIdx:null,
        search:"",
        totalSearchNotes:[]
    },
    reducers:{
        setAllNotes:(state,action)=>{
            state.allNotes = action.payload;
        },
        setEditIdx:(state,action)=>{
            state.editIdx = action.payload;
        },
        setSearch:(state,action)=>{
            state.search = action.payload;
        },
        setTotalSearchNotes:(state,action)=>{
            state.totalSearchNotes = action.payload;
        }
    }
})

export const {setAllNotes,setEditIdx,setTotalSearchNotes,setSearch} = notesSlice.actions;
export default notesSlice.reducer;  