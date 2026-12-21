'use client';

import ReactCountryFlag from "react-country-flag";
import Image from 'next/image';
import ContactForm from '../components/ContactForm';
import Link from 'next/link';
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaInstagram, FaXTwitter, FaPhoneAlt } from '@/lib/icons';
import { MdEmail } from '@/lib/icons';
const SocialIcon = "text-[21px] w-[38px] h-[38px] border rounded-full flex items-center justify-center";

const MainContactUs = () => {
  const stats = [
    {
      title: '2 Billion Plus Revenue',
      description: 'Generated for Our Clients Globally'
    },
    {
      title: 'Over 400 Global Clients',
      description: 'Who can vouch for our service'
    },
    {
      title: '4.8/5.0 Average Rating',
      description: 'From over 150 reviews from our clients'
    },
    {
      title: '5.8 Million Leads Captured',
      description: 'For projects in a wide range of industries.'
    }
  ];

  const offices = [
    {
      country: 'Australia',
      code: 'AU',
      address: ['Suite 4004, 11 Hassal St Parramatta NSW 2150']
    },
    {
      country: 'Canada',
      code: 'CA',
      address: ['17010, 103 Ave NW, Edmonton, AB T5S 1K7']
    },
    {
      country: 'India',
      code: 'IN',
      note: '(Development Office)',
      address: ['c-136, Industrial Area, Phase 8, Chandigarh. 160071']
    },
    {
      country: 'UAE',
      code: 'AE',
      address: ['Meydan Grandstand, 6th floor, MEYDAN  ROAD, Nad Al Sheba, Dubai, U.A.E']
    },
    {
      country: 'United States',
      code: 'US',
      address: ['5858 Horton Street, Suite 101, Emeryville, CA 94608', '']
    },
    {
      country: 'United Kingdom',
      code: 'GB',
      address: ['97 Hackney Rd London E2 BET', '']
    }
  ];
  return (
    <section className="overflow-hidden ">
      <div className='hidden 2xl:block h-[300px] relative'>
        <div className='absolute left-0 bottom-0'>
          <Image src="/shapes/blurCircle.svg" alt="Blur Circle" width={710} height={392} />
        </div>
        <div className='absolute right-0 bottom-0'>
          <Image src="/shapes/pinkCircle.svg" alt="Blur Circle" width={710} height={392} />
        </div>
      </div>
      <div className="container mx-auto 2xl:-mt-34 w-full z-20 bg-white/30 backdrop-blur-md shadow-[0_4px_54px_0_rgba(0,0,0,0.05)] p-6 sm:p-12 lg:px-10 lg:py-20 left-1/2 transform mx-auto  mb-10 ">
        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 !leading-tight mb-2 xl:mb-4">
            Transform Ideas Into Scalable Software Solutions
          </h1>
          <p className="text-gray-600 text-base md:!text-2xl ">
            We help enterprises innovate faster and smarter with tailored software solutions. Tell us about your project — we'll make it happen.
          </p>
        </div>

        <ContactForm 
        theme="light"
        />
      </div>

      {/* How We Collaborate Section */}
      <div className="w-full bg-white px-4 xl:px-0 pt-4 xl:pt-20 ">
        <div className="container mx-auto ">
          <div className="flex flex-col lg:flex-row justify-between items-start mb-6 sm:mb-12 xl:gap-8">
            <h3 className=" font-bold !leading-tight sm:!leading-normal">How We Collaborate</h3>
            <p className="text-gray-600 max-w-2xl mt-2 sm:mt-0">
              As a premier partner for digital transformation, Seasia Infotech has built lasting relationships with both global brands and top technology innovators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-6">
            {/* Card 1 */}
            <div className="bg-[#2D67D3] text-white p-8 pb-20 relative overflow-hidden group hover:shadow-xl transition-shadow duration-300">
              <div className="mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
              <h3 className="!text-2xl font-bold ">Share Your Vision</h3>
              <p className="text-blue-100 text-lg leading-relaxed">
                Tell us about your project goals and challenges. We'll sign an NDA to ensure your ideas remain fully confidential and protected.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#2D67D3] text-white p-8 pb-20 relative overflow-hidden group hover:shadow-xl transition-shadow duration-300">
              <div className="mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <h3 className="!text-2xl font-bold ">Connect With Our Experts</h3>
              <p className="text-blue-100 text-lg leading-relaxed">
                Within 2-5 minutes, one of our specialists will reach out to discuss your requirements, technology preferences, and business objectives.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#2D67D3] text-white p-8 pb-20 relative overflow-hidden group hover:shadow-xl transition-shadow duration-300">
              <div className="mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <h3 className="!text-2xl font-bold ">Get A Tailored Proposal</h3>
              <p className="text-blue-100 text-lg leading-relaxed">
                Receive a detailed, no-obligation proposal with a transparent cost breakdown, delivery timeline, and the right team structure to match your needs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Global Offices Section */}
      <div className="w-full bg-white ">
        <div className="container mx-auto px-8 -mt-5">
          <div className='px-6 sm:px-16 pt-16 bg-white/30 backdrop-blur-md '>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 gap-8 sm:pt-12">
              {offices.map((office, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <div >
                    <ReactCountryFlag countryCode={office.code} svg style={{ width: '2.5em', height: '2.5em' }} />
                    <h4 className="font-bold text-gray-900  !text-xl">
                      {office.country} {office.note && <span className="text-[12px] font-bold ">{office.note}</span>}
                    </h4>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {office.address.map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < office.address.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
            <div className="py-6 sm:py-10">
              <div className="container mx-auto flex flex-col items-center text-center gap-4 sm:gap-6 md:flex-row md:text-left md:items-center md:justify-center">

                <h3 className="text-blue-600 font-bold text-xl sm:text-2xl">
                  Reach us at
                </h3>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-6 2xl:gap-8 items-center justify-center">

                  <a
                    href="tel:+9177173 00288"
                    className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-shadow justify-center"
                  >
                    <span className="text-gray-800 font-semibold text-base sm:text-lg">
                      +91-77173 00288
                    </span>
                  </a>

                  <a
                    href="mailto:info@seasiainfotech.com"
                    className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-shadow justify-center"
                  >
                    <span className="text-gray-800 font-semibold text-base sm:text-lg break-all sm:break-normal">
                      info@seasiainfotech.com
                    </span>
                  </a>

                </div>
              </div>
            </div>

          </div>
        </div>
      </div>


      <div className=" sm:bg-[#1B1B1B] !text-white pt-5">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-4 items-center justify-center sm:justify-between p-3 ">
            <div className="hidden sm:flex sm:flex-wrap sm:gap-4">
              <Link href="/about-us">About Seasia</Link>
              {/* <Link href="/blogs">Blog</Link> */}
              <Link href="/portfolio">Portfolio</Link>
              {/* <Link href="/career">Join Our Team</Link> */}
              <Link href="/contact">Contact Us</Link>
              <Link href="/sitemap">Sitemap</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-conditions">Terms & Conditions</Link>
            </div>
            <div className="sm:pb-0 w-full sm:w-auto flex flex-col items-center sm:items-end">
              <div className="flex flex-wrap gap-2 sm:gap-4 justify-center w-full sm:w-auto md:w-auto md:justify-start pt-6 sm:pt-0 sm:pb-1">
                <Link
                  href="https://www.facebook.com/SeasiaInfotechIndia/"
                  className={SocialIcon}
                   target="_blank"
                   rel="noopener noreferrer"
                >
                  <FaFacebookF />
                </Link>
                <Link
                 target="_blank"
                  href="https://www.linkedin.com/company/seasia-infotech/"
                  className={SocialIcon}
                  rel="noopener noreferrer"
                >
                  <FaLinkedinIn />
                </Link>
                <Link
                 target="_blank"
                  href="https://www.youtube.com/channel/UCbd65iTSUbz0uRMHcXNOw-w"
                  className={SocialIcon}
                  rel="noopener noreferrer"
                >
                  <FaYoutube />
                </Link>
                <Link
                 target="_blank"
                  href="https://www.instagram.com/seasiainfotech/"
                  className={SocialIcon}
                  rel="noopener noreferrer"
                >
                  <FaInstagram />
                </Link>
                <Link  target="_blank" href="https://x.com/seasiainfotech" rel="noopener noreferrer" className={SocialIcon}>
                  <FaXTwitter />
                </Link>
              </div>
              <div className="text-center text-white text-sm sm:text-end w-full sm:w-auto">
                Branding Partner
                <Link
                  href="https://www.makemybrandlabs.com/"
                  className="text-white text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  MMB
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sm:bg-[#262626] !text-white">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-2 sm:gap-4 items-center justify-center sm:p-2  font-light sm:font-normal text-sm sm:text-base borders md:justify-between">
            <div className="block md:hidden">
              <Link href="/terms-conditions">Terms & Conditions</Link> |{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>
            </div>
            <p className="text-[14px]!  sm:text-[16px]! pb-6 sm:pb-0">
              Copyright @ All Rights Reserved by Seasia Infotech
            </p>
            <div className=" flex-wrap gap-4 items-center hidden md:flex">
              <a href="tel:+917973257640" className="flex items-center">
                <FaPhoneAlt />
                &nbsp;<span>+91-79-732-57640</span>
              </a>
              <a
                href="mailto:info@seasiainfotech.com"
                className="flex items-center"
              >
                <MdEmail />
                &nbsp; <span>info@seasiainfotech.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>


    </section>
  );
};

export default MainContactUs;
