'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'

type Post = {
    id: number
    title: string
    body: string
}

export default function PostsPage() {
    const [posts, setPosts] = useState<Post[]>([])
    const [loading, setLoading] = useState(true)
    const [editingPostId, setEditingPostId] = useState<number | null>(null)
    const [editedTitle, setEditedTitle] = useState('')
    const [editedBody, setEditedBody] = useState('')
    const [deletingPostId, setDeletingPostId] = useState<number | null>(null)

    useEffect(() => {
        let mounted = true;

        async function fetchPosts() {
            const res = await fetch('https://jsonplaceholder.typicode.com/posts');
            const data = await res.json();
            if (!mounted) return;

            //  Check localStorage for newly added post
            const storedPost = localStorage.getItem('newPost');
            let extraPosts: Post[] = [];

            if (storedPost) {
                const parsedPost: Post = JSON.parse(storedPost);
                extraPosts = [parsedPost]; // Put at top
                localStorage.removeItem('newPost');
            }

            //  Merge new post with API posts
            setPosts([...extraPosts, ...data.slice(0, 10)]);
            setLoading(false);
        }

        fetchPosts();
        return () => {
            mounted = false;
        };
    }, []);

    //  Persist updates when posts change
    useEffect(() => {
        if (posts.length > 0) {
            localStorage.setItem('posts', JSON.stringify(posts));
        }
    }, [posts]);

    const handleUpdatePost = (id: number) => {
        setPosts((prev) =>
            prev.map((post) =>
                post.id === id ? { ...post, title: editedTitle, body: editedBody } : post
            )
        )
        setEditingPostId(null)
    }

    const handleDeletePost = (id: number) => {
        setPosts(prev => {
            const updated = prev.filter(post => post.id !== id);
            localStorage.setItem('posts', JSON.stringify(updated));
            return updated;
        });
        setDeletingPostId(null)
    }



    return (
        <div className="p-8 max-w-3xl mx-auto">
            <div className='flex justify-between'>
                <h1 className="text-3xl font-bold mb-6">List of articles</h1>

                <Link
                    href="/posts/add"
                    className="mb-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    Add an article
                </Link>
            </div>

            {loading ? (
                <p>Loading the articles...</p>
            ) : (
                <ul className="space-y-4">
                    {posts.map((post) => (
                        <li key={post.id} className="border p-4 rounded shadow">
                            {editingPostId === post.id ? (
                                <div className="space-y-2">
                                    <input
                                        type="text"
                                        value={editedTitle}
                                        onChange={(e) => setEditedTitle(e.target.value)}
                                        className="w-full p-2 border rounded" />
                                    <textarea
                                        value={editedBody}
                                        onChange={(e) => setEditedBody(e.target.value)}
                                        className="w-full p-2 border rounded" />
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleUpdatePost(post.id)}
                                            className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700">
                                            Submit
                                        </button>
                                        <button
                                            onClick={() => setEditingPostId(null)}
                                            className="px-3 py-1 bg-gray-400 text-white rounded hover:bg-gray-500">
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-xl font-semibold">{post.title}</h2>
                                    <p className="text-gray-600 mt-2">{post.body}</p>
                                    <div className="flex gap-2 mt-4">
                                        <button
                                            onClick={() => {
                                                setEditingPostId(post.id)
                                                setEditedTitle(post.title)
                                                setEditedBody(post.body)
                                            }}
                                            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                                        >
                                            Update
                                        </button>
                                        <button
                                            onClick={() => setDeletingPostId(post.id)}
                                            className="px-3 py-1 bg-gray-600 text-white rounded hover:bg-gray-700"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            )}
            {/* delete modal */}
            {deletingPostId !== null && (
                <div className='fixed inset-0 flex items-center justify-center bg-blue-200 bg-opacity-50 max-w-lg'>
                    <div className='bg-white rounded-lg shadow-lg p-6 max-w-sm w-full'>
                        <h2 className='text-lg font-bold mb-4'>Confirm Deletion</h2>
                        <p className='mb-4'> Are you sure you want to delete the post?</p>
                        <div className='flex justify-end gap-2'>
                            <button onClick={() => handleDeletePost(deletingPostId)} className='px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700'>Yes</button>
                            <button onClick={() => setDeletingPostId(null)} className='px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-700'>No</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
