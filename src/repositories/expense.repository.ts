import prisma from '../lib/prisma.js';
import type { Expense, Prisma, Category} from '../generated/prisma/index.js';

export function findAll(): Promise<Expense[]> {
    return prisma.expense.findMany();
}

export function findById(id: string): Promise<Expense | null> {
    return prisma.expense.findUnique({
        where: {
            id: id
        }
    })
}

export function findByUserId(userId: string): Promise<Expense[]> {
    return prisma.expense.findMany({
        where: {
            userId: userId
        }
    })
}

export function findByCategory(userId: string, category: Category): Promise<Expense[]> {
    return prisma.expense.findMany({
        where: {
            userId: userId,
            category: category
        }
    })
}

export function create(data: Prisma.ExpenseCreateInput): Promise<Expense> {
    return prisma.expense.create({
        data: data
    })
}

export function update(id: string, data: Prisma.ExpenseUpdateInput): Promise<Expense> {
    return prisma.expense.update({
        where: {
            id: id
        },
        data: data
    })
}

export function deleteById(id: string): Promise<Expense> {
    return prisma.expense.delete({
        where: {
            id: id
        }
    })
}

