"use client";

import React from "react";
import { motion, useInView } from "framer-motion";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/utils/motion";

const Skills = () => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <section
            id="skills"
            ref={ref}
            className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden pb-80 py-20"
            style={{ transform: "scale(0.9)" }}
        >
            <div className="w-full h-auto flex flex-col items-center justify-center">
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={slideInFromTop}
                    className="text-[40px] font-medium text-center mt-[10px] text-gray-200 mb-10"
                >
                    Making apps with modern technologies
                </motion.div>

                <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center max-w-[900px]">
                    {["Next.js", "React", "Python", "Django", "Docker", "TailwindCSS", "Three.js", "PostgreSQL", "MongoDB"].map((skill, index) => (
                        <motion.div
                            key={index}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { delay: index * 0.1 } }
                            }}
                            className="p-4 border border-[#7042f88b] rounded-xl bg-[#030014] hover:bg-[#7042f83b] transition-all cursor-pointer z-[20]"
                        >
                            <span className="text-white text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-200 to-cyan-200">{skill}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
