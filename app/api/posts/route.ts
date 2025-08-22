import { NextResponse } from 'next/server'

// Dummy post data
const posts = [
  { id: 1, title: 'First Post', content: 'Hello from post one.' },
  { id: 2, title: 'Second Post', content: 'Hello from post two.' },
  { id: 3, title: 'Third Post', content: 'Hello from post three.' },
]

// GET /api/posts
export async function GET() {
  return NextResponse.json(posts)
}
