import { Injectable } from "@nestjs/common";
import { PrismaService } from "../db/prisma.service";

@Injectable()
export class AdsService {
  constructor(private readonly prisma: PrismaService) {}

  listAds() {
    return this.prisma.adPlacement.findMany({
      where: { active: true },
      orderBy: { createdAt: "desc" },
    });
  }
}
