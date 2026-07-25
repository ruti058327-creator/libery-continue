import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true 
    },
    phone: {
        type: String,
        required: true,
        match: [/^05\d-?\d{7}$/, 'מספר טלפון אינו תקין']
    },
    password: {
        type: String,
        required: true,
        minlength: 4
    },
    registrationDate: {
        type: Date,
        default: Date.now
    },
    loans: [{
        code: {
            type: String,
            required: true
        },
        bookName: {
            type: String,
            required: true
        }
    }],
    currentLoans:[{
bookId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book' 
    },
    name: {
        type: String,
        required: true
    },
     date:{
        type:Date,
        default: Date.now
     }     
 } ]
});

const User = mongoose.model('User', userSchema);
export default User;