import { Injectable, NotFoundException } from '@nestjs/common';
import { EventStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { ListEventsQueryDto } from './dto/list-events-query.dto';

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: ListEventsQueryDto) {
    const where: Prisma.EventWhereInput = {
      status: EventStatus.PUBLISHED,
      ...(query.state ? { state: query.state } : {}),
      ...(query.city ? { city: query.city } : {}),
      ...(query.format ? { format: query.format } : {}),
      ...(query.category ? { category: query.category } : {}),
    };

    return this.prisma.event.findMany({
      where,
      orderBy: {
        startsAt: 'asc',
      },
    });
  }

  async findOne(id: string) {
    const event = await this.prisma.event.findUnique({
      where: {
        id,
      },
    });

    if (!event) {
      throw new NotFoundException('Evento não encontrado.');
    }

    return event;
  }

  async create(createEventDto: CreateEventDto) {
    return this.prisma.event.create({
      data: {
        ...createEventDto,
        startsAt: new Date(createEventDto.startsAt),
        endsAt: createEventDto.endsAt ? new Date(createEventDto.endsAt) : null,
      },
    });
  }
}
