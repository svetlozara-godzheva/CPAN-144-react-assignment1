import React, { useState } from "react";
import Project from "@/components/Project";

export default function Projects() {
    let projects = [{
        title: "Project 1",
        content: "Suspendisse potenti. Proin ullamcorper non elit at ornare. Morbi eget dui mattis nisl tempor suscipit a non enim.Suspendisse nec purus ex.Maecenas sed feugiat justo.",
        description: "Proejct 1 Description: Donec pharetra tellus in lacus pellentesque maximus. Integer consectetur bibendum sem et auctor. Donec nec consectetur magna. Donec placerat egestas massa, ut aliquet nibh rhoncus id. Etiam mattis risus in interdum dignissim. In dapibus ultrices odio, non pellentesque purus pharetra eget. Maecenas quis ipsum elementum, volutpat velit in, scelerisque lacus. Integer hendrerit ante non mattis interdum."
    },
    {
        title: "Project 2",
        content: "Suspendisse potenti. Proin ullamcorper non elit at ornare. Morbi eget dui mattis nisl tempor suscipit a non enim.Suspendisse nec purus ex.Maecenas sed feugiat justo.",
        description: "Proejct 2 Description: Vestibulum vehicula turpis libero, vitae accumsan purus bibendum vel. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vestibulum tempor mollis nisl, ut facilisis metus. Proin finibus ante commodo tellus lacinia, vel facilisis dolor rhoncus. Quisque eleifend sapien eget velit scelerisque scelerisque."
    },
    {
        title: "Project 3",
        content: "Suspendisse potenti. Proin ullamcorper non elit at ornare. Morbi eget dui mattis nisl tempor suscipit a non enim.Suspendisse nec purus ex.Maecenas sed feugiat justo.",
        description: "Proejct 3 Description: Nam convallis sodales libero at elementum. Vestibulum eget congue neque. Mauris quam elit, porta vel vulputate sed, blandit ac odio. Praesent lobortis libero in vestibulum pretium. In hac habitasse platea dictumst. Maecenas placerat rhoncus ligula sed vulputate. Mauris et sem malesuada, aliquam magna in, bibendum libero. Mauris accumsan sapien nulla, nec auctor diam lobortis id. In dapibus imperdiet nisi at condimentum. Curabitur interdum est orci, consequat dictum nunc interdum id."
    }];

    const [projDescription, setProjDescription] = useState("");

    return (
        <section className="projects" id="projects">
            <div className="projects-header">
                <h2>Projects</h2>
            </div>
            <div className="projects-container">
                {
                    projects.map(p =>
                        <Project key={p.title} title={p.title} content={p.content} onSelect={() => { setProjDescription(p.description) }} />
                    )
                }
            </div>
            <div className="project-description">
                {projDescription}
            </div>
        </section >
    );
}