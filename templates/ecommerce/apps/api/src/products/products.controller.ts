import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto } from './product.dto';
@Controller('products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}
  @Get() list(@Query('q') q?: string, @Query('page') page?: string, @Query('limit') limit?: string) {
    const safePage = page && /^\d+$/.test(page) ? Number(page) : 1;
    const safeLimit = limit && /^\d+$/.test(limit) ? Number(limit) : 24;
    return this.service.list(typeof q === 'string' ? q : '', safePage, safeLimit);
  }
  @Get(':slug') one(@Param('slug') slug: string) { return this.service.one(slug); }
  @Post() @UseGuards(AdminGuard) create(@Body() dto: CreateProductDto) { return this.service.create(dto); }
  @Patch(':id') @UseGuards(AdminGuard) update(@Param('id') id: string, @Body() dto: UpdateProductDto) { return this.service.update(id, dto); }
  @Delete(':id') @UseGuards(AdminGuard) remove(@Param('id') id: string) { return this.service.remove(id); }
}
