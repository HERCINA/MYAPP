import React from "react";
import Header from "./Header";

const Footer = () => (
    <footer>
        <p>&copy; 2025 My Site</p>
    </footer>
);

type LayoutProps = {
    children: React.ReactNode;
}

const Layout:
React.FC<LayoutProps> =
({children}) =>{
    return(
        <>
       <Header title="My Website"/>
       <main>{children}</main>
        </>
    );
};

export default Layout;