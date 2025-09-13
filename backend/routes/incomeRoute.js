import express from "express";
import incomecontroller from '../controllers/incomeController.js';
import protect from '../middlewares/authMiddleware.js';

const { addIncome, getAllIncome,  deleteIncome, downloadIncomeExcel } = incomecontroller;

const router = express.Router();

router.post('/add', protect, addIncome);
router.get('/get', protect, getAllIncome);
router.get('/downloadexcel', protect, downloadIncomeExcel);
router.delete('/:id', protect, deleteIncome);

export default router;