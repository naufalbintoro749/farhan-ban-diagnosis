import { PrismaClient } from '@prisma/client';

// Neon serverless adapter — hanya dipakai saat di Vercel/production
// Di lokal tetap pakai koneksi langsung (tidak perlu adapter)
let prismaInstance: PrismaClient;

if (process.env.NODE_ENV === 'production' || process.env.VERCEL === '1') {
  const { neon } = require('@neondatabase/serverless');
  const { PrismaNeon } = require('@prisma/adapter-neon');

  const sql = neon(process.env.DATABASE_URL!);
  const adapter = new PrismaNeon(sql);

  prismaInstance = new PrismaClient({
    adapter,
    log: ['error'],
  } as any);
} else {
  // Development lokal — koneksi langsung (MySQL XAMPP atau Postgres lokal)
  const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
  };

  prismaInstance =
    globalForPrisma.prisma ??
    new PrismaClient({
      log: ['query', 'error', 'warn'],
    });

  if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prismaInstance;
  }
}

export const prisma = prismaInstance;
