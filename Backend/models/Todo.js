const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema({
    title:{type:String
        ,reuired :true},

        
    completed:{type:Boolean,
        default:false}
});

module.exports=mongoose.model("Todo",TodoSchema);
