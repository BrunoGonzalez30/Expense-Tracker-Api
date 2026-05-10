import { findAll, findById, findByUserId, findByCategory, create, update, deleteById } from "../repositories/expense.repository.js";
import {Prisma} from '../generated/prisma/index.js';
import { getUserById } from "../repositories/user.repository.js";
import  {Category} from "../generated/prisma/index.js";
import AppError from "../errors/AppError.js";

export async function getAllExpenses() {
    return await findAll();
}

export async function getExpenseById(id: string) {
    const expense = await findById(id);
    if (expense === null) {
        throw new AppError(`Expense with id ${id} not found`, 404);
    }
    return expense;
}

export async function getExpensesByUserId(userId: string) {
    const user = await getUserById(userId);
    if (!user) {
        throw new AppError("User not found", 400);
    }

    return await findByUserId(userId);
}

export async function getExpensesByCategory(userId: string, category: string) {
    const user = await getUserById(userId);
    if (!user) {
        throw new AppError("User not found", 400);
    }

    const validCategories = Object.values(Category);
    if (!validCategories.includes(category as Category)) {
        throw new AppError(`Invalid category. Valid categories are: ${validCategories.join(", ")}`, 400);
    }

    return await findByCategory(userId, category as Category);
}

export async function getSumOfExpensesPerMonth(userId: string, month: number, year: number) {
    const user = await getUserById(userId);
    if (!user) {
        throw new AppError("User not found", 400);
    }

    if ( month < 1 || month > 12) {
        throw new AppError("Invalid month. Please provide a month between 1 and 12", 400);
    }

    const currentYear = new Date().getFullYear();
    if(year < 2000 || year > currentYear) {
        throw new AppError(`Invalid year. Please provide a year between 2000 and ${currentYear}`, 400);
    }

    const expenses = await findByUserId(userId);

    const validExpenses = expenses.filter((exp) => 
        exp.date.getMonth() === month - 1 && exp.date.getFullYear() === year
    );

    const sum = validExpenses.reduce((acc, exp) => acc + exp.amount, 0);

    return sum;
}

export async function getSumOfExpensesByUserId(userId: string) {
    const user = await getUserById(userId);
    if (!user) {
        throw new AppError("User not found", 400);
    }

    const expenses = await findByUserId(userId);

    const sum = expenses.reduce((acc, exp) => acc + exp.amount, 0);
    return sum;
}

export async function getSumOfExpensesByCategory(userId: string, category: string) {
    const user = await getUserById(userId);
    if (!user) {
        throw new AppError("User not found", 400);
    }

    const validCategories = Object.values(Category);
    if (!validCategories.includes(category as Category)) {
        throw new AppError(`Invalid category. Valid categories are: ${validCategories.join(", ")}`, 400);
    }

    const expenses = await findByCategory(userId, category as Category);

    const sum = expenses.reduce((acc, exp) => acc + exp.amount, 0);
    return sum;
}

export async function createExpense(amount: number, description: string, category: string, userId: string, dateString: string) {
    const user = await getUserById(userId);
    if (!user) {
        throw new AppError("User not found", 404);
    }

    if (amount <= 0) {
        throw new AppError("Amount must be greater than 0", 400);
    }

    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
        throw new AppError("Invalid date format", 400);
    }

    const validCategories = Object.values(Category);
    if (!validCategories.includes(category as Category)) {
        throw new AppError(`Invalid category. Valid categories are: ${validCategories.join(", ")}`, 400);
    }

    return await create({
        amount,
        description,
        category: category as Category,
        date,
        user: {
            connect: {
                id: userId
            }
        } 
    })

}    

export async function updateExpense(id: string, data: Prisma.ExpenseUpdateInput) {
    try {
        return await update(id, data);
    } catch (error: any) {
        const code = error.code ?? error.cause?.code;
        if (code === 'P2025') {
            throw new AppError(`Expense with id ${id} not found`, 404);
        }
        throw error;
    }
}

export async function deleteExpense(id: string) {
    try {
        return await deleteById(id);
    } catch (error: any) {
        const code = error.code ?? error.cause?.code;
        if (code === 'P2025') {
            throw new AppError(`Expense with id ${id} not found`, 404);
        }
        throw error;
    }
}