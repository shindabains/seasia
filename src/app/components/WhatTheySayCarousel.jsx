"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    video: "https://youtu.be/x_gFSniaoZ4?si=YkzuvaYZ-ioBeVM6",
    thumbnail: "/thumbnails/Simmi-walia.png",
    poster:
      "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Simmi Walia",
    role: "CEO at Realesta",
    avatar: "/thumbnails/Simmi-walia.png",
  },
  {
    id: 2,
    video: "https://youtu.be/pbH-kN5R4dg?si=ZcW8tiwZlu_5acrg",
    thumbnail: "/thumbnails/client2.png",
    poster:
      "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "An Esteemed Client",
    role: "New York, USA",
    avatar: "/thumbnails/client2.png",
  },
  {
    id: 3,
    video: "https://youtu.be/OICbuXJgdsg?si=HoCfGcXJHANwnuQV",
    thumbnail: "/thumbnails/client3.png",
    poster:
      "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Mrs. Arshpreet Kaur",
    role: "Director, WELRM",
    avatar: "/thumbnails/client3.png",
  },
  {
    id: 4,
    video: "https://youtu.be/xttC2XMm3EE?si=dowcWvnvO5Jd3_MO",
    thumbnail: "/thumbnails/client4.png",
    poster:
      "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Nigel Teags",
    role: "CEO - TrackNinja",
    avatar: "/thumbnails/client4.png",
  },
];

