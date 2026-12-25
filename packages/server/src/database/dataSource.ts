import 'reflect-metadata';
import dotenv from 'dotenv';
import path from 'path';
import { DataSource } from 'typeorm';
import User from '../models/User';
import Token from '../models/Token';

dotenv.config();
export const dataSource = new DataSource({
    type: 'better-sqlite3',
    database: process.env.TYPEORM_DATABASE || './src/database/database.sqlite',
    entities: [User, Token],
    migrations: [path.join(__dirname, 'migrations', '*.{ts,js}')],
});
