import React from "react";

export default function Project({ title, content, onSelect }: ProjectProps) {
    return (
        <div className="project">
            <h3>{title}</h3>
            <p>{content}
            </p>
            <button className="project-details-btn" onClick={onSelect}>Show Info</button>
        </div>
    );
}