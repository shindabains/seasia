"use client"
import React, { useState } from 'react';

const Carousel = ({ testimonials, title, desc }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prevSlide) => (prevSlide + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prevSlide) => (prevSlide - 1 + testimonials.length) % testimonials.length);
    };

    return (

        <div className="flex flex-col justify-center items-center  container mx-auto px-2 ">
            <div>
                <h2 className="!text-3xl md:!text-4xl  mx-auto text-center !leading-tight lg:!leading-normal">{title}</h2>
                <p className="mx-auto lg:text-center mb-2 lg:max-w-[70%]">{desc}</p>
            </div>
            <div className="relative w-full max-w-5xl overflow-hidden transition-all duration-300 ease-in-out lg:pb-20">
                <div
                    className="flex transition-transform ease-in-out duration-500"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            // Added 'text-center' on mobile, removed on medium screens
                            // Ensures vertical stacking on mobile and centers content
                            className="w-full flex-shrink-0 flex flex-col md:flex-row items-center justify-center p-4 md:p-12 text-center md:text-left"
                        >
                            {/* Profile Image and Quote Bubble */}
                            <div
                                // Removed unnecessary mobile 'mr-0' since 'flex-col' centers it.
                                // Added 'mx-auto md:mx-0' to center the image on mobile screens.
                                className="relative flex-shrink-0 mx-auto md:mx-0 md:mr-8 mb-6 md:mb-0"
                            >
                                <img
                                    src={testimonial.image}
                                    className="w-24 h-24 rounded-full object-cover"
                                    alt={testimonial.author}
                                    onError={(e) => { e.target.src = "https://placehold.co/96x96/E2E8F0/A0AEC0?text=User"; }}
                                />
                                <div className="absolute -bottom-2 -left-2 bg-blue-500 text-white rounded-full p-3 w-10 h-10 flex items-center justify-center text-xs font-bold">
                                    <svg width="31" height="23" viewBox="0 0 31 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M5.40516 22.1934L4.70394 21.4922C4.30951 21.0977 4.26555 20.4603 4.62738 20.0356C5.44516 19.0762 6.73025 16.9866 7.09142 13.0773C5.74746 13.056 4.50171 12.6302 3.47126 11.9159C1.4138 10.4898 1.66515 7.84306 2.25588 5.04478C2.77559 2.58246 3.35694 2.22763 5.82006 1.71161C9.0067 1.04392 11.8673 1.13527 13.1043 3.73343C13.5095 4.58434 13.7362 5.53664 13.7362 6.54174C13.7362 15.2669 8.84777 20.5004 6.89618 22.242C6.46557 22.6265 5.81346 22.6017 5.40516 22.1934Z" fill="white" />
                                        <path d="M7.96209 2.70838C5.49897 3.2244 3.50672 5.21269 2.98701 7.67501C2.66439 9.20351 2.87811 10.6734 3.47161 11.918C1.41626 10.4914 0.216322 7.91341 0.806788 5.11672C1.3265 2.6544 3.31875 0.666239 5.78173 0.150092C8.96785 -0.517466 11.868 1.13685 13.1055 3.73408C11.695 2.75274 9.8816 2.30616 7.96209 2.70838Z" fill="white" />
                                        <path d="M22.327 22.1934L21.6258 21.4922C21.2314 21.0977 21.1874 20.4603 21.5493 20.0356C22.367 19.0762 23.6521 16.9866 24.0133 13.0773C22.6693 13.056 21.4236 12.6302 20.3931 11.9159C18.3357 10.4898 18.587 7.84306 19.1778 5.04478C19.6975 2.58246 20.2788 2.22763 22.7419 1.71161C25.9286 1.04392 28.7892 1.13527 30.0262 3.73343C30.4313 4.58434 30.6581 5.53664 30.6581 6.54174C30.6581 15.2669 25.7696 20.5004 23.8181 22.242C23.3873 22.6265 22.7352 22.6017 22.327 22.1934Z" fill="white" />
                                        <path d="M24.8761 2.73182C22.413 3.24784 20.4208 5.23612 19.9011 7.69844C19.5784 9.22695 19.7922 10.6968 20.3857 11.9414C18.3303 10.5148 17.1304 7.93685 17.7209 5.14016C18.2406 2.67783 20.2328 0.689676 22.6959 0.17353C25.882 -0.494028 28.7822 1.16028 30.0197 3.75752C28.6089 2.77618 26.7955 2.3296 24.8761 2.73182Z" fill="white" />
                                    </svg>

                                </div>
                            </div>

                            {/* Testimonial Text */}
                            <div className="flex-1 lg:max-w-2xl italic leading-relaxed font-light">
                                <p>"{testimonial.quote}"</p>
                                <p className="mt-4 not-italic font-bold text-primary text-lg">{testimonial.author}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation Buttons */}
                <div className="absolute left-2 right-2 lg:left-5 lg:right-5 top-[20%] lg:top-1/2 flex -translate-y-1/2 transform justify-between">
                    <button type="button" onClick={prevSlide} aria-label="Previous testimonial" className="btn btn-circle md:bg-white/50 bg-white hover:bg-white shadow-md">
                        <div>
                            <svg width="21" height="22" viewBox="0 0 21 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9.36862 4.25639C9.04829 3.93603 8.54167 3.91627 8.198 4.19657L8.13135 4.25639L2.00635 10.3814C1.96597 10.4217 1.92973 10.4662 1.89783 10.5138C1.87377 10.5498 1.85362 10.5875 1.83545 10.6258C1.81738 10.6639 1.80094 10.7029 1.78846 10.7437C1.78399 10.7584 1.78103 10.7733 1.77734 10.7881C1.76044 10.856 1.75 10.9269 1.75 11C1.75002 11.0727 1.76065 11.1427 1.77734 11.2102C1.78101 11.2251 1.784 11.24 1.78846 11.2547C1.80066 11.2948 1.81614 11.3334 1.83374 11.3709C1.85209 11.4101 1.87337 11.4479 1.89783 11.4845C1.90884 11.5011 1.92078 11.5167 1.93286 11.5324C1.95565 11.562 1.97926 11.5916 2.00635 11.6187L8.13135 17.7437C8.47303 18.0853 9.02694 18.0853 9.36862 17.7437C9.71031 17.4021 9.71022 16.8481 9.36862 16.5064L4.7373 11.875H18.375C18.8582 11.875 19.2499 11.4832 19.25 11C19.25 10.5168 18.8583 10.125 18.375 10.125H4.7373L9.36862 5.49369L9.42848 5.42704C9.70874 5.0834 9.68887 4.57674 9.36862 4.25639Z" fill="#0D1014" />
                            </svg>

                        </div>
                    </button>
                    <button type="button" onClick={nextSlide} aria-label="Next testimonial" className="btn btn-circle md:bg-white/50 bg-white hover:bg-white shadow-md">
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

export default Carousel;