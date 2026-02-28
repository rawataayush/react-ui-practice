import React from "react";

const Navbar = () => {
    return (
        <nav className="container">
            <div className="flex items-center justify-between px-4 py-4 text-xl">
                <h1 className="font-medium text-3xl text-gray-800">
                    <a href="#">Horizon Courts</a>
                </h1>
                <ul className="flex gap-20">
                    <li><a href="http://" target="_blank" rel="noopener noreferrer">About Us</a></li>
                    <li><a href="http://" target="_blank" rel="noopener noreferrer">Services</a></li>
                    <li><a href="http://" target="_blank" rel="noopener noreferrer">Coaches</a></li>
                    <li><a href="http://" target="_blank" rel="noopener noreferrer">Events</a></li>
                    <li><a href="http://" target="_blank" rel="noopener noreferrer">Contacts</a></li>
                </ul>
                <button className="px-4 py-1.5 bg-[#0D1A2D] text-white font-light rounded-4xl cursor-pointer">Book now <i class="ri-arrow-right-up-long-line"></i></button>
            </div>
        </nav>
)};

export default Navbar;
