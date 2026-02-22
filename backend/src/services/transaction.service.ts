import { prismaClient } from '../../prisma/prisma'
import type {
  CreateTransactionInput,
  UpdateTransactionInput,
} from '../dtos/input/transaction.input'

export class TransactionService {
  async createTransaction(data: CreateTransactionInput, userId: string) {
    return prismaClient.transaction.create({
      data: {
        amount: data.amount,
        type: data.type,
        description: data.description ?? '',
        date: data.date ?? undefined,
        userId,
        categoryId: data.categoryId,
      },
    })
  }

  async listTransactionsByUser(userId: string) {
    return prismaClient.transaction.findMany({
      where: {
        userId,
      },
      orderBy: {
        date: 'desc',
      },
    })
  }

  async getTransaction(id: string, userId: string) {
    const transaction = await prismaClient.transaction.findFirst({
      where: {
        id,
        userId,
      },
    })

    if (!transaction) throw new Error('Transação não encontrada')

    return transaction
  }

  async updateTransaction(
    id: string,
    userId: string,
    data: UpdateTransactionInput
  ) {
    await this.getTransaction(id, userId)

    return prismaClient.transaction.update({
      where: { id },
      data: {
        amount: data.amount ?? undefined,
        type: data.type ?? undefined,
        description: data.description ?? undefined,
        date: data.date ?? undefined,
        categoryId: data.categoryId ?? undefined,
      },
    })
  }

  async deleteTransaction(id: string, userId: string) {
    await this.getTransaction(id, userId)

    await prismaClient.transaction.delete({
      where: {
        id,
      },
    })

    return true
  }
}

