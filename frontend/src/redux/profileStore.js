import { createSlice } from "@reduxjs/toolkit";

const profileSlice = createSlice({
    name:"profile",
    initialState:{
        response:null
    },
    reducers:{
        setResponse:(state,action) => {
            state.response = action.payload;
        }
    }
})

export const {setResponse} = profileSlice.actions;
export default profileSlice.reducer;