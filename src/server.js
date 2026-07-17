import app from './app.js';
import dotenv from 'dotenv';
import {db} from './models/index.js'; // Ensure database connection is established

// Load environmental variables
dotenv.config();

const PORT = process.env.PORT || 5000;


const server = app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 Hisaab Server running in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(`🔌 Listening on port: http://localhost:${PORT}`);
  console.log(`=========================================`);
});

// Robust Error Handling for Server crashes
process.on('unhandledRejection', (err) => {
  console.error('🔴 Unhandled Rejection! Shutting down server gracefully...', err);
  server.close(() => {
    process.exit(1);
  });
});

process.on('uncaughtException', (err) => {
  console.error('🔴 Uncaught Exception! Shutting down server gracefully...', err);
  server.close(() => {
    process.exit(1);
  });
});
