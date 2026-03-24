import { Injectable } from "@nestjs/common";
import { PrismaService } from "../db/prisma.service";

@Injectable()
export class TransfersService {
  constructor(private readonly prisma: PrismaService) {}

  listTransfers() {
    return this.prisma.transfer.findMany({ orderBy: { createdAt: "desc" } });
  }

  createTransfer(dto: any) {
    return this.prisma.transfer.create({ data: dto });
  }

  placeBid(id: string, dto: any) {
    return this.prisma.transferBid.create({
      data: {
        transferId: id,
        biddingTeamId: dto.biddingTeamId,
        bidAmount: dto.bidAmount,
        salaryOffer: dto.salaryOffer,
        contractYears: dto.contractYears,
        status: "LEADING",
      },
    });
  }
}
