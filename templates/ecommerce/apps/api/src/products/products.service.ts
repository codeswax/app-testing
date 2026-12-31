import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateProductDto, UpdateProductDto } from './product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}
  list(q = '', page = 1, limit = 24) {
    const safePage = Number.isFinite(page) ? Math.max(1, Math.min(10000, Math.floor(page))) : 1;
    const safeLimit = Number.isFinite(limit) ? Math.max(1, Math.min(50, Math.floor(limit))) : 24;
    return this.prisma.product.findMany({
      where: q ? { OR: [{ name: { contains: q.slice(0, 100), mode: 'insensitive' } }, { category: { contains: q.slice(0, 100), mode: 'insensitive' } }] } : undefined,
      orderBy: { createdAt: 'desc' }, skip: (safePage - 1) * safeLimit, take: safeLimit,
    });
  }
  async one(slug: string) {
    const product = await this.prisma.product.findUnique({ where: { slug } });
    if (!product) throw new NotFoundException('Producto no encontrado');
    return product;
  }
  async create(data: CreateProductDto) {
    try { return await this.prisma.product.create({ data }); }
    catch (error) { this.translateError(error); throw error; }
  }
  async update(id: string, data: UpdateProductDto) {
    try { return await this.prisma.product.update({ where: { id }, data }); }
    catch (error) { this.translateError(error); throw error; }
  }
  async remove(id: string) {
    try { await this.prisma.product.delete({ where: { id } }); return { deleted: true }; }
    catch (error) { this.translateError(error); throw error; }
  }
  private translateError(error: unknown) {
    if (error && typeof error === 'object' && 'code' in error) {
      if (error.code === 'P2002') throw new ConflictException('Ya existe un producto con ese slug');
      if (error.code === 'P2025') throw new NotFoundException('Producto no encontrado');
    }
  }
}
