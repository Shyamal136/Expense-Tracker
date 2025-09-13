import express from "express";
import expensecontroller from '../controllers/expenseController.js';
import protect from '../middlewares/authMiddleware.js';

const { addExpense, getAllExpense,  deleteExpense, downloadExpenseExcel } = expensecontroller;

const router = express.Router();

router.post('/add', protect, addExpense);
router.get('/get', protect, getAllExpense);
router.get('/downloadexcel', protect, downloadExpenseExcel);
router.delete('/:id', protect, deleteExpense);

export default router;