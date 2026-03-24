import { Body, Controller, Get, Post } from "@nestjs/common";
import { ChallengesService } from "./challenges.service";

@Controller("challenges")
export class ChallengesController {
  constructor(private readonly challengesService: ChallengesService) {}

  @Get()
  listChallenges() {
    return this.challengesService.listChallenges();
  }

  @Post()
  createChallenge(@Body() dto: any) {
    return this.challengesService.createChallenge(dto);
  }
}
