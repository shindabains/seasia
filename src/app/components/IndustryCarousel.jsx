"use client"
import React, { useMemo, useState, useEffect } from 'react';

const IndustryCarousel = ({ testimonials, title, desc }) => {
    const initialSlide = (testimonials && testimonials.length > 1) ? 1 : 0;
    const [currentSlide, setCurrentSlide] = useState(initialSlide);
    const [isTransitioning, setIsTransitioning] = useState(true);

    const slides = useMemo(() => {
        if (!testimonials || testimonials.length === 0) return [];
        if (testimonials.length === 1) return [testimonials[0]];

        const first = testimonials[0];
        const last = testimonials[testimonials.length - 1];

        return [last, ...testimonials, first];
    }, [testimonials]);

    useEffect(() => {
        setCurrentSlide((testimonials && testimonials.length > 1) ? 1 : 0);
    }, [testimonials]);

    const totalSlides = slides.length;

    const nextSlide = () => {
        if (totalSlides <= 1) return;
        setIsTransitioning(true);
        setCurrentSlide((prevSlide) => prevSlide + 1);
    };

    const prevSlide = () => {
        if (totalSlides <= 1) return;
        setIsTransitioning(true);
        setCurrentSlide((prevSlide) => prevSlide - 1);
    };

    const handleTransitionEnd = () => {
        if (totalSlides <= 1) return;

        if (currentSlide === totalSlides - 1) {
            setIsTransitioning(false);
            setCurrentSlide(1);
        } else if (currentSlide === 0) {
            setIsTransitioning(false);
            setCurrentSlide(totalSlides - 2);
        } else if (!isTransitioning) {
            setIsTransitioning(true);
        }
    };

    if (!slides.length) {
        return null;
    }

    return (

        <div className="flex flex-col justify-center items-center  container mx-auto px-2 ">
            <div>
                <h2 className="!text-3xl md:!text-4xl  mx-auto text-center !leading-tight lg:!leading-normal">{title}</h2>
                <p className="mx-auto lg:text-center mb-2 lg:max-w-[70%]">{desc}</p>
            </div>
            <div className="relative w-full max-w-5xl overflow-hidden transition-all duration-300 ease-in-out lg:pb-20">
                <div
                    className="flex"
                    style={{
                        transform: `translateX(-${currentSlide * 100}%)`,
                        transition: isTransitioning ? 'transform 0.5s ease-in-out' : 'none',
                    }}
                    onTransitionEnd={handleTransitionEnd}
                >
                    {slides.map((testimonial, index) => (
                        <div
                            key={`${testimonial.id}-${index}`}

                            className="w-full flex-shrink-0 flex flex-col md:flex-row items-center justify-center p-4 md:p-12 text-center md:text-left"
                        >
                            <div className="flex-1 lg:max-w-2xl italic leading-relaxed font-light text-center">
                                <p className="relative flex items-end gap-2 leading-relaxed">

                                    <span className="flex items-start">
                                        <svg width="30" height="24" viewBox="0 0 30 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M9.33227 23.639L10.1178 22.8534C10.5596 22.4115 10.6089 21.6974 10.2035 21.2216C9.28746 20.1468 7.8479 17.8058 7.44332 13.4261C8.94883 13.4023 10.3443 12.9252 11.4986 12.125C14.4124 9.66052 14.1984 1.46197 8.65244 0.300438C5.19807 -0.423042 2.09337 0.0474529 0.707635 2.95819C0.253808 3.91147 -0.000236511 4.97834 -0.000236511 6.10435C-0.000236511 15.8792 5.47585 21.7423 7.66203 23.6934C8.14454 24.1242 8.87504 24.0964 9.33227 23.639Z" fill="#4284F4" fillOpacity="0.7" />
                                            <path d="M25.1741 23.639L25.9596 22.8534C26.4014 22.4115 26.4507 21.6974 26.0453 21.2216C25.1293 20.1468 23.6897 17.8058 23.2851 13.4261C24.7906 13.4023 26.1861 12.9252 27.3404 12.125C30.2542 9.66052 30.0402 1.46197 24.4942 0.300438C21.0399 -0.423042 17.9352 0.0474529 16.5494 2.95819C16.0956 3.91147 15.8416 4.97834 15.8416 6.10435C15.8416 15.8792 21.3176 21.7423 23.5038 23.6934C23.9863 24.1242 24.7168 24.0964 25.1741 23.639Z" fill="#4284F4" fillOpacity="0.7" />
                                        </svg>
                                    </span>


                                    <span className="italic font-light">
                                        {testimonial.quote}
                                    </span>


                                    <span className="flex items-end h-[81px]">
                                        <svg width="27" height="22" viewBox="0 0 27 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M18.2064 21.6691L17.4863 20.949C17.0813 20.5439 17.0362 19.8893 17.4077 19.4531C18.2475 18.4679 19.567 16.322 19.9379 12.3073C18.5579 12.2855 17.2787 11.8481 16.2206 11.1146C13.5496 8.85548 13.7458 1.34014 18.8296 0.275402C21.9961 -0.387789 24.842 0.043499 26.1123 2.71167C26.5283 3.58552 26.7612 4.56347 26.7612 5.59566C26.7612 14.5559 21.7414 19.9305 19.7374 21.719C19.2951 22.1139 18.6255 22.0884 18.2064 21.6691Z" fill="#4284F4" fillOpacity="0.7" />
                                            <path d="M3.68685 21.6691L2.9668 20.949C2.56177 20.5439 2.51663 19.8893 2.88818 19.4531C3.72792 18.4679 5.04752 16.322 5.41838 12.3073C4.03833 12.2855 2.75914 11.8481 1.70102 11.1146C-0.969967 8.85548 -0.773741 1.34014 4.31003 0.275402C7.47653 -0.387789 10.3225 0.043499 11.5928 2.71167C12.0088 3.58552 12.2416 4.56347 12.2416 5.59566C12.2416 14.5559 7.2219 19.9305 5.2179 21.719C4.7756 22.1139 4.10598 22.0884 3.68685 21.6691Z" fill="#4284F4" fillOpacity="0.7" />
                                        </svg>
                                    </span>
                                </p>


                                <p className="mt-4 not-italic font-bold text-primary text-lg">{testimonial.author}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="absolute left-2 right-2 lg:left-5 lg:right-5 top-[20%] lg:top-1/2 flex -translate-y-1/2 transform justify-between">
                    <button onClick={prevSlide} className="btn btn-circle md:bg-white/50 bg-white hover:bg-white shadow-md">
                        <div>
                            <svg width="21" height="22" viewBox="0 0 21 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9.36862 4.25639C9.04829 3.93603 8.54167 3.91627 8.198 4.19657L8.13135 4.25639L2.00635 10.3814C1.96597 10.4217 1.92973 10.4662 1.89783 10.5138C1.87377 10.5498 1.85362 10.5875 1.83545 10.6258C1.81738 10.6639 1.80094 10.7029 1.78846 10.7437C1.78399 10.7584 1.78103 10.7733 1.77734 10.7881C1.76044 10.856 1.75 10.9269 1.75 11C1.75002 11.0727 1.76065 11.1427 1.77734 11.2102C1.78101 11.2251 1.784 11.24 1.78846 11.2547C1.80066 11.2948 1.81614 11.3334 1.83374 11.3709C1.85209 11.4101 1.87337 11.4479 1.89783 11.4845C1.90884 11.5011 1.92078 11.5167 1.93286 11.5324C1.95565 11.562 1.97926 11.5916 2.00635 11.6187L8.13135 17.7437C8.47303 18.0853 9.02694 18.0853 9.36862 17.7437C9.71031 17.4021 9.71022 16.8481 9.36862 16.5064L4.7373 11.875H18.375C18.8582 11.875 19.2499 11.4832 19.25 11C19.25 10.5168 18.8583 10.125 18.375 10.125H4.7373L9.36862 5.49369L9.42848 5.42704C9.70874 5.0834 9.68887 4.57674 9.36862 4.25639Z" fill="#0D1014" />
                            </svg>

                        </div>
                    </button>
                    <button onClick={nextSlide} className="btn btn-circle md:bg-white/50 bg-white hover:bg-white shadow-md">
                        <div>
                            <svg width="21" height="22" viewBox="0 0 21 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.6314 4.25614C11.9517 3.93579 12.4583 3.91602 12.802 4.19633L12.8686 4.25614L18.9936 10.3811C19.034 10.4216 19.0703 10.4659 19.1022 10.5136C19.1263 10.5495 19.1464 10.5872 19.1645 10.6255C19.1826 10.6636 19.1991 10.7026 19.2116 10.7435C19.2161 10.7581 19.2189 10.773 19.2227 10.7879C19.2396 10.8558 19.25 10.9267 19.25 10.9998C19.25 11.0724 19.2393 11.1426 19.2227 11.21C19.219 11.2248 19.216 11.2398 19.2116 11.2545C19.1993 11.2945 19.1839 11.3331 19.1663 11.3707C19.1479 11.4098 19.1266 11.4477 19.1022 11.4843C19.0912 11.5008 19.0792 11.5164 19.0671 11.5321C19.0444 11.5617 19.0208 11.5913 18.9936 11.6185L12.8686 17.7435C12.5269 18.085 11.9731 18.085 11.6314 17.7435C11.2897 17.4018 11.2898 16.8478 11.6314 16.5061L16.2627 11.8748H2.625C2.14182 11.8748 1.75011 11.4829 1.75 10.9998C1.75 10.5166 2.14175 10.1248 2.625 10.1248H16.2627L11.6314 5.49345L11.5715 5.42679C11.2913 5.08316 11.3111 4.5765 11.6314 4.25614Z" fill="#0D1014" />
                            </svg>
                        </div>
                    </button>
                </div>
            </div>
        </div>

    );
};

export default IndustryCarousel;