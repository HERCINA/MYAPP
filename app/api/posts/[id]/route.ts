import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// UPDATE post
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { title, body } = await req.json()
  const updatedPost = await prisma.post.update({
    where: { id: Number(params.id) },
    data: { title, body }
  })
  return NextResponse.json(updatedPost)
}

// DELETE post
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  await prisma.post.delete({ where: { id: Number(params.id) } })
  return NextResponse.json({ message: 'Post deleted' })
}