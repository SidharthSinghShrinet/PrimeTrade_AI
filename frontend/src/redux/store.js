import {configureStore} from "@reduxjs/toolkit";
import profileReducer from "./profileStore";
import notesReducer from "./notesSlice";
export const store = configureStore({
    reducer:{
        profile:profileReducer,
        notes:notesReducer
    }
});