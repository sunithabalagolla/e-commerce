import mongoose from 'mongoose';
import { setServers } from 'dns';

setServers(['8.8.8.8', '8.8.4.4']);

export default async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
}
