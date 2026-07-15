
const express = require('express');

const app = express();

app.use(express.json());

const { books } = require('./db');


const PORT = 5000;
app.all('/', (req, res) => {

    res.send("Hello! This is my library server.");
});
app.get('/books', (req, res) => {
    const page = parseInt(req.query.page) || 1; 
    const limit = parseInt(req.query.limit) || 3; 
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedBooks = books.slice(startIndex, endIndex);
    res.send(paginatedBooks);
});
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    

    if (!book) {

        return res.status(404).send("Book not found");
    }
    

    res.send(book);
});
app.post('/books', (req, res) => {

    const { name, category, price } = req.body;

    const newId = books.length + 1;

    const newBook = {
        id: newId,
        name: name,
        category: category,
        price: price,
        isBorrowed: false, 
        borrowHistory: []  
    };


    books.push(newBook);


    res.status(201).send(newBook);
});
app.put('/books/:id', (req, res) => {
    const { name, category, price } = req.body;
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) {
        return res.status(404).send("Book not found for update");
    }
    book.name = name || book.name;
    book.category = category || book.category;
    book.price = price || book.price;
    res.send(book);
});
app.post('/books/:id/borrow', (req, res) => {
    const { userId } = req.body; 
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);
    if (!book) {
        return res.status(404).send("Book not found");
    }
    if (book.isBorrowed) {
        return res.status(400).send("Book is already borrowed");
    }

    book.isBorrowed = true;
    book.borrowHistory.push({
        userId: userId,
        borrowDate: new Date().toISOString() 
    });

    res.send(book);
});
app.post('/books/:id/return', (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).send("Book not found");
    }

    if (!book.isBorrowed) {
        return res.status(400).send("Book is not currently borrowed");
    }


    book.isBorrowed = false;
    

    res.send(book);
});
app.listen(PORT, () => {
    console.log(`Server is up and listening on port ${PORT}`);
});
