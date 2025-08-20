import React, { useState } from 'react';

const LikeCard: React.FC = () => {
    const [likes, setLikes] = useState<number>(0);

    const handleLike = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation(); // stop propagation
        setLikes((prev) => prev + 1);
    };

      const handleCardClick = () => {
        console.log('Click Carte !');
        // can add a navigation
    };

    return (
        <div
            onClick={handleCardClick}
            className="max-w-xl mx-auto p-6 bg-red-200 shadow-lg rounded-2xl cursor-pointer hover:shadow-xl transition mt-10"
        >
            <h2 className="text-xl font-semibold mb-2">Title of the Card</h2>
            <p className="text-gray-600 mb-4">It is a cliquable card "I Love You".</p>
            <button
                onClick={handleLike}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
                I Love you Hercina({likes})
            </button>
        </div>
    );
};

export default LikeCard;
