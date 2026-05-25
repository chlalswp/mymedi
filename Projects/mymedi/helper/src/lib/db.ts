// src/lib/db.ts
import { PrismaClient } from '@prisma/client';

// Next.js 개발 모드에서 Hot Reload 시 Prisma 클라이언트가
// 중복 생성되는 문제 방지 (전역 싱글톤 패턴)
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}