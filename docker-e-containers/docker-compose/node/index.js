import mongoose from 'mongoose';

mongoose
  .connect('mongodb://mongo:27017/mynode', {} )
  .then(() => { console.log('MongoDB connected!!!'); })
  .catch((err) => { console.log(err); });
