import { Injectable } from "@nestjs/common";
import { PrismaService } from "../db/prisma.service";

@Injectable()
export class TournamentsService {
  constructor(private readonly prisma: PrismaService) {}

  listTournaments() {
    return this.prisma.tournament.findMany({ orderBy: { startDate: "asc" } });
  }
}
