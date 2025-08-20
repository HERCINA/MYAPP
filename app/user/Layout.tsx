import React, { ReactNode } from 'react';


interface LayoutProps{
    children:ReactNode;
}
const Layout : React.FC<LayoutProps> =({children}) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
     {/* <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-semibold">My App</h1>
          
        </div>
      </header>*/}

      {/* Main content */}
      <main className="flex-grow container mx-auto p-4">
        {children}
      </main>

      {/* Footer 
      <footer className="bg-gray-800 text-white p-4 mt-8">
        <div className="container mx-auto text-center text-sm">
          &copy; {new Date().getFullYear()} My App. All rights reserved.
        </div>
      </footer>*/}
      </div>
  );
};

export default Layout;
