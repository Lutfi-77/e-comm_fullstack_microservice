import app from './app';
import dotenv from 'dotenv';
dotenv.config();

const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {
  console.log(`========================================`);
  console.log(`👤 Product Service is running on http://localhost:${PORT}`);
  console.log(`========================================`);
});
