import { Injectable } from "@nestjs/common";
import { PrismaService } from "../db/prisma.service";

@Injectable()
export class ClubsService {
  constructor(private readonly prisma: PrismaService) {}

  listClubs() {
    return this.prisma.club.findMany({
      include: { teams: true },
      orderBy: [{ zone: "asc" }, { name: "asc" }],
    });
  }
}
