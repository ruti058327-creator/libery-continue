const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');


const bookRouter = require('./routes/book.route');
const userRouter = require('./routes/user.route');


const { notFoundHandler, globalErrorHandler } = require('./middlewares/error.middleware');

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

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});