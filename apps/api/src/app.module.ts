import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaService } from "./db/prisma.service";
import { AuthModule } from "./auth/auth.module";
import { ClubsModule } from "./clubs/clubs.module";
import { PlayersModule } from "./players/players.module";
import { MatchesModule } from "./matches/matches.module";
import { StandingsModule } from "./standings/standings.module";
import { TransfersModule } from "./transfers/transfers.module";
import { TournamentsModule } from "./tournaments/tournaments.module";
import { AdsModule } from "./ads/ads.module";


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    ClubsModule,
    PlayersModule,
    MatchesModule,
    StandingsModule,
    TransfersModule,
    TournamentsModule,
    AdsModule,
  ],
  providers: [PrismaService],
})
export class AppModule {}
