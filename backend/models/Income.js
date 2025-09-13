import Mongoose from "mongoose";

const IncomeSchema = new Mongoose.Schema({
    userId: { type: Mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    icon: { type: String },
    source: { type: String, required: true},
    amount: { type: Number, required: true},
    date: { type: Date, default: Date.now},
}, {timestamps: true});

const Income = Mongoose.model("Income", IncomeSchema);
export default Income; 