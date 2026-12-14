import mongoose, {Schema} from "mongoose";
import bcrypt from "bcrypt";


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

// Write prehooks/methods just before exporting the model
userSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next()
    this.password = await bcrypt.hash(this.password,10) //right now the problem is if you'll change anything let say email,avatar,phone,fullname anything which is save ops, this hash() will run again and again means encrypting the encryption. But we dont want that that's why if()
    next()
})

userSchema.methods.isPasswordCorrect = async function(password) {
   return await bcrypt.compare(password, this.password);
};


export const User = mongoose.model("user", userSchema); 