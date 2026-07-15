
const books = require('../db');
const users = require('../usersDb'); 
exports.getBooks = (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 3;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const paginatedBooks = books.slice(startIndex, endIndex);
    res.send(paginatedBooks);
};

exports.getBookById = (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);
    if (!book) return res.status(404).send("Book not found");
    res.send(book);
};

exports.addBook = (req, res) => {
    const { name, category, price } = req.body;
    const newBook = {
        id: books.length + 1,
        name,
        category,
        price,
        isBorrowed: false,
        borrowHistory: []
    };
    books.push(newBook);
    res.status(201).send(newBook);
};

exports.updateBook = (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);
    if (!book) return res.status(404).send("Book not found for update");

    const { name, category, price } = req.body;
    book.name = name || book.name;
    book.category = category || book.category;
    book.price = price || book.price;

    res.send(book);
};

exports.borrowBook = (req, res) => {
    const { userId } = req.body; 
    const bookId = parseInt(req.params.id);


    const book = books.find(b => b.id === bookId);
    if (!book) return res.status(404).send("Book not found");
    if (book.isBorrowed) return res.status(400).send("Book is already borrowed");

    const user = users.find(u => u.id === parseInt(userId));
    if (!user) return res.status(404).send("User not found");

    // 3. עדכון פרטי הספר
    book.isBorrowed = true;
    book.borrowHistory.push({
        userId: user.id,
        borrowDate: new Date().toISOString()
    });

    user.borrowedBooks.push(bookId);

    res.send({ message: "Book borrowed successfully", book, user });
};

// ביצוע החזרה (מעדכן גם את המשתמש!)
exports.returnBook = (req, res) => {
    const { userId } = req.body;
    const bookId = parseInt(req.params.id);

    const book = books.find(b => b.id === bookId);
    if (!book) return res.status(404).send("Book not found");
    if (!book.isBorrowed) return res.status(400).send("Book is not currently borrowed");

    const user = users.find(u => u.id === parseInt(userId));
    if (!user) return res.status(404).send("User not found");

    book.isBorrowed = false;
    user.borrowedBooks = user.borrowedBooks.filter(id => id !== bookId);

    res.send({ message: "Book returned successfully", book, user });
};

exports.deleteBook = (req, res) => {
    const bookId = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) return res.status(404).send("Book not found");

    books.splice(bookIndex, 1);
    res.send("Book deleted successfully");
};