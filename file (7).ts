import { Controller, Post, Body } from '@nestjs/common';
import { SyncService } from './sync.service';

@Controller('sync')
export class SyncController {
  constructor(private readonly syncService: SyncService) {}

  @Post('/updateInventory')
  updateInventory(@Body() payload: any) {
    return this.syncService.handleInventoryUpdate(payload);
  }
}
