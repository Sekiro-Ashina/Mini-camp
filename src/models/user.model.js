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
            type:String,
            trim:true,
        },
        password:{
            type: String,
            required : [true, "Password is required gng"]
        },
        isEmailVerified:{
            type: boolean,
            default: false
        },
        refreshToken :{
            type: String
        },
        forgotPasswordToken: {
            type: String
        },
        forgotPasswordExpiry:{
            type: Date
        },
        emailVerificationToken:{
            type:String,
        },
        emailVerificationExpiry:{
            type:Date
        }
    },{
        timestamps:true,
    },
);

export const User = mongoose.model("user", userSchema); 