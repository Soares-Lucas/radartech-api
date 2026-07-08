import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { EventFormat, EventStatus } from '@prisma/client';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateEventDto {
  @ApiProperty({ example: 'RadarTech Meetup Rio' })
  @IsString()
  @MinLength(3)
  @MaxLength(120)
  title: string;

  @ApiProperty({ example: 'radartech-meetup-rio' })
  @IsString()
  @MinLength(3)
  @MaxLength(140)
  slug: string;

  @ApiProperty({ example: 'Encontro da comunidade tech para networking e palestras.' })
  @IsString()
  @MinLength(10)
  description: string;

  @ApiProperty({ enum: EventFormat, example: EventFormat.PRESENCIAL })
  @IsEnum(EventFormat)
  format: EventFormat;

  @ApiPropertyOptional({ enum: EventStatus, example: EventStatus.PUBLISHED })
  @IsOptional()
  @IsEnum(EventStatus)
  status?: EventStatus;

  @ApiPropertyOptional({ example: 'Rio de Janeiro' })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiPropertyOptional({ example: 'RJ' })
  @IsOptional()
  @IsString()
  state?: string;

  @ApiPropertyOptional({ example: 'Av. Rio Branco, 1 - Centro' })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiPropertyOptional({ example: 'https://example.com/inscricao' })
  @IsOptional()
  @IsUrl()
  externalUrl?: string;

  @ApiProperty({ example: '2026-09-10T19:00:00.000Z' })
  @IsDateString()
  startsAt: string;

  @ApiPropertyOptional({ example: '2026-09-10T21:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  endsAt?: string;

  @ApiPropertyOptional({ example: 'Backend' })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional({ example: 'Comunidade RadarTech' })
  @IsOptional()
  @IsString()
  organizerName?: string;
}
