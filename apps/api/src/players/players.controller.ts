import { Body, Controller, Get, Patch, Param, Post } from "@nestjs/common";
import { PlayersService } from "./players.service";

@Controller("players")
export class PlayersController {
  constructor(private readonly playersService: PlayersService) {}

  @Get()
  listPlayers() {
    return this.playersService.listPlayers();
  }

  @Post()
  createPlayer(@Body() dto: any) {
    return this.playersService.createPlayer(dto);
  }

  @Patch(":id")
  updatePlayer(@Param("id") id: string, @Body() dto: any) {
    return this.playersService.updatePlayer(id, dto);
  }
}
