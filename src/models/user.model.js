import mongoose, {Schema} from "mongoose";

const userSchema = new Schema(
    {
        avatar : {
            type:{
                url : String,
                localPath : String,
            },
            default:{
                url:`https://placehold.co/600x400`,
                localPath: ""
            }
        },
        userName:{
            type : String,
            require: true, //mongodb let you write business logic here without any seperate code
            unique: true,
            lowercase : true,
            trim : true,
            index : true
        },
        email:{
          type : String,
          require : true,
          unique : true,
          trim : true,
          lowercase : true,  
        },
        fullName:{
            type:true,
            trim:true,
        },
        password:{
            type: String,
        },
        isEmailVerified:{
            type: boolean,
            
        }

    }
)

export const User = mongoose.model("user", userSchema); 