import { getAllExpenses, getExpenseById, getExpensesByCategory, getExpensesByUserId, getSumOfExpensesByCategory, getSumOfExpensesByUserId, getSumOfExpensesPerMonth, createExpense, updateExpense, deleteExpense } from "../services/expense.service.js";
import type { Request, Response, NextFunction } from "express";

export async function handleGetAllExpense(req: Request, res: Response, next: NextFunction) {
    try {
        const expenses = await getAllExpenses();
        return res.status(200).json(expenses);
    } catch (error) {
        next(error);
    }
}

export async function handleGetExpenseById(req: Request, res: Response, next: NextFunction) {
    const id = req.params.id as string;
    try {
        const expense = await getExpenseById(id);
        return res.status(200).json(expense);
    } catch (error) {
        next(error);
    }
}

export async function handleGetExpensesByCategory(req: Request, res: Response, next: NextFunction) {
    const userId = req.params.userId as string;
    const category = req.query.category as string; 
    try {
        const expenses = await getExpensesByCategory(userId, category);
        return res.status(200).json(expenses);
    } catch (error) {
        next(error);
    }
}

export async function handleGetExpensesByUserId(req: Request, res: Response, next: NextFunction) {
    const userId = req.params.userId as string;
    try {
        const expenses = await getExpensesByUserId(userId);
        return res.status(200).json(expenses);
    } catch (error) {
        next(error);
    }
}

export async function handleGetSumOfExpensesPerMonth(req: Request, res: Response, next: NextFunction) {
    const userId = req.params.userId as string;
    const month = parseInt(req.query.month as string);
    const year = parseInt(req.query.year as string);
    try {
        const sum = await getSumOfExpensesPerMonth(userId, month, year);
        return res.status(200).json(`Suma de gastos por mes ${month}/${year}: ${sum}`);
    } catch (error) {
        next(error);
    }
}

export async function handleGetSumOfExpensesByUserId(req: Request, res: Response, next: NextFunction) {
    const userId = req.params.userId as string;
    try {
        const sum = await getSumOfExpensesByUserId(userId);
        return res.status(200).json(`Suma de gastos: ${sum}`);
    } catch (error) {
        next(error);
    }
}

export async function handleGetSumOfExpensesByCategory(req: Request, res: Response, next: NextFunction) {
    const userId = req.params.userId as string;
    const category = req.query.category as string;
    try {
        const sum = await getSumOfExpensesByCategory(userId, category);
        return res.status(200).json(`Suma de gastos por categoría ${category}: ${sum}`);
    } catch (error) {
        next(error);
    }
}

export async function handleCreateExpense(req: Request, res: Response, next: NextFunction) {
    const {amount, description, category, date, userId} = req.body;
    try {
        const expense = await createExpense(amount, description, category, userId, date);
        return res.status(201).json(expense);
    } catch (error) {
        next(error);
    }
}

export async function handleUpdateExpense(req: Request, res: Response, next: NextFunction) {
    const id = req.params.id as string;
    const data = req.body;
    try {
        const updateExpenseResult = await updateExpense(id,data);
        return res.status(200).json(updateExpenseResult);
    } catch (error) {
        next(error);
    }
}

export async function handleDeleteExpense(req: Request, res: Response, next: NextFunction) {
    const id = req.params.id as string;
    try {
        await deleteExpense(id);
        return res.status(204).send();
    } catch (error) {
        next(error);
    }
}