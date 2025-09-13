import xlsx from 'xlsx';
import Expense from "../models/Expense.js";

// Add Expense Schema
const addExpense = async (req, res) => {

    console.log("Incoming Expense Body:", req.body);

    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    

    try {
        const { icon, category, amount, date } = req.body;

        // Validation: Check for missing fields 
        if(!category || !amount || !date){
            return res.status(400).json({message: "All fields are required"});
        }

        const parsedDate = new Date(date);
        if (isNaN(parsedDate)) {
            return res.status(400).json({ message: "Invalid date format" });
        }

        const newExpense = new Expense({
            userId,
            icon,
            category,
            amount,
            date: new Date(date)
        });
        await newExpense.save();
        res.status(200).json(newExpense);
    } catch (err) {
        console.error("Error in addExpense:", err);
        res.status(500).json({message: "Server Error"});
    }
}

// Get All Expense Schema
const getAllExpense = async (req, res) => {
    const userId = req.user.id;
    try {
        const expense = await Expense.find({userId}).sort({date: -1});
        res.json(expense);
    } catch (error) {
        res.status(500).json({ message: "server Error"});
    }
}

// Delete Expense Schema
const deleteExpense = async (req, res) => {
    try{
        await Expense.findByIdAndDelete(req.params.id);
        res.json({messge: "Expense deleted successfully"});
    }
    catch(error){
        res.status(500).json({message: "Server Error"});
    }
}

// download Expense Schema
const downloadExpenseExcel = async (req, res) => {
    const userId = req.user.id;
    try {
        const expense = await Expense.find({userId}).sort({date: -1});
        
        // Prepare data for Excel
        const data = expense.map((item) => ({
            Source: item.source,
            Amount: item.amount,
            Date: item.date,
        }));

        const wb = xlsx.utils.book_new();           // for creating workbook
        const ws = xlsx.utils.json_to_sheet(data);  // for creating worksheet to store converted sheet from json
        xlsx.utils.book_append_sheet(wb, ws, "Expense");      // appending the workshoot to workbook
        xlsx.writeFile(wb, 'expense_details.xlsx');
        res.download('expense_details.xlsx');
    } catch (error) {
        res.status(500).json({message: "Server Error"});
    }
}


export default { addExpense, getAllExpense, deleteExpense, downloadExpenseExcel};