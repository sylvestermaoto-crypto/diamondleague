import { Module } from "@nestjs/common";
import { StandingsController } from "./standings.controller";
import { StandingsService } from "./standings.service";
import { PrismaService } from "../db/prisma.service";

@Module({
  controllers: [StandingsController],
  providers: [StandingsService, PrismaService],
})
export class StandingsModule {}
