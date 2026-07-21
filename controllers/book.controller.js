import { Book } from '../models/book.model.js';

export const getBooks = async (req, res, next) => {
    try {
        const books = await Book.find();
        res.send(books);
    } catch (error) {
        error.status = 400;
        next(error);
    }
};

export const getBookById = async (req, res, next) => {
    try { 
        const id = req.params.id;
        const book = await Book.findById(id);
        if (!book) return res.status(404).send("Book not found");
        res.send(book);
    } catch (error) {
        error.status = 400; 
        next(error);
    }
};

export const addBook = async (req, res, next) => {
    try {
        const newBook = new Book({
            ...req.body,
            isBorrowed: false,
            borrowHistory: []
        });
        
        // שומרים במסד הנתונים
        await newBook.save();
        res.status(201).send(newBook);
    } catch (error) {
        error.status = 400;
        next(error);
    }
};

export const updateBook = async (req, res, next) => {
    try {
        const id = req.params.id;
        
        // findByIdAndUpdate מעדכנת ומחזירה את המסמך. 
        // new: true מבטיח שנקבל את הספר המעודכן ולא את הגרסה הישנה.
        const book = await Book.findByIdAndUpdate(id, req.body, { new: true });
        
        if (!book) return res.status(404).send("Book not found");
        res.send(book);
    } catch (error) {
        error.status = 400;
        next(error);
    }
};

export const deleteBook = async (req, res, next) => {
    try {
        const id = req.params.id;
        const book = await Book.findByIdAndDelete(id);
        
        if (!book) return res.status(404).send("Book not found");
        res.send({ message: "Book deleted successfully" });
    } catch (error) {
        error.status = 400;
        next(error);
    }
};

export const borrowBook = async (req, res, next) => {
    try {
        const id = req.params.id;
        const book = await Book.findById(id);
        
        if (!book) return res.status(404).send("Book not found");
        if (book.isBorrowed) return res.status(400).send("Book is already borrowed");
        
        book.isBorrowed = true;
        // שומרים את השינוי בחזרה למסד הנתונים
        await book.save();
        res.send(book);
    } catch (error) {
        error.status = 400;
        next(error);
    }
};

export const returnBook = async (req, res, next) => {
    try {
        const id = req.params.id;
        const book = await Book.findById(id);
        
        if (!book) return res.status(404).send("Book not found");
        if (!book.isBorrowed) return res.status(400).send("Book is not currently borrowed");
        
        book.isBorrowed = false;
        // שומרים את השינוי בחזרה למסד הנתונים
        await book.save();
        res.send(book);
    } catch (error) {
        error.status = 400;
        next(error);
    }
};