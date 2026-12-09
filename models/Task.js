const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  title:{type:String,required:true,trim:true},
  description:String,
  status:{type:String,enum:['pending','completed'],default:'pending'},
  priority:{type:Number,min:1,max:5},
  dueDate:Date
}, {timestamps:true});
module.exports = mongoose.model('Task', schema);
