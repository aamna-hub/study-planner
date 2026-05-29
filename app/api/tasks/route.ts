import { NextResponse } from 'next/server'

let tasks: any[] = [
  {
    id: '1',
    subject: 'Math',
    hours: 2,
    status: 'pending',
    deadline: '2026-05-20',
  },
]

export async function GET() {
  return NextResponse.json(tasks)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const newTask = {
      id: Date.now().toString(),
      ...body,
    }

    tasks.push(newTask)

    return NextResponse.json(newTask)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create task' },
      { status: 500 }
    )
  }
}