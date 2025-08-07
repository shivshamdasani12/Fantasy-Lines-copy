import dotenv from 'dotenv';
dotenv.config();
console.log("Loaded DATABASE_URL:", process.env.DATABASE_URL);


// Import the Express framework
import express from 'express';
import { db } from './db';
import { users } from '../shared/schema';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { eq } from "drizzle-orm";
import type { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import cors from 'cors';

declare module 'express-serve-static-core' {
  interface Request {
    user?: any;
  }
}

// JWT authentication middleware
function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Expect 'Bearer <token>'
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  jwt.verify(token, process.env.JWT_SECRET || 'devsecret', (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
}

// Create a new Express application instance
const app = express();

// Define the port the server will run on
// Uses the PORT environment variable if set, otherwise defaults to 3000
const PORT = process.env.PORT || 3000;

// Middleware: Tells Express to automatically parse JSON in incoming requests
app.use(express.json());

app.use(cors());

// Define a basic GET endpoint for health checks
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server running' });
});

// Signup endpoint
app.post('/api/auth/signup', async (req, res) => {
  const { email, password, firstName, lastName } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  try {
    // Check if user already exists
    const existing = await db.select().from(users).where(eq(users.email, email));
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email Already in Use.' });
    }
    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);
    // Create user
    const [user] = await db.insert(users).values({
      id: crypto.randomUUID(),
      email,
      firstName,
      lastName,
      passwordHash,
      emailVerified: false,
    }).returning();
    // Issue JWT
    const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '1h' });
    res.status(201).json({ token, user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, tokenBalance: user.tokenBalance } });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Login endpoint
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  try {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    if (!user) {
      return res.status(401).json({ error: 'Invalid Username or Password.' });
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid Username or Password.' });
    }
    const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, tokenBalance: user.tokenBalance } });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error.' });
  }
})

// Get current user (protected route)
app.get('/api/auth/me', authMiddleware, async (req, res) => {
  try {
    const [user] = await db.select().from(users).where(eq(users.id, req.user.userId));
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, tokenBalance: user.tokenBalance } });
  } catch (err) {
    console.error('Error fetching user:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/', (req, res) => {
  res.send('Server is running!');
});

// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)})