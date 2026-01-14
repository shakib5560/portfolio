import React from "react";
import HeroContent from "../sub/HeroContent";
import StarsCanvas from "./StarBackground";

const Hero = () => {
    return (
        <div className="relative flex flex-col h-full w-full" id="about-me">
            <div className="absolute top-[-340px] left-0 h-full w-full z-[1] bg-gradient-to-b from-black via-purple-900/20 to-black"></div>
            <StarsCanvas />
            <HeroContent />
        </div>
    );
};

export default Hero;
