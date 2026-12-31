import 'dotenv/config';
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { HealthController } from './health.controller';
import { PrismaService } from './database/prisma.service';
import { ProductsController } from './products/products.controller';
import { ProductsService } from './products/products.service';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { AdminGuard } from './auth/admin.guard';

const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32 || secret.startsWith('CAMBIAR_')) {
  throw new Error('JWT_SECRET inválido. Ejecuta pnpm setup para crear apps/api/.env.');
}
@Module({
  imports: [JwtModule.register({ secret, signOptions: { expiresIn: '8h', issuer: 'starter-api', audience: 'starter-admin' } })],
  controllers: [HealthController, ProductsController, AuthController],
  providers: [PrismaService, ProductsService, AuthService, AdminGuard],
})
export class AppModule {}
