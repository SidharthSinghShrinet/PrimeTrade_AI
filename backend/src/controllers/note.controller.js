const expressAsyncHandler = require("express-async-handler");
const noteCollection = require("../models/note.model");
const ApiResponse = require("../utils/ApiResponse.utils");
const ErrorHandler = require("../utils/ErrorHandler.utils");

const createNote = expressAsyncHandler(async(req,res,next)=>{
    let {title,body} = req.body;
    let userId = req.user._id;
    let note = await noteCollection.create({title,body,user:userId});
    if(!note) throw new ErrorHandler(500,"Could not create note");
    new ApiResponse(200,true,"Note created successfully",note).send(res);
})

const getAllNotes = expressAsyncHandler(async(req,res,next)=>{
    let userId = req.user._id;
    let notes = await noteCollection.find({user:userId});
    if(notes.length === 0) throw new ErrorHandler(500,"No notes found");
    new ApiResponse(200,true,"Notes fetched successfully",notes).send(res);
})

const updateNotes = expressAsyncHandler(async(req,res,next)=>{
    let noteId = req.params.id;
    let userId = req.user
    let {title,body} = req.body;
    // let note = await noteCollection.findOneAndUpdate({_id:noteId,user:userId},{title,body},{new:true});
    let note = await noteCollection.findOne({_id:noteId,user:userId});
    if(!note) throw new ErrorHandler(500,"Could not found note");
    let updatedNote = await noteCollection.updateOne({_id:noteId},{$set:{
        title:title || note.title,
        body:body || note.body
    }})
    new ApiResponse(200,true,"Note updated successfully",updatedNote).send(res);
})

const deleteNote = expressAsyncHandler(async(req,res,next)=>{
    let noteId = req.params.id;
    let userId = req.user._id;
    const note = await noteCollection.findOneAndDelete({_id:noteId,user:userId});
    if(!note) throw new ErrorHandler(500,"Could not delete note");
    new ApiResponse(200,true,"Note deleted successfully",note).send(res);
})

const getFilteredProduct = expressAsyncHandler(async(req,res,next)=>{

})

module.exports = {
    createNote,
    getAllNotes,
    updateNotes,
    deleteNote,
    getFilteredProduct
}