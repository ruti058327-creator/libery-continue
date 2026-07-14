// 1. ייבוא של ספריית אקספרס (התשתית שעוזרת לנו לבנות את השרת)
const express = require('express');

// 2. יצירת השרת עצמו על ידי הפעלת הפונקציה של אקספרס
const app = express();
// המתורגמן: תופס את המידע שמגיע מהלקוח והופך אותו לאובייקט שאפשר לעבוד איתו
app.use(express.json());
// 3. ייבוא של מערך הספרים שלנו מתוך קובץ הנתונים
const { books } = require('./db');

// מגדירות את מספר הדירה (הפורט) שלנו
const PORT = 5000;
app.all('/', (req, res) => {
    // אנחנו משתמשות באובייקט התשובה (res) כדי לשלוח (send) טקסט חזרה
    res.send("Hello! This is my library server.");
});
app.get('/books', (req, res) => {
    // שולחות חזרה אל הלקוח את כל מערך הספרים
    res.send(books);
});
app.get('/books/:id', (req, res) => {
    // 1. שולפים את ה-id מהכתובת, ממירים אותו ממלל למספר מתמטי, ומחפשים את הספר במערך
    const book = books.find(b => b.id === parseInt(req.params.id));
    
    // 2. בדיקת שגיאה: אם הסריקה הסתיימה ולא נמצא ספר כזה במערך
    if (!book) {
        // עוצרים מיד את הפעולה ומחזירים ללקוח קוד שגיאה 404 והודעה
        return res.status(404).send("Book not found");
    }
    
    // 3. אם הספר נמצא בהצלחה, שולחים את האובייקט שלו חזרה אל הלקוח (הדפדפן)
    res.send(book);
});
app.post('/books', (req, res) => {
    // 1. חילוץ הנתונים מתוך "גוף" הבקשה שהלקוח שלח
    const { name, category, price } = req.body;

    // 2. יצירת קוד מזהה חדש (לפי כמות הספרים הקיימת כרגע במערך ועוד 1)
    const newId = books.length + 1;

    // 3. הרכבת האובייקט החדש בדיוק במבנה שהגדרנו בבסיס הנתונים שלנו
    const newBook = {
        id: newId,
        name: name,
        category: category,
        price: price,
        isBorrowed: false, // ספר חדש מתחיל כלא מושאל
        borrowHistory: []  // היסטוריית ההשאלות שלו ריקה
    };

    // 4. הוספת הספר למערך שלנו בזיכרון
    books.push(newBook);

    // 5. החזרת תשובה ללקוח שהספר נוצר בהצלחה (סטטוס 201) יחד עם פרטי הספר
    res.status(201).send(newBook);
});
// אומרות לשרת להתחיל להאזין לדלת הזו
app.listen(PORT, () => {
    // הפונקציה הזו רצה רק פעם אחת ברגע שהשרת נדלק בהצלחה
    console.log(`Server is up and listening on port ${PORT}`);
});
