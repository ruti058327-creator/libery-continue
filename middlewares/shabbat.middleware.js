export const blockOnShabbat = (restrictedDays) => {
    return (req, res, next) => {
        const date = req.currentDate; 
        const day = date.getDay(); 
        const hour = date.getHours(); 
        
        if (restrictedDays.includes(day)) {
            if (day === 5 && hour >= 12) {
                return res.status(503).send("האתר סגור לרגל שבת החל מיום שישי בשעה 12:00.");
            }
            if (day === 6 && hour < 22) {
                return res.status(503).send("האתר יהיה פתוח במוצאי שבת החל מהשעה 22:00.");
            }
        }

        next();
    };
};