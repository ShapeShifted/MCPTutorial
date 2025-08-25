import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './db.module';
import { MCPModule } from './mcp.module';

@Module({
  imports: [DatabaseModule, MCPModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
