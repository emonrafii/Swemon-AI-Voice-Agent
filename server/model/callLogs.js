const mongoose=require("mongoose");

const callLogSchema=new mongoose.Schema({
    callSid:{
        type:String,
        required:true
    },
    phoneNumber:String,
    account:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Account"
    },
    conversation:[{
        role:{
            type:String,
            enum:["user", "assistant"]
            },
        text:String,
        time:{
            type:Date,
            default:Date.now
        }
    }],
    duration: Number,
    status:{
        type:String,
        enum:[
            "Pending",
            "Processing",
            "Solved",
            "Failed"
        ],
        default:"Pending"
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});
module.exports=mongoose.model("CallLog", callLogSchema);