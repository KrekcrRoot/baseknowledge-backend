import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/random')
  test() {
    return Math.random();
  }

  @Get('/test')
  test1() {
    return ('kfksf');
  }

}
