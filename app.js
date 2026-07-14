
const express = require('express');

const app = express();

app.use(express.json());

const { books } = require('./db');


const PORT = 5000;
app.all('/', (req, res) => {

    res.send("Hello! This is my library server.");
});
app.get('/books', (req, res) => {

    res.send(books);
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
app.listen(PORT, () => {
    console.log(`Server is up and listening on port ${PORT}`);
});
