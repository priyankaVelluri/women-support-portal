import dotenv from 'dotenv';
import app from './src/app.js';
import connectDB from './src/config/db.js';

dotenv.config();
const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is missing. Create server/.env and set a private signing secret.');
  process.exit(1);
}

connectDB()
  .then(() => app.listen(PORT, () => console.log(`VAYUNI API running on port ${PORT}`)))
  .catch((error) => {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  });
