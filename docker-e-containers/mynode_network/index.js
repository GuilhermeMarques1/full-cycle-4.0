import mongoose from 'mongoose';

mongoose
  .connect('mongodb://db:27017/mynode', {} )
  .then(() => { console.log('MongoDB connected'); })
  .catch((err) => { console.log(err); });
