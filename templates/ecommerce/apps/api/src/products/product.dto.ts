import { IsInt, IsOptional, IsString, IsUrl, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';
export class CreateProductDto {
  @IsString() @MinLength(3) @MaxLength(120) name!: string;
  @IsString() @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/) slug!: string;
  @IsString() @MinLength(10) @MaxLength(2000) description!: string;
  @IsString() @MinLength(2) @MaxLength(60) category!: string;
  @IsInt() @Min(0) @Max(200000000) priceCents!: number;
  @IsInt() @Min(0) @Max(1000000) stock!: number;
  @IsOptional() @IsUrl({ protocols: ['https'], require_protocol: true }) imageUrl?: string | null;
}
export class UpdateProductDto {
  @IsOptional() @IsString() @MinLength(3) @MaxLength(120) name?: string;
  @IsOptional() @IsString() @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/) slug?: string;
  @IsOptional() @IsString() @MinLength(10) @MaxLength(2000) description?: string;
  @IsOptional() @IsString() @MinLength(2) @MaxLength(60) category?: string;
  @IsOptional() @IsInt() @Min(0) @Max(200000000) priceCents?: number;
  @IsOptional() @IsInt() @Min(0) @Max(1000000) stock?: number;
  @IsOptional() @IsUrl({ protocols: ['https'], require_protocol: true }) imageUrl?: string | null;
}
