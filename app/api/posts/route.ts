import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET all posts
export async function GET() {
  const posts = await prisma.post.findMany({ orderBy: { id: 'desc' } })
  return NextResponse.json(posts)
}

// POST new post
export async function POST(req: Request) {
  const { title, body } = await req.json()
  const newPost = await prisma.post.create({
    data: { title, body }
  })
  return NextResponse.json(newPost)
}