const clientReviews = [
  {
    id: 2,
    projectTitle: "E-commerce Solutions & Support",
    projectSummary:
      "Precise Portions required assistance with their e-commerce platform, specifically facing challenges that needed immediate and effective technical solutions to ensure business continuity and growth.",
    review:
      "It is when things don't go perfectly that you can tell the caliber of the team that you are working with; and this team they rose to the occasion to solve the challenges that... ",
    ratings: {
      overall: 5.0,
      quality: 5.0,
      schedule: 5.0,
      cost: 5.0,
      willingToRefer: 5.0,
    },
    author: "AnnMarie Stephens",
    role: "CEO at Precise Portions",
    avatar: "https://assets.goodfirms.co/profile/thumb/4352-annmarie-stephens.jpg",
  },
  {
    id: 3,
    projectTitle: "Online Directory Implementation",
    projectSummary:
      "The Online Estate Directory needed a reliable development partner to implement various projects and features for their platform, requiring high-quality deliverables and responsive communication.",
    review:
      "If Seasia Infotech wasn't helping me, the business would definitely not be where it is today. They have been able to implement every project that was asked of them to a...",
    ratings: {
      overall: 5.0,
      quality: 5.0,
      schedule: 5.0,
      cost: 4.5,
      willingToRefer: 5.0,
    },
    author: "Y. Chung",
    role: "Founder, Online Estate Directory",
    avatar: "/images/ychung.webp",
  },
  {
    id: 4,
    projectTitle: "Mobile App Development for E-Gift",
    projectSummary:
      "A gift delivery platform to design a modern, personalized gifting app that could streamline the entire gift-buying journey. From product discovery to customization, payments, and last-mile delivery, the goal was to deliver a platform that elevated convenience while making gifting meaningful and personal.",
    review:
      "The app helped us reach a larger customer base, resulting in an increase in their business. Exhibiting a high level of professionalism and punctuality, Seasia Infotech delivered the project on time and exceeded our expectations. They were supportive, highly skilled, and responsive.",
    ratings: {
      overall: 5.0,
      quality: 5.0,
      schedule: 5.0,
      cost: 5.0,
      willingToRefer: 5.0,
    },
    author: "Mohamed El-Ayoubi",
    role: "Director (Air Gifter)",
    avatar: "/images/mohmad.png",
  },
  {
    id: 1,
    projectTitle: "Real Estate Marketplace Development",
    projectSummary:
      "The client was looking to build a centralized real estate marketplace that could scale effectively for buyers, sellers, and investors. They needed a robust platform with smart search capabilities and seamless user experience.",
    review:
      "Working with Seasia Infotech has been an incredible experience from start to finish. What began as a vision for a centralized real estate marketplace has now become Realesta—a smart, scalable platform tailored for buyers, sellers, and investors.",
    ratings: {
      overall: 5.0,
      quality: 5.0,
      schedule: 5.0,
      cost: 5.0,
      willingToRefer: 5.0,
    },
    author: "Vish Walia",
    role: "CEO at Realesta",
    avatar: "https://assets.goodfirms.co/profile/thumb/d83ea06ea6c27a68d1bc752d77e019fb.jpg",
  },
  {
    id: 5,
    projectTitle: "Web & App Development for Car Recording Service",
    projectSummary:
      "Drivermatics is a smart telematics and dash cam app that uses smartphone sensors to analyze driving behavior and provide a safety score based on acceleration, braking, and cornering. It features high-resolution video recording, automatic journey tracking via Bluetooth, and a mileage logger for expense reporting. Designed for both fun and utility, the app also includes an SOS emergency button and stores insurance details to provide immediate support and data insights for every trip.",
    review:
      "Seasia understood how the app was supposed to behave and function. What really cemented the relationship were several visits to Seasia’s offices in Chandigarh. This enabled me to meet face to face with the team and build rapport, which made managing and engaging with them from thousands of miles away so much easier. Being able to meet them helped their team understand my way of working and vice versa. More importantly, Seasia understood how the app was supposed to behave and function. Everybody from the maintenance staff, through to the developers and right up to senior management, are all friendly and professional.",
    ratings: {
      overall: 5.0,
      quality: 5.0,
      schedule: 5.0,
      cost: 5.0,
      willingToRefer: 5.0,
    },
    author: "Gary Colins",
    role: "Director,Drivermatics Limited",
    avatar: "/images/gary-collins.png",
  },
  {
    id: 6,
    projectTitle: "Mobile App Dev for Athletic Coaching Startup",
    projectSummary:
      "24geeks.com is a boundary-breaking crowdsourcing platform that redefines remote IT support through instant, browser-native connectivity. Unlike traditional tools like Skype or TeamViewer, It eliminates the friction of downloads and installations, allowing users to launch live, one-on-one troubleshooting sessions directly from their web browser. ",
    review:
      "I have access to a full resource package at the click of a button. After finishing beta testing, the launched app will likely attract up to 10,000 downloads in the first few months. Seasia Infotech’s consistent performance, weekend availability, and ability to meet aggressive deadlines continue to catalyze great results.",
    ratings: {
      overall: 5.0,
      quality: 5.0,
      schedule: 5.0,
      cost: 5.0,
      willingToRefer: 5.0,
    },
    author: "Aemal Sayer",
    role: " CEO, 24Geeks",
    avatar: "/images/aemal-sayer.png",
  },
  {
    id: 7,
    projectTitle: "Web Design & Development for Workspace Leasing Company",
    projectSummary:
      "The project was envisioned as more than just a booking system; it was built as a shared office management software that could streamline day-to-day operations while creating a thriving digital-first community.",
    review:
      "We noticed a significant increase in user engagement and registrations. The Seasia team delivered milestones on time, communicated transparently, and was highly responsive. Their organizational skills, commitment, and adaptability stood out.",
    ratings: {
      overall: 5.0,
      quality: 5.0,
      schedule: 5.0,
      cost: 5.0,
      willingToRefer: 5.0,
    },
    author: "Veena Kaul",
    role: "VP, Dublin Technology Center",
    avatar: "/images/veena-kaul.jpg",
  },
  {
    id: 8,
    projectTitle: "iOS & Android Mobile App Dev & Design for SEO Content",
    projectSummary:
      "An SEO content company hired Seasia Infotech to provide end-to-end development of a dating app for iOS and Android. The team added features for user engagement, such as games and a coin-based reward system.",
    review:
      "Seasia Infotech's work resulted in increased user activity and interaction and high App Store ratings. The team delivered timely items, responded to needs, updated regularly, and was flexible and adaptable during the project. Their commitment to quality and innovative approach were impressive.",
    ratings: {
      overall: 5.0,
      quality: 5.0,
      schedule: 5.0,
      cost: 5.0,
      willingToRefer: 5.0,
    },
    author: "George Chrysochou",
    role: "CEO, Sociobright Ltd",
    avatar: "/images/george-chrysochou.jpg",
  },
];

const slides = [];
const reviewsPerSlide = 2;
const numReviewPairs = Math.max(1, Math.ceil(clientReviews.length / reviewsPerSlide));

for (let i = 0; i < testimonials.length; i++) {
  const pairIndex = i % numReviewPairs;
  const reviewStartIndex = pairIndex * reviewsPerSlide;
  slides.push({
    video: testimonials[i],
    reviews: clientReviews.slice(reviewStartIndex, reviewStartIndex + reviewsPerSlide),
  });
}

