import { Body, Controller, Post } from "@nestjs/common";
import { MatchesService } from "./matches.service";

@Controller("matches")
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Post("simulate")
  simulateMatch(@Body() dto: { homeTeamId: string; awayTeamId: string }) {
    return this.matchesService.simulateMatch(dto.homeTeamId, dto.awayTeamId);
  }
}
