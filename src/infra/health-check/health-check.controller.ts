import { Controller, Get, HttpCode } from '@nestjs/common';

@Controller('health')
export class HealthCheckController {
  constructor() {}

  @Get()
  @HttpCode(200)
  check() {
    return 'Ok!';
  }
}
