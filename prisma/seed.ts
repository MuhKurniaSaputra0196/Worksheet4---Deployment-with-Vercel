import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.post.createMany({
    data: [
      { title: 'Catatan Pertama', content: 'Ini adalah entri yang dibuat secara lokal untuk Vercel (Read-only).', published: true },
      { title: 'Catatan Kedua', content: 'Database SQLite ini akan di-commit ke Git.', published: true },
    ],
  })
  console.log('2 data berhasil dimasukkan!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })