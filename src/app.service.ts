import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { DatabaseService } from './db.service';
import { SearchMoviesDto } from './app.search-dto';

@Injectable()
export class AppService {
  constructor(private readonly dbService: DatabaseService) {}

  async SearchMovies(searchQuery: SearchMoviesDto): Promise<any[]> {
    const { query, limit, page } = searchQuery;
    const skip = (page - 1) * limit;

    const db = this.dbService.dbconnection.db('sample_mflix');
    const movies = await db.collection("movies");

     const pipeline = [
      {
        $search: {
          index: 'cinema_atlas_search',
          // Use 'compound' to search multiple fields with different weights
          compound: {
              should: [
                {
                  text: {
                    query: query,
                    path: 'title',
                    score: { boost: { value: 3 } } // Matches in title are 3x more important
                  }
                },
                {
                  text: {
                    query: query,
                    path: ['plot', 'fullplot'] // Search both plot fields
                  }
                }
              ]
            }
          },
        },
      {
        $project: {
          _id: 0,
          title: 1,
          plot: 1,
        },
      },
      { $sort: { score: -1 } }, // Sort by relevance score
      { $skip: skip },
      { $limit: limit },
    ];


    const results = await movies.aggregate(pipeline).toArray()
    .catch((error) => {
        console.log(`Failed to execute due to: ${error.message}`);

        throw new InternalServerErrorException('An error occurred while searching for movies.');
      });
    return results;

  }
}
