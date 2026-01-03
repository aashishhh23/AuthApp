// model bnane ke liye 2 chiz 
// 1] Name of model 
// 2] Schema(use mongoose)

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema ({
    name: {
        type:String,
        required:true,
        trim:true,
    },
    email: {
        type:String,
        required:true,
        trim:true,
    },
    password: {
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum: ["Admin", "student", "visitor"],
        default:"student",
    }
});

module.exports = mongoose.model("user", userSchema);