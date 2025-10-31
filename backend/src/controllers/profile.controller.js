const expressAsyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse.utils');
const ErrorHandler = require('../utils/ErrorHandler.utils');
const userCollection = require('../models/user.model');

const getprofile = expressAsyncHandler(async (req, res, next) => {
    let userId = req.user._id;
    let user = await userCollection.findOne({_id:userId}).select(`-password -__v -createdAt -updatedAt`);
    if(!user){
        throw new ErrorHandler(404,"User Not Found!");
    }
    new ApiResponse(200,true,"User Profile Fetched Successfully",user).send(res);
});

const updateProfile = expressAsyncHandler(async (req, res, next) => {
   let userId = req.user._id;
   let {username,email} = req.body;
   let user = await userCollection.findOneAndUpdate({_id:userId},{username,email},{new:true,runValidators:true});
   if(!user){
    throw new ErrorHandler(404,"User Not Found!");
   }
   new ApiResponse(200,true,"User Profile Updated Successfully",user).send(res);
});

module.exports = {
    getprofile,
    updateProfile
};