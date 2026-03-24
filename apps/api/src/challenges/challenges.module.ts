import { Module } from "@nestjs/common";
import { ChallengesController } from "./challenges.controller";
import { ChallengesGateway } from "./challenges.gateway";
import { ChallengesService } from "./challenges.service";
import { PrismaService } from "../db/prisma.service";

@Module({
  controllers: [ChallengesController],
  providers: [ChallengesService, ChallengesGateway, PrismaService],
})
export class ChallengesModule {}
