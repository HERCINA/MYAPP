'use client'

import React, { useState } from "react"
import { useRouter } from 'next/navigation'

export default function AddPostPage() {
    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')
    const router = useRouter()

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!title.trim() || !body.trim()) return;

        const newPost = { id: Date.now(), title, body };
        localStorage.setItem('newPost', JSON.stringify(newPost));
        router.push('/posts'); //  Just redirect back
    };

    return (
        <div className="p-8 max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Add a new article</h1>
            <form onSubmit={handleSubmit} className="mb-6 border p-4 rounded shadow space-y-4">
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-2 border rounded "
                />

                <textarea
                    placeholder="Body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    className="w-full p-2 border rounded "
                />
                <div className="flex gap-4">
                    <button
                        type="submit"
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                        Register
                    </button>

                    <button
                        type="button"
                        onClick={() => router.push('/posts')}
                        className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

