import xlsx from 'xlsx';
import Income from "../models/Income.js";
// import Income from "../models/Income.js";

// Add Income Schema
const addIncome = async (req, res) => {

    console.log("Incoming Income Body:", req.body);

    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    

    try {
        const { icon, source, amount, date } = req.body;

        // Validation: Check for missing fields 
        if(!source || !amount || !date){
            return res.status(400).json({message: "All fields are required"});
        }

        const parsedDate = new Date(date);
        if (isNaN(parsedDate)) {
            return res.status(400).json({ message: "Invalid date format" });
        }

        const newIncome = new Income({
            userId,
            icon,
            source,
            amount,
            date: new Date(date)
        });
        await newIncome.save();
        res.status(200).json(newIncome);
    } catch (err) {
        console.error("Error in addIncome:", err);
        res.status(500).json({message: "Server Error"});
    }
}

// Get All Income Schema
const getAllIncome = async (req, res) => {
    const userId = req.user.id;
    try {
        const income = await Income.find({userId}).sort({date: -1});
        res.json(income);
    } catch (error) {
        res.status(500).json({ message: "server Error"});
    }
}

// Delete Income Schema
const deleteIncome = async (req, res) => {
    try{
        await Income.findByIdAndDelete(req.params.id);
        res.json({messge: "Income deleted successfully"});
    }
    catch(error){
        res.status(500).json({message: "Server Error"});
    }
}

// download Schema
const downloadIncomeExcel = async (req, res) => {
    const userId = req.user.id;
    try {
        const income = await Income.find({userId}).sort({date: -1});
        
        // Prepare data for Excel
        const data = income.map((item) => ({
            Source: item.source,
            Amount: item.amount,
            Date: item.date,
        }));

        const wb = xlsx.utils.book_new();           // for creating workbook
        const ws = xlsx.utils.json_to_sheet(data);  // for creating worksheet to store converted sheet from json
        xlsx.utils.book_append_sheet(wb, ws, "Income");      // appending the workshoot to workbook
        xlsx.writeFile(wb, 'income_details.xlsx');
        res.download('income_details.xlsx');
    } catch (error) {
        res.status(500).json({message: "Server Error"});
    }
}


export default { addIncome, getAllIncome, deleteIncome, downloadIncomeExcel};