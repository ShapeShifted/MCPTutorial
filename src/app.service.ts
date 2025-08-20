import { Injectable } from '@nestjs/common';
import { DatabaseService } from './db.service';

@Injectable()
export class AppService {
  constructor(private readonly dbService: DatabaseService) {}

  async SearchMovies(searchQuery: string): Promise<any[]> {
    const db = this.dbService.dbconnection.db('sample_mflix');
    const movies = await db.collection("movies");

     const pipeline = [
      {
        $search: {
          index: 'cinema_atlas_search',
          text: {
            query: searchQuery,          // parameter
            path: 'plot',   // field to search
          },
        },
      },
      { $limit: 3 },
      {
        $project: {
          _id: 0,
          title: 1,
          plot: 1,
        },
      },
    ];


    const results = await movies.aggregate(pipeline).toArray();
    return results;

  }
}