export default function WhatTheySayCarousel() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [selectedReview, setSelectedReview] = useState(null);

  const isUnoptimizedAvatar = (src) =>
    src === "/images/veena-kaul.jpg" || src === "/images/george-chrysochou.jpg";

  const getVideoImageClass = (id) => {
    if (id === 3) return "object-cover object-[50%_25%] bg-black";
    if (id === 4) return "object-cover object-[50%_50%]";
    return "object-cover";
  };

  const handlePlayVideo = (testimonial) => setSelectedVideo(testimonial);
  const handleOpenReview = (review) => setSelectedReview(review);
  const handleCloseModal = () => {
    setSelectedVideo(null);
    setSelectedReview(null);
  };

  const truncateText = (text, maxLength = 150) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const getYouTubeVideoId = (url) => {
    if (!url) return null;
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const getYouTubeEmbedUrl = (url) => {
    const videoId = getYouTubeVideoId(url);
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : null;
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") handleCloseModal();
    };

    if (selectedVideo || selectedReview) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [selectedVideo, selectedReview]);

  const transitionSpeed = 600;
  const transitionEase = "cubic-bezier(0.45, 0, 0.55, 1)";
  const mainSliderSettings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    centerMode: true,
    infinite: true,
    centerPadding: "30px",
    speed: transitionSpeed,
    cssEase: transitionEase,
  };

  return (
    <div>
      <section className="bg-[#1B1B1B] text-white sm:px-6 py-8 sm:py-20 relative">
        <div className="container mx-auto">
          <h2 className="font-bold text-center mb-8" data-aos="fade-up" data-aos-delay="100">
            What They Say
          </h2>

          <div className="relative px-10 hidden sm:block">
            <Swiper
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={30}
              observer={false}
              observeParents={false}
              loop
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{
                el: ".swiper-pagination-reviews",
                clickable: true,
                dynamicBullets: true,
              }}
              className="reviews-carousel"
            >
              {slides.map((slide, slideIndex) => {
                const leftReview = slide.reviews[0];
                const rightReview = slide.reviews[1];

                return (
                  <SwiperSlide key={`slide-${slideIndex}`}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                      {leftReview && (
                        <div className="order-2 lg:order-1 bg-[#2c2c2c] p-6 md:p-8 flex flex-col relative h-[400px]">
                          <div className="grow pr-6 pt-20">
                            <p className="text-white !text-[18px] italic leading-relaxed">
                              <>
                                {leftReview.review.length > 200
                                  ? truncateText(leftReview.review)
                                  : leftReview.review}
                                <button
                                  onClick={() => handleOpenReview(leftReview)}
                                  className="underline ml-1"
                                >
                                  Read More
                                </button>
                              </>
                            </p>
                          </div>

                          <div className="flex items-center gap-4 pt-4">
                            <div className="relative w-12 h-12 shrink-0">
                              <Image
                                src={leftReview.avatar}
                                alt={leftReview.author}
                                fill
                                unoptimized={isUnoptimizedAvatar(leftReview.avatar)}
                                className="rounded-full object-cover"
                                sizes="48px"
                              />
                            </div>
                            <div>
                              <h4 className="text-white !text-[18px] truncate">
                                {leftReview.author}
                              </h4>
                              <p className="text-white !text-[18px] truncate">
                                {leftReview.role}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="order-1 lg:order-2 relative h-full md:h-[350px] lg:h-full overflow-hidden border border-gray-800 cursor-pointer">
                        <div className="absolute inset-0">
                          <Image
                            src={slide.video.thumbnail || slide.video.poster}
                            alt={slide.video.author}
                            fill
                            className={getVideoImageClass(slide.video.id)}
                            priority={slideIndex === 0}
                            sizes="(min-width: 1024px) 33vw, 100vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
                        </div>

                        <div className="absolute inset-0 flex items-center justify-center z-10">
                          <button
                            onClick={() => handlePlayVideo(slide.video)}
                            className="w-20 h-20 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                          >
                            <svg
                              className="w-12 h-12 text-white ml-1"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </button>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                          <div className="flex items-center gap-4">
                            <div className="relative w-12 h-12 shrink-0">
                              <Image
                                src={slide.video.avatar}
                                alt={slide.video.author}
                                fill
                                className={
                                  slide.video.id === 3
                                    ? "rounded-full object-cover object-top"
                                    : "rounded-full object-cover"
                                }
                                sizes="48px"
                              />
                            </div>
                            <div>
                              <h4 className="text-white !text-[18px] truncate">
                                {slide.video.author}
                              </h4>
                              <p className="text-white !text-[18px] truncate">
                                {slide.video.role}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {rightReview && (
                        <div className="order-3 bg-[#2c2c2c] p-6 md:p-8 flex flex-col relative h-[400px]">
                          <div className="grow pr-6 pt-20">
                            <p className="text-white !text-[18px] italic leading-relaxed">
                              <>
                                {rightReview.review.length > 200
                                  ? truncateText(rightReview.review)
                                  : rightReview.review}
                                <button
                                  onClick={() => handleOpenReview(rightReview)}
                                  className="underline ml-1"
                                >
                                  Read More
                                </button>
                              </>
                            </p>
                          </div>

                          <div className="flex items-center gap-4 pt-4">
                            <div className="relative w-12 h-12 shrink-0">
                              <Image
                                src={rightReview.avatar}
                                alt={rightReview.author}
                                fill
                                unoptimized={isUnoptimizedAvatar(rightReview.avatar)}
                                className="rounded-full object-cover"
                                sizes="48px"
                              />
                            </div>
                            <div>
                              <h4 className="text-white !text-[18px] truncate">
                                {rightReview.author}
                              </h4>
                              <p className="text-white !text-[18px] truncate">
                                {rightReview.role}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>

            <div className="swiper-pagination-reviews mt-8 !mx-auto flex justify-center" />
          </div>

          <div className="sm:hidden">
            <Slider {...mainSliderSettings}>
              <div className="carousel-item h-[400px]">
                <div className="bg-[#2c2c2c] p-6 md:p-8 flex flex-col relative h-[400px]">
                  <div className="grow pr-6 pt-20">
                    <p className="text-white !text-[18px] italic leading-relaxed">
                      Working with Seasia Infotech has been an incredible experience
                      from start to finish. What began as a vision for a centralized
                      real estate marketplace...
                      <button
                        onClick={() => handleOpenReview(clientReviews[0])}
                        className="underline ml-1"
                      >
                        Read More
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </Slider>
          </div>
        </div>

        {selectedVideo && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-2 sm:p-4"
            onClick={handleCloseModal}
          >
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 sm:top-5 sm:right-5 z-50 w-8 h-8 sm:w-10 sm:h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
            >
              <svg
                className="w-4 h-4 sm:w-6 sm:h-6 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div
              className="relative w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl bg-black rounded-lg overflow-hidden mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                {getYouTubeEmbedUrl(selectedVideo.video) ? (
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src={getYouTubeEmbedUrl(selectedVideo.video)}
                    title={selectedVideo.author}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    className="absolute top-0 left-0 w-full h-full"
                    src={selectedVideo.video}
                    controls
                    autoPlay
                    playsInline
                  />
                )}
              </div>
              <div className="p-4 sm:p-6 bg-black">
                <h4 className="font-bold text-lg sm:text-xl text-white mb-1">
                  {selectedVideo.author}
                </h4>
                <p className="text-sm sm:text-base text-gray-300">
                  {selectedVideo.role}
                </p>
              </div>
            </div>
          </div>
        )}

        {selectedReview && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto"
            onClick={handleCloseModal}
          >
            <div
              className="relative w-full max-w-5xl bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xl my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center p-6 border-b border-gray-100">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                  {selectedReview.projectTitle}
                </h3>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Close"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                <div className="md:col-span-4 p-6 space-y-3 bg-white">
                  <div className="uppercase text-xs font-bold text-gray-400 tracking-wider">
                    The Project
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {selectedReview.projectSummary}
                  </p>
                </div>
                <div className="md:col-span-4 p-6 bg-gray-50">
                  <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm h-full">
                    <div className="text-center mb-4">
                      <div className="text-5xl font-bold text-gray-900 mb-2">
                        {selectedReview.ratings.overall.toFixed(1)}
                      </div>
                      <div className="text-xs text-gray-500">Overall rating</div>
                    </div>
                    <div className="space-y-2 text-sm">
                      {Object.entries(selectedReview.ratings)
                        .filter(([k]) => k !== "overall")
                        .map(([key, value]) => (
                          <div key={key} className="flex justify-between border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                            <span className="text-gray-500 capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </span>
                            <span className="text-gray-900 font-medium">
                              {value.toFixed(1)}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
                <div className="md:col-span-4 p-6 space-y-3 bg-white">
                  <div className="uppercase text-xs font-bold text-gray-400 tracking-wider">
                    The Review
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    &quot;{selectedReview.review}&quot;
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-12 h-12 relative rounded-full overflow-hidden border border-gray-200">
                      <Image
                        src={selectedReview.avatar}
                        alt={selectedReview.author}
                        fill
                        unoptimized={isUnoptimizedAvatar(selectedReview.avatar)}
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <div className="text-gray-900 font-bold text-sm">
                        {selectedReview.author}
                      </div>
                      <div className="text-gray-500 text-sm">
                        {selectedReview.role}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

