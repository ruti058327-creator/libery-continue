import books from '../db.js';

export const getBooks = (req, res) => {
    res.send(books);
};

export const getBookById = (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) return res.status(404).send("Book not found");
    res.send(book);
};

export const addBook = (req, res) => {
    const newBook = {
        id: books.length + 1,
        ...req.body,
        isBorrowed: false,
        borrowHistory: []
    };
    books.push(newBook);
    res.status(201).send(newBook);
};

export const updateBook = (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) return res.status(404).send("Book not found");
    
    Object.assign(book, req.body);
    res.send(book);
};

export const deleteBook = (req, res) => {
    const id = parseInt(req.params.id);
    const index = books.findIndex(b => b.id === id);
    if (index === -1) return res.status(404).send("Book not found");
    
    books.splice(index, 1);
    res.send({ message: "Book deleted successfully" });
};

export const borrowBook = (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) return res.status(404).send("Book not found");
    if (book.isBorrowed) return res.status(400).send("Book is already borrowed");
    
    book.isBorrowed = true;
    res.send(book);
};

export const returnBook = (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) return res.status(404).send("Book not found");
    if (!book.isBorrowed) return res.status(400).send("Book is not currently borrowed");
    
    book.isBorrowed = false;
    res.send(book);
};