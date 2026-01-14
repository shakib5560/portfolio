"use client";

import React from "react";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
    return (
        <div
            className="flex flex-col items-center justify-center py-20 z-[20]"
            id="projects"
        >
            <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
                My Projects
            </h1>
            <div className="h-full w-full flex flex-col md:flex-row gap-10 px-10">
                <ProjectCard
                    src="/project-toygalaxy.png"
                    title="ToyGalaxy"
                    description="Australia-based e-commerce platform serving 2,000+ daily users. Built with Django, providing high-traffic scalability."
                />
                <ProjectCard
                    src="/project-tubex.png"
                    title="tubeX"
                    description="Open-source video sharing platform REST API with scalable architecture and efficient video processing. Built with Express & MongoDB."
                />
                <ProjectCard
                    src="/project-rinors.png"
                    title="rinors.com"
                    description="Multi-vendor e-commerce website handling 10,000 active users monthly. Built with Next.js T3 Stack (TRPC, Prisma, NextAuth)."
                />
            </div>
        </div>
    );
};

export default Projects;
