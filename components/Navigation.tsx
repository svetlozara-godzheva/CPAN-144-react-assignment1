import React from "react";

export default function Navigation() {
    return (
        <header className="header">
            <h1>Welcome to my page!</h1>
            <nav>
                <a href="#about" id="about-nav">About Me</a>
                <a href="#projects" id="projects-nav">Projects</a>
                <a href="#contact" id="contact-nav">Contact Me</a>
            </nav>
        </header>

    );
}