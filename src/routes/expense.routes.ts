import {Router} from "express";
import { handleGetAllExpense, handleGetExpenseById, handleGetExpensesByCategory, handleGetExpensesByUserId, handleGetSumOfExpensesByCategory, handleGetSumOfExpensesByUserId, handleGetSumOfExpensesPerMonth, handleCreateExpense, handleDeleteExpense, handleUpdateExpense } from "../controllers/expense.controller.js";

const router = Router();

router.get('/', handleGetAllExpense);
router.get('/:id', handleGetExpenseById);
router.get('/user/:userId', handleGetExpensesByUserId);
router.get('/user/:userId/category', handleGetExpensesByCategory);
router.get('/user/:userId/sum/category', handleGetSumOfExpensesByCategory);
router.get('/user/:userId/sum', handleGetSumOfExpensesByUserId);
router.get('/user/:userId/sum/month', handleGetSumOfExpensesPerMonth);
router.post('/', handleCreateExpense);
router.put('/:id', handleUpdateExpense);
router.delete('/:id', handleDeleteExpense);

export default router;