import { ApiPropertyOptional } from '@nestjs/swagger';
import { EventFormat } from '@prisma/client';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class ListEventsQueryDto {
  @ApiPropertyOptional({ example: 'RJ' })
  @IsOptional()
  @IsString()
  state?: string;

  @ApiPropertyOptional({ example: 'Rio de Janeiro' })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiPropertyOptional({ enum: EventFormat, example: EventFormat.PRESENCIAL })
  @IsOptional()
  @IsEnum(EventFormat)
  format?: EventFormat;

  @ApiPropertyOptional({ example: 'Backend' })
  @IsOptional()
  @IsString()
  category?: string;
}
