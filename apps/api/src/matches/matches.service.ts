import { Injectable } from "@nestjs/common";
import { PrismaService } from "../db/prisma.service";

@Injectable()
export class MatchesService {
  constructor(private readonly prisma: PrismaService) {}

  async simulateMatch(homeTeamId: string, awayTeamId: string) {
    const [homeTeam, awayTeam] = await Promise.all([
      this.prisma.team.findUnique({ where: { id: homeTeamId } }),
      this.prisma.team.findUnique({ where: { id: awayTeamId } }),
    ]);
    const [homePlayers, awayPlayers] = await Promise.all([
      this.prisma.player.findMany({ where: { teamId: homeTeamId } }),
      this.prisma.player.findMany({ where: { teamId: awayTeamId } }),
    ]);

    const avg = (players: any[]) => {
      if (!players.length) return 60;
      return players.reduce((s, p) => s + Number(p.rating) + Number(p.form), 0) / players.length;
    };

    const homeScore = Math.max(0, Math.round(avg(homePlayers) / 12 + Math.random() * 5 + 1));
    const awayScore = Math.max(0, Math.round(avg(awayPlayers) / 12 + Math.random() * 5));
    const winnerTeamId = homeScore > awayScore ? homeTeamId : awayScore > homeScore ? awayTeamId : null;

    const match = await this.prisma.match.create({
      data: {
        phase: "REGULAR_SEASON",
        homeTeamId,
        awayTeamId,
        homeScore,
        awayScore,
        winnerTeamId,
      },
    });

    return {
      ...match,
      homeTeam: homeTeam?.name,
      awayTeam: awayTeam?.name,
      winner: winnerTeamId === homeTeamId ? homeTeam?.name : winnerTeamId === awayTeamId ? awayTeam?.name : "Draw",
    };
  }
}
