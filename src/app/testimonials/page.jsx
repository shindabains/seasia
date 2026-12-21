"use client";
import { useEffect, useMemo, useState } from "react";
import { FaStar } from "@/lib/icons";
import TestimonialModal from "@/app/components/ui/TestimonialModal";

const normalizeTestimonial = (item) => {
  const ratingValue = Number(item?.rating || 0);
  return {
    id: item?._id || item?.id || `${item?.clientName || "testimonial"}`,
    title: item?.clientCompany
      ? `Trusted by ${item.clientCompany}`
      : "Trusted by our clients",
    text: item?.review || "",
    author: item?.clientName || "Client",
    role: [item?.clientDesignation, item?.clientCompany]
      .filter(Boolean)
      .join(", "),
    image:
      item?.avatar ||
      item?.clientCompanyLogo ||
      "/test-images/default-avtar.png",
    platformLogo: item?.platform?.logo || item?.platformLogo || "",
    ratingValue,
    raw: item,
  };
};

const TestimonialCard = ({ item, onReadMore }) => {
  const rating = Number(item?.ratingValue || 0);
  const displayRating = rating ? `${rating.toFixed(1)} / 5` : "0 / 5";
  return (
    <div
      className="
         border border-[#E4E4E4]
        rounded-xl p-3 md:p-6
        shadow-sm hover:shadow-md transition
        relative overflow-hidden
      "
      style={{
        background:
          "linear-gradient(91.02deg, rgba(246, 248, 254, 0.66) 20.79%, rgba(253, 248, 233, 0.6) 148.26%)",
      }}
    >
      <div className="flex gap-3 items-center justify-between">
        <svg
          width="66"
          height="50"
          viewBox="0 0 66 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <mask
            id="path-1-outside-1_665_1374"
            maskUnits="userSpaceOnUse"
            x="-0.850586"
            y="-0.566414"
            width="67"
            height="51"
            fill="black"
          >
            <rect
              fill="white"
              x="-0.850586"
              y="-0.566414"
              width="67"
              height="51"
            />
            <path d="M30.9916 0.441176L29.0633 10.9093C23.6456 11.3684 19.5134 13.2049 16.6668 16.4188C13.8202 19.6327 12.3969 23.9485 12.3969 29.3662H24.5179V49.3383H0.413711V33.6361C0.413711 25.9228 1.88292 19.6786 4.82134 14.9037C7.75975 10.1288 11.5246 6.59349 16.1159 4.29785C20.799 2.00221 25.7576 0.716655 30.9916 0.441176ZM65.4262 0.441176L63.4978 10.9093C58.0801 11.3684 53.948 13.2049 51.1014 16.4188C48.2548 19.6327 46.8315 23.9485 46.8315 29.3662H58.9525V49.3383H34.8483V33.6361C34.8483 25.9228 36.3175 19.6786 39.2559 14.9037C42.1943 10.1288 45.9592 6.59349 50.5504 4.29785C55.2336 2.00221 60.1921 0.716655 65.4262 0.441176Z" />
          </mask>
          <path
            d="M30.9916 0.441177L31.3989 0.516205L31.494 0L30.9698 0.0275879L30.9916 0.441177ZM29.0633 10.9093L29.0982 11.322L29.4133 11.2953L29.4706 10.9843L29.0633 10.9093ZM16.6668 16.4188L16.3568 16.1442L16.6668 16.4188ZM12.3969 29.3662H11.9828V29.7804H12.3969V29.3662ZM24.5179 29.3662H24.9321V28.9521H24.5179V29.3662ZM24.5179 49.3383V49.7524H24.9321V49.3383H24.5179ZM0.413712 49.3383H-0.000450134V49.7524H0.413712V49.3383ZM4.82134 14.9037L5.17406 15.1208L4.82134 14.9037ZM16.1159 4.29785L15.9336 3.92595L15.9307 3.92741L16.1159 4.29785ZM65.4262 0.441177L65.8335 0.516205L65.9286 0L65.4044 0.0275879L65.4262 0.441177ZM63.4978 10.9093L63.5328 11.322L63.8479 11.2953L63.9052 10.9843L63.4978 10.9093ZM51.1014 16.4188L50.7914 16.1442L51.1014 16.4188ZM46.8315 29.3662H46.4174V29.7804H46.8315V29.3662ZM58.9525 29.3662H59.3666V28.9521H58.9525V29.3662ZM58.9525 49.3383V49.7524H59.3666V49.3383H58.9525ZM34.8483 49.3383H34.4341V49.7524H34.8483V49.3383ZM50.5504 4.29785L50.3681 3.92595L50.3652 3.92741L50.5504 4.29785ZM30.9916 0.441177L30.5843 0.366146L28.656 10.8343L29.0633 10.9093L29.4706 10.9843L31.3989 0.516205L30.9916 0.441177ZM29.0633 10.9093L29.0283 10.4966C23.5341 10.9622 19.2914 12.831 16.3568 16.1442L16.6668 16.4188L16.9769 16.6934C19.7355 13.5789 23.7571 11.7746 29.0982 11.322L29.0633 10.9093ZM16.6668 16.4188L16.3568 16.1442C13.4269 19.4521 11.9828 23.8747 11.9828 29.3662H12.3969H12.8111C12.8111 24.0223 14.2135 19.8133 16.9769 16.6934L16.6668 16.4188ZM12.3969 29.3662V29.7804H24.5179V29.3662V28.9521H12.3969V29.3662ZM24.5179 29.3662H24.1038V49.3383H24.5179H24.9321V29.3662H24.5179ZM24.5179 49.3383V48.9241H0.413712V49.3383V49.7524H24.5179V49.3383ZM0.413712 49.3383H0.827873V33.6361H0.413712H-0.000450134V49.3383H0.413712ZM0.413712 33.6361H0.827873C0.827873 25.9717 2.2882 19.8103 5.17406 15.1208L4.82134 14.9037L4.46861 14.6866C1.47764 19.547 -0.000450134 25.8738 -0.000450134 33.6361H0.413712ZM4.82134 14.9037L5.17406 15.1208C8.07589 10.4053 11.7852 6.92625 16.3011 4.66829L16.1159 4.29785L15.9307 3.92741C11.264 6.26073 7.44362 9.85226 4.46861 14.6866L4.82134 14.9037ZM16.1159 4.29785L16.2982 4.66973C20.9309 2.3988 25.8348 1.12732 31.0134 0.854767L30.9916 0.441177L30.9698 0.0275879C25.6803 0.305984 20.6671 1.60562 15.9336 3.92596L16.1159 4.29785ZM65.4262 0.441177L65.0189 0.366146L63.0905 10.8343L63.4978 10.9093L63.9052 10.9843L65.8335 0.516205L65.4262 0.441177ZM63.4978 10.9093L63.4629 10.4966C57.9686 10.9622 53.7259 12.831 50.7914 16.1442L51.1014 16.4188L51.4114 16.6934C54.17 13.5789 58.1916 11.7746 63.5328 11.322L63.4978 10.9093ZM51.1014 16.4188L50.7914 16.1442C47.8615 19.4521 46.4174 23.8747 46.4174 29.3662H46.8315H47.2457C47.2457 24.0223 48.6481 19.8133 51.4114 16.6934L51.1014 16.4188ZM46.8315 29.3662V29.7804H58.9525V29.3662V28.9521H46.8315V29.3662ZM58.9525 29.3662H58.5383V49.3383H58.9525H59.3666V29.3662H58.9525ZM58.9525 49.3383V48.9241H34.8483V49.3383V49.7524H58.9525V49.3383ZM34.8483 49.3383H35.2624V33.6361H34.8483H34.4341V49.3383H34.8483ZM34.8483 33.6361H35.2624C35.2624 25.9717 36.7228 19.8103 39.6086 15.1208L39.2559 14.9037L38.9032 14.6866C35.9122 19.547 34.4341 25.8738 34.4341 33.6361H34.8483ZM39.2559 14.9037L39.6086 15.1208C42.5105 10.4053 46.2197 6.92625 50.7357 4.66829L50.5504 4.29785L50.3652 3.92741C45.6986 6.26073 41.8782 9.85226 38.9032 14.6866L39.2559 14.9037ZM50.5504 4.29785L50.7327 4.66973C55.3654 2.3988 60.2694 1.12732 65.4479 0.854767L65.4262 0.441177L65.4044 0.0275879C60.1149 0.305984 55.1017 1.60562 50.3682 3.92596L50.5504 4.29785Z"
            fill="#CCCCCC"
            mask="url(#path-1-outside-1_665_1374)"
          />
        </svg>
        <div>
          {item.platformLogo ? (
            <img
              src={item.platformLogo}
              alt="platform logo"
              className="h-8 w-auto object-contain"
            />
          ) : null}
        </div>
      </div>
      {/* Quote Background Icon */}

      <h3 className="text-[24px]! font-medium mt-4">{item.title}</h3>

      <p className="text-gray-600 mt-2 leading-relaxed line-clamp-4">
        {item.text}
      </p>
      <button
        onClick={() => onReadMore(item)}
        className="text-black font-medium underline"
      >
        Read More
      </button>

      {/* Author */}
      <div className="flex gap-2 items-center justify-between mt-4">
        <div className="flex items-center gap-3 mt-0">
          <img
            src={item.image}
            alt={item.author}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <div className="font-semibold text-gray-800">{item.author}</div>
            <div className="text-gray-500 text-sm">{item.role}</div>
          </div>
        </div>
        <div>
          <h6>{displayRating}</h6>
          <div className="flex gap-1 text-yellow-400">
            {Array.from({ length: 5 }).map((_, index) => (
              <FaStar
                key={index}
                className={
                  index < Math.round(rating)
                    ? "text-yellow-400"
                    : "text-gray-200"
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function OurBlog() {
  const [items, setItems] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setError(null);
        setLoading(true);
        const [listRes, featuredRes] = await Promise.all([
          fetch("/api/testimonials?limit=100"),
          fetch("/api/testimonials?featured=true"),
        ]);

        const listData = await listRes.json();
        const featuredData = await featuredRes.json();

        if (!listRes.ok) {
          throw new Error(listData?.error || "Failed to load testimonials");
        }

        if (active) {
          setItems(listData?.testimonials || []);
          setFeatured(
            featuredRes.ok ? featuredData?.testimonial || null : null,
          );
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load testimonials",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  const normalizedItems = useMemo(() => {
    return items.map((item) => normalizeTestimonial(item));
  }, [items]);

  const featuredItem = useMemo(() => {
    if (featured) {
      return normalizeTestimonial(featured);
    }
    return normalizedItems[0] || null;
  }, [featured, normalizedItems]);

  const handleReadMore = (item) => {
    setSelectedTestimonial(item?.raw || item);
    setModalOpen(true);
  };

  return (
    <main className="bg-[#F9F9F9] ">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-[#9FCFF9]/20 via-[#F7EAC5]/30 to-white py-28 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h1 className=" font-bold">Our Testimonial</h1>
        </div>
      </section>

      <section className=" ">
        <div className="max-w-375 mx-auto mt-10 px-6 ">
          <div
            className="bg-[url('/images/testimonialBannerbg.webp')] bg-no-repeat bg-cover py-15 px-10
      relative rounded-xl p-10 border border-[#D9D9D9]/60 bg-white shadow-[0_8px_40px_rgba(0,0,0,0.06)] overflow-hidden"
          >
            {/* bg-gradient-to-br from-[#9FCFF9] via-[#FBEBB9] to-transparent opacity-60 */}
            {/* Gradient Glow Background */}
            <div className="absolute inset-0 rounded-xl pointer-events-none overflow-hidden">
              <div className="absolute inset-0 "></div>
            </div>

            {/* Content */}
            <div className="relative z-10 ">
              {featuredItem ? (
                <div className="flex items-start gap-4">
                  {/* Quote Icon */}
                  <svg
                    width="89"
                    height="67"
                    viewBox="0 0 89 67"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      opacity="0.6"
                      d="M33.5019 66.8555H0V45.198C6.40059e-05 34.7677 1.98583 26.266 6.00488 19.735C10.0025 13.239 15.1362 8.41326 21.4068 5.27789L21.4108 5.27527C27.7713 2.15736 34.5078 0.410855 41.6156 0.0367432L42.3203 0L42.1917 0.694183L39.6013 14.7603L39.5238 15.1776L39.1013 15.2143C31.9241 15.8225 26.5191 18.2465 22.8123 22.4317C19.1956 26.5151 17.3147 31.9873 17.2194 38.9044H33.5019V66.8555ZM79.7733 66.8555H46.2715V45.198C46.2715 34.7677 48.2573 26.266 52.2763 19.735C56.2739 13.239 61.4076 8.41326 67.6783 5.27789L67.6822 5.27527C74.0428 2.15736 80.7793 0.410855 87.887 0.0367432L88.5917 0L88.4631 0.694183L85.8727 14.7603L85.7953 15.1776L85.3727 15.2143C78.1955 15.8225 72.7906 18.2465 69.0837 22.4317C65.467 26.5151 63.5862 31.9873 63.4909 38.9044H79.7733V66.8555Z"
                      fill="#4284F4"
                    />
                  </svg>

                  <div className="flex-1 ">
                    <h3 className="text-[24px]! font-semibold text-gray-800">
                      {featuredItem.title}
                    </h3>

                    <p className="text-[18px]! italic mt-2 leading-tight">
                      {featuredItem.text}
                      {/* <button
                        type="button"
                        onClick={() => handleReadMore(featuredItem)}
                        className="text-blue-600 underline ml-2"
                      >
                        Read More
                      </button> */}
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3 mt-6">
                      <img
                        src={featuredItem.image}
                        alt={featuredItem.author}
                        className="w-12 h-12 border border-2-[#FFFFFF] rounded-full object-cover"
                      />

                      <div>
                        <div className="font-semibold text-gray-800">
                          {featuredItem.author}
                        </div>
                        {featuredItem.role && (
                          <div className="text-gray-500 text-sm">
                            {featuredItem.role}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-gray-600 text-sm">
                  {loading
                    ? "Loading testimonials..."
                    : "No testimonials available yet."}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="max-w-[1500px] mx-auto py-15 px-6">
        {error && <div className="text-red-600 text-sm mb-4">{error}</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {normalizedItems.map((item) => (
            <TestimonialCard
              key={item.id}
              item={item}
              onReadMore={handleReadMore}
            />
          ))}
          {!loading && normalizedItems.length === 0 && !error && (
            <div className="text-gray-600 text-sm">
              No testimonials available.
            </div>
          )}
        </div>
      </section>
      <TestimonialModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        testimonial={selectedTestimonial}
      />
    </main>
  );
}
