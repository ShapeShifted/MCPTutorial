import { Db, MongoClient } from "mongodb";
import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import * as dotenv from 'dotenv';
dotenv.config();

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
    public dbconnection: MongoClient;
    private mongo_key = process.env.MONGODB_KEY;
    public db: Db;

    async onModuleInit() {
        if (!this.mongo_key) {
            console.log('MONGODB_KEY is:', process.env.MONGODB_KEY);
            throw new Error("MONGODB_KEY environment variable is not defined");
        }
        const client = new MongoClient(this.mongo_key);
        this.dbconnection = await client.connect();

        // Pick your default database here
        this.db = this.dbconnection.db('sample_db');

        console.log("MongoDB Database connected successfully");
        return this.dbconnection;
    }

    onModuleDestroy() {
        this.closeDatabaseConnection();
    }

    private closeDatabaseConnection() {
        if (this.dbconnection) {
            this.dbconnection.close();
            console.log("Database connection closed");
        }
    }
}


