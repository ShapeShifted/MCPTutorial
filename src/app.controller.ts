import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('movies') // ./movies
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get() // .?q=
  search(@Query('q') searchQuery: string): Promise<any[]> {
    return this.appService.SearchMovies(searchQuery);
  }
}
