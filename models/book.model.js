import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        minlength: 2,
        maxlength: 20
    },
    price: {
        type: Number,
        required: true
    },
    categories: [{
        type: String,
        enum: ['Thriller', 'Drama', 'Comedy', 'Sci-Fi', 'Children'] 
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