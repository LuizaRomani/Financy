import { prismaClient } from '../../prisma/prisma'
import type {
  CreateCategoryInput,
  UpdateCategoryInput,
} from '../dtos/input/category.input'

export class CategoryService {
  async createCategory(data: CreateCategoryInput, userId: string) {
    return prismaClient.category.create({
      data: {
        name: data.name,
        description: data.description ?? undefined,
        icon: data.icon ?? 'utensils',
        color: data.color ?? 'bg-brand-base text-brand-base',
        userId,
      },
    })
  }

  async listCategoriesByUser(userId: string) {
    return prismaClient.category.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })
  }

  async getCategory(id: string, userId: string) {
    const category = await prismaClient.category.findFirst({
      where: {
        id,
        userId,
      },
    })

    if (!category) throw new Error('Categoria não encontrada')

    return category
  }

  async updateCategory(
    id: string,
    userId: string,
    data: UpdateCategoryInput
  ) {
    await this.getCategory(id, userId)

    return prismaClient.category.update({
      where: { id },
      data: {
        name: data.name ?? undefined,
        description: data.description ?? undefined,
        icon: data.icon ?? undefined,
        color: data.color ?? undefined,
      },
    })
  }

  async deleteCategory(id: string, userId: string) {
    await this.getCategory(id, userId)

    await prismaClient.category.delete({
      where: {
        id,
      },
    })

    return true
  }
}

