import {ApiResponse} from "../utils/api-Response.js";
import { asyncHandler } from "../utils/async-handler.js";

// You can use try catch but we are going with async handler so we dont have to write try catch everywhere
// const healthCheck = ((req,res) =>{
//     try {
//         res
//         .status(200)
//         .json(new ApiResponse (200,{message:"Server is running"}));
//     } catch (error) {
        
//     }
// })

const healthCheck = asyncHandler(async(req,res) => {
    res.status(200)
    .json(new ApiResponse(200,null,{message:"Server is running async handler working properly"}))
});

export {healthCheck};