import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import { connectToDB } from './config/db.js';

import bookRouter from './routes/book.route.js';
import userRouter from './routes/user.route.js';


import { notFoundHandler, globalErrorHandler } from './middlewares/error.middleware.js';
const app = express();

app.use(helmet()); 
app.use(cors());
app.use(morgan('dev'));
app.use(express.json()); 


const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100 
});
app.use(limiter);

app.use('/api/books', bookRouter);
app.use('/api/users', userRouter);


app.use(notFoundHandler);

app.use(globalErrorHandler);

await connectToDB();

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});