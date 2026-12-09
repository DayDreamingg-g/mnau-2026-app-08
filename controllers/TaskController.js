const Task = require('../models/Task');
exports.createTask = data => Task.create(data);
exports.getAllTasks = () => Task.find().sort({createdAt:-1});
exports.getTaskById = id => Task.findById(id);
exports.getTasksByStatus = status => Task.find({status});
exports.updateTask = (id, data) => Task.findByIdAndUpdate(id, data, {new:true,runValidators:true});
exports.markAsCompleted = id => exports.updateTask(id,{status:'completed'});
exports.deleteTask = id => Task.findByIdAndDelete(id);
exports.getTasksSummary = async () => {
  const summary = {pending:0, completed:0};
  const rows = await Task.aggregate([{$group:{_id:'$status',count:{$sum:1}}}]);
  for (const row of rows) summary[row._id] = row.count;
  return summary;
};
