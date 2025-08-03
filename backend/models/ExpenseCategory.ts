import mongoose from "mongoose";

const expenseCategorySchema = new mongoose.Schema({
userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true,
},
name: {
    type: String,
    required: true,
    trim: true,
  },
})

export default mongoose.model("ExpenseCategory", expenseCategorySchema);
