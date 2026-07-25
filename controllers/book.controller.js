import Book from '../models/book.model.js';


export const getAllBooks = async (req, res, next) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (error) {
        error.status = 500; 
        next(error);   
    }
};


export const getBookById = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);
        
        if (!book) {
            const error = new Error('הספר לא נמצא');
            error.status = 404; 
            return next(error);
        }
        
        res.status(200).json(book);
    } catch (error) {

        error.status = 400; 
        next(error);
    }
};


export const addBook = async (req, res, next) => {
    try {
        const newBook = new Book(req.body);
        await newBook.save();
        res.status(201).json(newBook);
    } catch (error) {

        error.status = 400; 
        next(error);
    }
};


export const getBooksByCategory = async (req, res, next) => {
    try {
        const category = req.params.category;
        const books = await Book.find({ categories: category }); 
        res.status(200).json(books);
    } catch (error) {
        error.status = 500;
        next(error);
    }
};

    