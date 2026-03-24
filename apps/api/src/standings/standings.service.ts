import { Injectable } from "@nestjs/common";
import { PrismaService } from "../db/prisma.service";

@Injectable()
export class StandingsService {
  constructor(private readonly prisma: PrismaService) {}

  listStandings() {
    return this.prisma.competitionStanding.findMany({
      orderBy: [{ division: "asc" }, { zone: "asc" }, { points: "desc" }],
    });
  }
}
