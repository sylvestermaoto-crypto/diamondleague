import { Module } from "@nestjs/common";
import { ClubsController } from "./clubs.controller";
import { ClubsService } from "./clubs.service";
import { PrismaService } from "../db/prisma.service";

@Module({
  controllers: [ClubsController],
  providers: [ClubsService, PrismaService],
})
export class ClubsModule {}
