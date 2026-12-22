import { Controller, Get, Header } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SwaggerDocs } from '@decorators/swaggerDocs.decorator';
import { HealthService } from './health.service';
import { HEALTH_SWAGGER } from './health.swagger';
import { HealthResponseDto } from './dto/healthResponse.dto';

@ApiTags(HEALTH_SWAGGER.API_TAG)
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @SwaggerDocs(HEALTH_SWAGGER.CHECK, HealthResponseDto)
  @Get()
  @Header('Cache-Control', 'no-store')
  check(): HealthResponseDto {
    return HealthResponseDto.fromResult(this.healthService.check());
  }
}
