export const addCurrentDate = (req, res, next) => {
    req.currentDate = new Date();
    next();
};

export const logGetRequestDate = (req, res, next) => {
    if (req.method === 'GET') {
        console.log(`[GET Request] Time: ${req.currentDate}`);
    }
    next();
};