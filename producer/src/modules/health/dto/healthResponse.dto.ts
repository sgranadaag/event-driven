import { ApiProperty } from '@nestjs/swagger';
import type { HealthStatus } from '../interfaces/health.interface';
import { HEALTH_PROPERTY_SWAGGER } from '../health.swagger';

export class HealthResponseDto {
  @ApiProperty(HEALTH_PROPERTY_SWAGGER.STATUS)
  readonly status: string;

  @ApiProperty(HEALTH_PROPERTY_SWAGGER.UPTIME)
  readonly uptime: number;

  @ApiProperty(HEALTH_PROPERTY_SWAGGER.TIMESTAMP)
  readonly timestamp: string;

  private constructor(status: string, uptime: number, timestamp: string) {
    this.status = status;
    this.uptime = uptime;
    this.timestamp = timestamp;
  }

  static fromResult({
    status,
    uptime,
    timestamp,
  }: HealthStatus): HealthResponseDto {
    return new HealthResponseDto(status, uptime, timestamp);
  }
}
