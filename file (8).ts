import { Injectable } from '@nestjs/common';

@Injectable()
export class SyncService {
  async handleInventoryUpdate(payload) {
    console.log('Received update:', payload);
    return { success: true, received: true };
  }
}
