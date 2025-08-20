import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { SearchMoviesDto } from './app.search-dto';

@Controller('movies') // ./movies
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get() // .?q=
  search(@Query() searchQuery: SearchMoviesDto): Promise<any[]> {
    return this.appService.SearchMovies(searchQuery);
  }
}
