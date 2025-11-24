import { PrismaClient } from '@prisma/client'; 

const globalForPrisma = global as unknown as { prisma: PrismaClient | undefined };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

async function getPosts() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
  });
  return posts;
}

type PostItem = Awaited<ReturnType<typeof getPosts>>[number];

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Daftar Catatan (Read-Only)</h1>
      <p>Data ini dimuat dari file SQLite (dev.db) yang di-commit ke Git.</p>
      
      {posts.length === 0 ? (
        <p>Belum ada catatan.</p>
      ) : (
        posts.map((post: PostItem) => ( // ⬅️ GUNAKAN TIPE DATA OTOMATIS DI SINI
          <div key={post.id} style={{ border: '1px solid #ccc', padding: '15px', margin: '15px 0' }}>
            <h2>{post.title}</h2>
            <p>{post.content}</p>
            <small>Dibuat pada: {new Date(post.createdAt).toLocaleDateString()}</small>
          </div>
        ))
      )}
      
      <p style={{ marginTop: '30px', fontWeight: 'bold' }}>
        *Catatan: Operasi CREATE/DELETE/UPDATE tidak akan berfungsi di Vercel.
      </p>
    </div>
  );
}