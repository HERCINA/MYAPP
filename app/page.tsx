'use client'

import LikeCard from "./user/LikeCard";

export default function Home() {
  return (
    
  <div className="text-center">
    <h1 className="text-4xl font-bold mb-4">Welcome to My site</h1>
    <p className="text-lg">This the welcome page</p>
    <LikeCard/>
  </div>
  
  );
}
