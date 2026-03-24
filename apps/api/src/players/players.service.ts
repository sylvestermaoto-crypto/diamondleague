import { Injectable } from "@nestjs/common";
import { PrismaService } from "../db/prisma.service";

@Injectable()
export class PlayersService {
  constructor(private readonly prisma: PrismaService) {}

  listPlayers() {
    return this.prisma.player.findMany({
      include: { team: true },
      orderBy: [{ team: { name: "asc" } }, { lastName: "asc" }],
    });
  }

  createPlayer(dto: any) {
    return this.prisma.player.create({ data: dto });
  }

  updatePlayer(id: string, dto: any) {
    return this.prisma.player.update({ where: { id }, data: dto });
  }
}
