import { Injectable } from '@nestjs/common';
import { HEALTH_STATUS_OK } from './health.constants';
import type { HealthStatus } from './interfaces/health.interface';

@Injectable()
export class HealthService {
  check(): HealthStatus {
    return {
      status: HEALTH_STATUS_OK,
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
