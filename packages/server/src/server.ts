import express from 'express';
import routes from './routes';
import cors from 'cors';
import  dotenv from 'dotenv';
import { ready } from './database/connection';
dotenv.config()

const { PORT = '3333', HOST = 'localhost' } = process.env;

const app = express();

// Add URL of resquest and response in cors

app.use(cors({
    exposedHeaders:['*']
}));
app.use(express.json());

app.use('/api/v1', routes);

ready.then(() => app.listen(PORT, () => {
    console.log(`${HOST}:${PORT}`);
})).catch(error => {
    console.error('Database initialization failed:', error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
});