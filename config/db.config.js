const mongoose = require('mongoose');

function mongooseConnect() {
    mongoose.connect('mongodb://127.0.0.1:27017/mini-blog')
        .then(() => {
            console.log('Connected to MongoDB');
        })
        .catch(err => {
            console.error('MongoDB connection error:', err);
        });
}

module.exports = mongooseConnect;
