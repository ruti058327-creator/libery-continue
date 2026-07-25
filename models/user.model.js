import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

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
    }]
}, {
    toJSON: {
        transform: function (doc, ret) {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
            delete ret.password;
            return ret;
        }
    }
});

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

userSchema.statics.verifyPassword = async function(email, plainPassword) {
    const user = await this.findOne({ email: email });
    
    if (!user) {
        throw new Error('Unable to login');
    }

    const isMatch = await bcrypt.compare(plainPassword, user.password);

    if (!isMatch) {
        throw new Error('Unable to login');
    }

    return user;
};

const User = mongoose.model('User', userSchema);
export default User;