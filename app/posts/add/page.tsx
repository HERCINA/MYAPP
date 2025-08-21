'use client'

import React, { useState } from "react"
import { useRouter } from 'next/navigation'
import axios from "axios"

export default function
    AddPostPage() {
    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const newPost = {
            id: Date.now(),
            title,
            body,
        }

        // Get existing query params
        const currentParams = new URLSearchParams(window.location.search)
        const posts = currentParams.get('posts')
        const updatedPosts = posts
            ? [...JSON.parse(posts), newPost]
            : [newPost]

        // Redirect with updated posts in query
        const query = new URLSearchParams({
            posts: JSON.stringify(updatedPosts),
        }).toString()

        router.push(`/posts?${query}`)
    }




    return (
        <div className="p-8 max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Add a new article</h1>
            <form onSubmit={handleSubmit} className="mb-6 border p-4 rounded shadow space-y-4">
                <input type="text" placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-2 border rounded " />

                <textarea placeholder="body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    className="w-full p-2 border rounded " />
                <div className="flex gap-4">
                    <button

                        type="submit"
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-gray-700">
                        Register
                    </button>

                    <button
                        type="button"
                        onClick={() => router.push('/posts')}
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-gray-700">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );

}