import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { Role } from '../src/models/user.model'

const prisma = new PrismaClient()

let adminUser: any = null

const hashPassword = async (plainPassword: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(plainPassword, salt)
}

async function main() {
  console.log('🌱 Iniciando seed...')

  // Verificar se o usuário admin já existe
  const existingAdmin = await prisma.user.findUnique({
    where: {
      email: 'admin@mindshare.com',
    },
  })

  if (existingAdmin) {
    console.log('✅ Usuário admin já existe, atualizando para admin...')
    const updated = await prisma.user.update({
      where: { email: 'admin@mindshare.com' },
      data: { role: Role.admin },
    })
    console.log('✅ Usuário admin atualizado com sucesso!')
    adminUser = updated
  } else {
    // Criar usuário admin
    const hashedPassword = await hashPassword('admin123')

    const admin = await prisma.user.create({
      data: {
        name: 'Administrador',
        email: 'admin@mindshare.com',
        password: hashedPassword,
        role: Role.admin,
      },
    })

    console.log('✅ Usuário admin criado com sucesso!')
    console.log('📧 Email: admin@mindshare.com')
    console.log('🔑 Senha: admin123')
    console.log('👤 ID:', admin.id)
    adminUser = admin
  }

  // --- Categories ---
  const categoriesData = [
    { name: 'Salário', description: 'Receita mensal', icon: 'dollar-sign', color: 'bg-emerald-100 text-emerald-700' },
    { name: 'Alimentação', description: 'Compras e restaurantes', icon: 'utensils', color: 'bg-orange-100 text-orange-700' },
    { name: 'Transporte', description: 'Combustível e transporte', icon: 'car', color: 'bg-sky-100 text-sky-700' },
    { name: 'Lazer', description: 'Cinema e entretenimento', icon: 'coffee', color: 'bg-violet-100 text-violet-700' },
    { name: 'Contas', description: 'Contas e assinaturas', icon: 'file-invoice', color: 'bg-gray-100 text-gray-700' },
  ]

  const createdCategories: Record<string, any> = {}

  for (const c of categoriesData) {
    let found = await prisma.category.findFirst({ where: { name: c.name, userId: adminUser.id } })
    if (!found) {
      found = await prisma.category.create({
        data: {
          name: c.name,
          description: c.description,
          icon: c.icon,
          color: c.color,
          userId: adminUser.id,
        },
      })
      console.log(`✅ Categoria criada: ${c.name}`)
    } else {
      console.log(`ℹ️ Categoria já existe: ${c.name}`)
    }
    createdCategories[c.name] = found
  }

  // --- Transactions ---
  const transactionsData = [
    { amount: 5000, type: 'INCOME', description: 'Salário de fevereiro', date: new Date('2026-02-05'), categoryName: 'Salário' },
    { amount: 120.5, type: 'EXPENSE', description: 'Supermercado', date: new Date('2026-02-10'), categoryName: 'Alimentação' },
    { amount: 48.75, type: 'EXPENSE', description: 'Uber', date: new Date('2026-02-12'), categoryName: 'Transporte' },
    { amount: 70, type: 'EXPENSE', description: 'Cinema e pipoca', date: new Date('2026-02-14'), categoryName: 'Lazer' },
    { amount: 149.9, type: 'EXPENSE', description: 'Assinatura internet', date: new Date('2026-02-02'), categoryName: 'Contas' },
  ]

  for (const t of transactionsData) {
    const category = createdCategories[t.categoryName]
    if (!category) continue

    const exists = await prisma.transaction.findFirst({
      where: {
        userId: adminUser.id,
        description: t.description,
        amount: t.amount,
        date: t.date,
      },
    })

    if (exists) {
      console.log(`ℹ️ Transação já existe: ${t.description}`)
      continue
    }

    await prisma.transaction.create({
      data: {
        amount: t.amount,
        type: t.type,
        description: t.description,
        date: t.date,
        userId: adminUser.id,
        categoryId: category.id,
      },
    })
    console.log(`✅ Transação criada: ${t.description} (${t.type})`)
  }

  console.log('✨ Seed concluído!')
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })


