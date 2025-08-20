import Link from "next/link";
import React from "react";
const navbar: React.FC = () => {
    return (
        <nav className="p-4 bg-gray-100 mb-4">
            <ul className="flex space-x-4">
                <li>
                    <Link href="/" className="text-blue-600 hover:bg-red-500">Home</Link>
                </li>

                <li>
                    <Link href="/about" className="text-blue-600 hover:bg-red-500">About</Link>
                </li>

                <li>
                    <Link href="/contact" className="text-blue-600 hover:bg-red-500">Contact</Link>
                </li>
            </ul>
        </nav>
    );
}
export default navbar