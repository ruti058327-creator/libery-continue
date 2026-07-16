
const express = require('express');
const app = express();

const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');


const { addCurrentDate, logGetRequestDate } = require('./middlewares/time.middleware');
const { blockOnShabbat } = require('./middlewares/shabbat.middleware');

const apiRouter = require('./routes/index.route');

app.use(cors());

app.use(helmet());

app.use(morgan('dev'));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100, 
    message: "יותר מדי בקשות נשלחו מהמחשב שלך, אנא נסה שוב מאוחר יותר."
});
app.use(limiter);

app.use(express.json());
app.use(addCurrentDate);

app.use(blockOnShabbat([5, 6]));

app.use(logGetRequestDate);

app.use('/api', apiRouter);



const { notFoundHandler, globalErrorHandler } = require('./middlewares/error.middleware');

app.use(notFoundHandler);

app.use(globalErrorHandler);



const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running beautifully on port ${PORT}`);
});