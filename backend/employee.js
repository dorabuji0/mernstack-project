import mongoose, { Schema } from "mongoose";

const employeeschema=new Schema({


    name:{ 
        type:String,
        required:true
    },
    age:{
        type:String,required:true
    },
    salary:{
        type:String,requried:true
    },
    designation:{
        type:String,requried:true
    },

})
const employee=mongoose.model("EMPLOYEE",employeeschema)
export default employee
