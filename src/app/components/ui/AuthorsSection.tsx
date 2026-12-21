"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface AuthorData {
  id: string;
  userId: string;
  avatar: string | null;
  firstName: string;
  lastName: string;
  fullName: string;
  designation: string;
  officeEmail: string;
  description: string;
  userEmail: string;
  userName: string;
}

interface AuthorsSectionProps {
  authorName: string;
}

export default function AuthorsSection({ authorName }: AuthorsSectionProps) {
  const [author, setAuthor] = useState<AuthorData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAuthor = async () => {
      if (!authorName?.trim()) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const encoded = encodeURIComponent(authorName.trim());
        const res = await fetch(`/api/authors/${encoded}`);
        if (!res.ok) {
          if (res.status === 404) {
            setAuthor(null);
            return;
          }
          throw new Error("Failed to fetch author");
        }
        const data = await res.json();
        if (data.success && data.author) {
          setAuthor(data.author);
        } else {
          setAuthor(null);
        }
      } catch {
        setAuthor(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAuthor();
  }, [authorName]);

  if (!authorName?.trim() || loading) {
    return null;
  }

  // Show section with fallback when no API data (e.g. 404)
  const displayName = author?.fullName || authorName;
  const displayBio = author?.description?.trim() || null;

  return (
    <section
      className="bg-[url('/images/carousel-bg.svg')] relative mt-12 py-6 px-6 sm:px-8 overflow-hidden min-h-[200px] bg-cover bg-center bg-no-repeat rounded-lg"
      
    >
      {/* Optional overlay so content stays readable - uncomment if needed */}
      {/* <div className="absolute inset-0 pointer-events-none bg-white/70 rounded-2xl z-0" /> */}

      <div className="relative z-10 mx-auto max-w-6xl">
      {/* <h4 className="text-2xl md:text-3xl text-center font-bold mb-3">
        Author
      </h4> */}

      <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-center">
        {/* Circular profile with quote overlay */}
        <div className="flex-shrink-0 relative">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-gray-200 border-2 border-white shadow-lg">
            {author?.avatar ? (
              <Image
                src={author.avatar}
                alt={displayName}
                fill
                className="object-cover"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  target.style.display = "none";
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
            ) : null}
            <div
              className="absolute inset-0 items-center justify-center text-2xl sm:text-3xl font-bold text-[#337BFF] bg-gradient-to-br from-gray-100 to-gray-200"
              style={{ display: author?.avatar ? "none" : "flex" }}
            >
              {displayName.charAt(0).toUpperCase()}
            </div>
          </div>
          {/* Quote icon overlay - bottom left of circle */}
          <svg
            width="60"
            height="60"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -bottom-0.5 -left-0.8 w-9 h-9"
            aria-hidden
          >
            <rect width="60" height="60" rx="30" fill="#4284F4" />
            <path d="M19.9052 41.1934L19.2039 40.4922C18.8095 40.0977 18.7655 39.4603 19.1274 39.0356C19.9452 38.0762 21.2302 35.9866 21.5914 32.0773C20.2475 32.056 19.0017 31.6302 17.9713 30.9159C15.9138 29.4898 16.1651 26.8431 16.7559 24.0448C17.2756 21.5825 17.8569 21.2276 20.3201 20.7116C23.5067 20.0439 26.3673 20.1353 27.6043 22.7334C28.0095 23.5843 28.2362 24.5366 28.2362 25.5417C28.2362 34.2669 23.3478 39.5004 21.3962 41.242C20.9656 41.6265 20.3135 41.6017 19.9052 41.1934Z" fill="white" />
            <path d="M22.4621 21.7084C19.999 22.2244 18.0067 24.2127 17.487 26.675C17.1644 28.2035 17.3781 29.6734 17.9716 30.918C15.9163 29.4914 14.7163 26.9134 15.3068 24.1167C15.8265 21.6544 17.8187 19.6662 20.2817 19.1501C23.4678 18.4825 26.368 20.1368 27.6055 22.7341C26.195 21.7527 24.3816 21.3062 22.4621 21.7084Z" fill="white" />
            <path d="M36.827 41.1934L36.1258 40.4922C35.7314 40.0977 35.6874 39.4603 36.0493 39.0356C36.867 38.0762 38.1521 35.9866 38.5133 32.0773C37.1693 32.056 35.9236 31.6302 34.8931 30.9159C32.8357 29.4898 33.087 26.8431 33.6778 24.0448C34.1975 21.5825 34.7788 21.2276 37.2419 20.7116C40.4286 20.0439 43.2892 20.1353 44.5262 22.7334C44.9313 23.5843 45.1581 24.5366 45.1581 25.5417C45.1581 34.2669 40.2696 39.5004 38.3181 41.242C37.8873 41.6265 37.2352 41.6017 36.827 41.1934Z" fill="white" />
            <path d="M39.3761 21.7318C36.913 22.2478 34.9208 24.2361 34.4011 26.6984C34.0784 28.227 34.2922 29.6968 34.8857 30.9414C32.8303 29.5148 31.6304 26.9369 32.2209 24.1402C32.7406 21.6778 34.7328 19.6897 37.1959 19.1735C40.382 18.506 43.2822 20.1603 44.5197 22.7575C43.1089 21.7762 41.2955 21.3296 39.3761 21.7318Z" fill="white" />
          </svg>
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="text-lg sm:text-xl font-bold text-[#337BFF] mb-2">
            {displayName}
          </h4>
          {displayBio ? (
            <p className="text-gray-700 !text-sm !sm:text-base leading-relaxed">
              {displayBio}
            </p>
          ) : (
            <p className="text-gray-500 text-sm sm:text-base italic">
              No description available for this author.
            </p>
          )}
          {author?.designation && (
            <p className="text-gray-500 text-sm mt-1">— {author.designation}</p>
          )}
        </div>
      </div>
      </div>
    </section>
  );
}
