const mongoose = require("mongoose");

const knowledgeSchema = new mongoose.Schema({
    question:{
        type:String,
        required:true
    },
    answer:{
        type:String,
        required:true
    }
},{
    timestamps:true
});
module.exports = mongoose.model("Knowledge", knowledgeSchema);