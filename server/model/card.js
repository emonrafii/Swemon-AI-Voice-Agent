const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema({
    account:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Account",
        required:true
    },
    cardNumber:{
        type:String,
        required:true
    },
    lastFour:{
        type:String,
        required:true
    },
    expiryDate:{
        type:String,
        required:true
    },
    pin:{
        type:String,
        required:true
    },
    securityQuestion:{
        type:String,
        required:true
    },
    securityAnswer:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["Active","Blocked"],
        default:"Active"
    }
},{
    timestamps:true
});
module.exports = mongoose.model("Card",cardSchema);