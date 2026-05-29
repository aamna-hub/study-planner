import { NextRequest, NextResponse } from 'next/server';

/**
 * Authentication API Route
 * 
 * Handles:
 * - Login/Signup with email and password
 * - Token validation
 * - Logout
 * 
 * Integration Points:
 * - IBM App ID: Replace mock validation with IBM App ID OAuth integration
 * - IBM Cloudant DB: Replace in-memory storage with actual database queries
 * - Password Hashing: Use bcryptjs for password hashing
 * 
 * Example Cloudant Integration:
 * const db = new cloudant.Db('users');
 * const user = await db.find({ email });
 * await db.insert({ email, passwordHash, name, createdAt });
 */

interface AuthRequest {
  action: 'login' | 'signup' | 'logout' | 'validate';
  email?: string;
  password?: string;
  name?: string;
  token?: string;
}

// Mock database - replace with actual Cloudant queries
const mockUsers = new Map<
  string,
  {
    id: string;
    email: string;
    name: string;
    createdAt: Date;
  }
>();

// Mock tokens - replace with JWT or session management
const activeSessions = new Map<string, { email: string; expiresAt: Date }>();

function generateToken(email: string): string {
  const token = Buffer.from(email + Date.now()).toString('base64');
  activeSessions.set(token, {
    email,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
  });
  return token;
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AuthRequest;
    const { action } = body;

    if (action === 'login') {
      const { email, password } = body;

      if (!email || !password) {
        return NextResponse.json(
          { message: 'Email and password are required' },
          { status: 400 }
        );
      }

      if (!validateEmail(email)) {
        return NextResponse.json({ message: 'Invalid email format' }, { status: 400 });
      }

      // TODO: Replace with actual Cloudant DB query
      // const user = await db.find({ email });
      // const passwordMatch = await bcrypt.compare(password, user.passwordHash);

      // Mock validation
      const user = Array.from(mockUsers.values()).find((u) => u.email === email);
      if (!user) {
        return NextResponse.json(
          { message: 'Invalid email or password' },
          { status: 401 }
        );
      }

      const token = generateToken(email);

      return NextResponse.json(
        {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
          },
          token,
        },
        { status: 200 }
      );
    }

    if (action === 'signup') {
      const { email, password, name } = body;

      if (!email || !password || !name) {
        return NextResponse.json(
          { message: 'Email, password, and name are required' },
          { status: 400 }
        );
      }

      if (!validateEmail(email)) {
        return NextResponse.json({ message: 'Invalid email format' }, { status: 400 });
      }

      if (password.length < 8) {
        return NextResponse.json(
          { message: 'Password must be at least 8 characters' },
          { status: 400 }
        );
      }

      // Check if user exists
      const existingUser = Array.from(mockUsers.values()).find((u) => u.email === email);
      if (existingUser) {
        return NextResponse.json(
          { message: 'Email already in use' },
          { status: 409 }
        );
      }

      // TODO: Replace with actual Cloudant DB insert
      // const passwordHash = await bcrypt.hash(password, 10);
      // const newUser = { email, passwordHash, name, createdAt: new Date() };
      // await db.insert(newUser);

      const newUser = {
        id: `user-${Date.now()}`,
        email,
        name,
        createdAt: new Date(),
      };

      mockUsers.set(newUser.id, newUser);
      const token = generateToken(email);

      return NextResponse.json(
        {
          user: {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
          },
          token,
        },
        { status: 201 }
      );
    }

    if (action === 'validate') {
      const { token } = body;

      if (!token) {
        return NextResponse.json(
          { message: 'Token is required' },
          { status: 400 }
        );
      }

      const session = activeSessions.get(token);
      if (!session || session.expiresAt < new Date()) {
        activeSessions.delete(token);
        return NextResponse.json(
          { message: 'Invalid or expired token' },
          { status: 401 }
        );
      }

      const user = Array.from(mockUsers.values()).find((u) => u.email === session.email);
      if (!user) {
        return NextResponse.json(
          { message: 'User not found' },
          { status: 404 }
        );
      }

      return NextResponse.json(
        {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
          },
        },
        { status: 200 }
      );
    }

    if (action === 'logout') {
      const authHeader = request.headers.get('authorization');
      if (authHeader) {
        const token = authHeader.replace('Bearer ', '');
        activeSessions.delete(token);
      }

      return NextResponse.json({ message: 'Logged out successfully' }, { status: 200 });
    }

    return NextResponse.json({ message: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('[Auth API Error]', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

