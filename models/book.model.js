import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    categories: [{
        type: String
    }],
    author: {
        name: {
            type: String,
            required: true
        },
        phone: {
            type: String
        },
        email: {
            type: String
        }
    }
});

const Book = mongoose.model('Book', bookSchema);

export default Book;