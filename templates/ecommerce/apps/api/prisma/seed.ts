import 'dotenv/config';
import { PrismaClient, Role } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { hash } from 'bcryptjs';

const url = process.env.DATABASE_URL;
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
if (!url || !email || !password || password.startsWith('CAMBIAR_') || password.length < 16) {
  throw new Error('Configura primero apps/api/.env mediante pnpm setup.');
}
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
const demoProducts = [
  { name: 'Mochila Urbana', slug: 'mochila-urbana', description: 'Mochila resistente y ligera para desplazamientos diarios, con compartimento acolchado.', category: 'Accesorios', priceCents: 4590, stock: 24 },
  { name: 'Auriculares Studio', slug: 'auriculares-studio', description: 'Auriculares de demostración con diseño cómodo para jornadas de trabajo.', category: 'Tecnología', priceCents: 8990, stock: 18 },
  { name: 'Botella Térmica', slug: 'botella-termica', description: 'Botella de acero inoxidable que acompaña tus actividades dentro y fuera de casa.', category: 'Hogar', priceCents: 2290, stock: 50 },
  { name: 'Cuaderno Minimal', slug: 'cuaderno-minimal', description: 'Cuaderno de páginas punteadas para planificación y notas con cubierta flexible.', category: 'Papelería', priceCents: 1590, stock: 42 },
  { name: 'Lámpara Portátil', slug: 'lampara-portatil', description: 'Lámpara LED compacta con tres niveles de luz para escritorios y lectura.', category: 'Hogar', priceCents: 3990, stock: 13 },
  { name: 'Bolso Compacto', slug: 'bolso-compacto', description: 'Bolso versátil con varios compartimentos para objetos esenciales de uso diario.', category: 'Accesorios', priceCents: 3490, stock: 31 },
];
try {
  await prisma.user.upsert({
    where: { email: email.toLowerCase() },
    update: { passwordHash: await hash(password, 12), role: Role.ADMIN },
    create: { email: email.toLowerCase(), passwordHash: await hash(password, 12), role: Role.ADMIN },
  });
  for (const product of demoProducts) {
    await prisma.product.upsert({ where: { slug: product.slug }, update: {}, create: product });
  }
  console.log(`Datos de ejemplo cargados; administrador: ${email}.`);
} finally { await prisma.$disconnect(); }
