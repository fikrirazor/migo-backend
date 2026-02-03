import { PrismaClient } from './src/generated/prisma/client';

// Implementasi singleton pattern untuk PrismaClient
declare global {
  // Use a global variable to preserve the client instance during hot reloads
  var prisma: PrismaClient | undefined;
}

const prisma = global.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") global.prisma = prisma;

async function testConnection() {
  try {
    console.log('Testing PostgreSQL database connection...');
    console.log('Using DATABASE_URL:', process.env.DATABASE_URL);
    
    // Attempt to connect to the database
    await prisma.$connect();
    
    console.log('✓ PostgreSQL database connection successful!');
    
    // Try a simple query to ensure everything works
    const userCount = await prisma.user.count();
    console.log(`✓ Connected to database. User count: ${userCount}`);
    
    // Disconnect
    await prisma.$disconnect();
    console.log('✓ Disconnected from database.');
  } catch (error) {
    console.error('✗ Database connection failed:', error);
    
    // Ensure disconnect happens even if there's an error
    try {
      await prisma.$disconnect();
    } catch (disconnectError) {
      console.error('✗ Failed to disconnect from database:', disconnectError);
    }
  }
}

testConnection().then(() => {
  console.log('Database connection test completed.');
  process.exit(0);
});