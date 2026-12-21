"use client";

import React from "react";
import PropTypes from "prop-types";
import { useRouter } from "next/navigation"; 
import GridLayout from "./GridLayout";
import { grid } from "./primitives/common";
import TiltCard from './TiltCard';
import AOSWrapper from "./AOSWrapper";

 

const InnerBanner = ({
    cols = 2,
    highlight,
    title,
    description,
    buttonText,
    buttonIcon,
    redirectTo, 
    className = "",
    buttonClassName = "",
    style = {},
}) => {
    const router = useRouter();

    const handleClick = () => {
        if (redirectTo) {
            router.push(redirectTo); 
        }
    };

    return (
        <GridLayout className={`mt-4 h-full ${className}`}>
            <AOSWrapper>
                    {/* No data-aos on H1: keeps above-the-fold stable for LCP/CLS */}
                    <div className={grid.span(8)}>

                        <h1 className="!leading-tight" data-scroll data-scroll-speed="2">
                            {highlight && <span className="text-primary kim">{highlight}</span>}
                            <span className="jong">{title}</span>
                        </h1>
                        {buttonText && (
                            <button
                                className={`btn btn-lg cursor-target bg-white btn-outline mt-6 ${buttonClassName}`}
                                style={style}
                                onClick={handleClick}
                            >
                                {buttonText}
                                {buttonIcon && <span className="ms-6">{buttonIcon}</span>}
                            </button>
                        )}
                    </div>

                    <div data-aos="fade-up" className={`${grid.span(4)} flex items-center justify-center  hidden lg:block self-center`}>
                        <TiltCard options={{ max: 5, speed: 200, transform: "perspective(500px)", transformStyle: "preserve-3d" }}>
                            <div className="w-full    xl:p-6 bg-white/20 backdrop-blur-md   border-white/30 rounded-3xl shadow-sm" style={{ border: "1px solid #f4f4f4" }}>
                                <div className="card-body">
                                    <p className="2xl:!text-[20px] 2xl:!leading-[30px] !text-[16px] ">

                                        {description}

                                    </p>
                                </div>
                            </div>
                        </TiltCard>

                    </div>
              
            </AOSWrapper>
        </GridLayout >
    );
};

InnerBanner.propTypes = {
    cols: PropTypes.number,
    highlight: PropTypes.string,
    title: PropTypes.node.isRequired,
    description: PropTypes.string.isRequired,
    buttonText: PropTypes.string,
    buttonIcon: PropTypes.node,
    redirectTo: PropTypes.string, // ✅ New prop type
    className: PropTypes.string,
};

export default InnerBanner;
