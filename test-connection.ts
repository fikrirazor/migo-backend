import { PrismaClient } from './src/generated/prisma/client';

const prisma = new PrismaClient();

async function testConnection() {
  try {
    console.log('Testing database connection...');
    
    // Attempt to connect to the database
    await prisma.$connect();
    
    console.log('✓ Database connection successful!');
    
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