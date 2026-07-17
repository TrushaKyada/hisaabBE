import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const DB_USER = process.env.DB_USER || 'postgres';
const DB_PASSWORD = process.env.DB_PASSWORD || 'Test@123';
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_PORT = process.env.DB_PORT || '5432';
const DB_NAME = process.env.DB_NAME || 'postgres';

console.log(`🔌 Initializing Sequelize ORM for PostgreSQL at ${DB_HOST}:${DB_PORT}...`);

let sequelize = null;
let isDbConnected = false;

// Create Sequelize instance with dialect option
try {
  sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    port: parseInt(DB_PORT),
    dialect: 'postgres',
    logging: false, // Set true to see raw SQL logs
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  });
} catch (err) {
  console.error('🔴 Failed to initialize Sequelize instance:', err.message);
}

// Check database connection and synchronize models
export const checkDbConnection = async () => {
  if (!sequelize) return false;

  try {
    await sequelize.authenticate();
    console.log('✅ Connected to PostgreSQL successfully via Sequelize!');
    isDbConnected = true;

    // Load models dynamically to ensure they are registered with Sequelize

    await import('../models/auth/user.model.js');
    await import('../models/auth/role.model.js');
    await import('../models/auth/screen.model.js');
    await import('../models/auth/rolePermission.model.js')
    await import('../models/auth/userRole.model.js');
    await import('../models/auth/rolePermission.model.js');


    console.log('🔄 Synchronizing database tables via Sequelize...');
    await sequelize.sync({ alter: true });
    console.log('✅ PostgreSQL database tables synchronized successfully.');

    return true;
  } catch (err) {
    console.error('⚠️ PostgreSQL connection failed via Sequelize:', err.message);
    console.warn('⚡ Fallback: The app will run in IN-MEMORY storage mode. Requirements will NOT persist.');
    isDbConnected = false;
    return false;
  }
};

export const getIsDbConnected = () => isDbConnected;
export { sequelize };
export default sequelize;
