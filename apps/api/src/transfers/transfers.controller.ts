import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { TransfersService } from "./transfers.service";

@Controller("transfers")
export class TransfersController {
  constructor(private readonly transfersService: TransfersService) {}

  @Get()
  listTransfers() {
    return this.transfersService.listTransfers();
  }

  @Post()
  createTransfer(@Body() dto: any) {
    return this.transfersService.createTransfer(dto);
  }

  @Post(":id/bids")
  placeBid(@Param("id") id: string, @Body() dto: any) {
    return this.transfersService.placeBid(id, dto);
  }
}
