import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'], // Debugging ke liye queries console mein show hongi
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma