 "use client";
 
 import Image from "next/image";
 import Link from "next/link";
 import { X } from "lucide-react";
 import { useEffect } from "react";
 import { FaStar } from "@/lib/icons";
 
 export interface TestimonialModalData {
   _id?: string;
   clientName?: string;
   clientDesignation?: string;
   clientCompany?: string;
   clientCompanyLogo?: string;
   rating?: number;
   review?: string;
   projectLink?: string;
   hasProjectLink?: boolean;
   avatar?: string;
   platform?: {
     name?: string;
     logo?: string;
   } | null;
   platformLogo?: string | null;
   createdAt?: string | Date;
 }
 
 interface TestimonialModalProps {
   open: boolean;
   onClose: () => void;
   testimonial?: TestimonialModalData | null;
 }
 
 export default function TestimonialModal({
   open,
   onClose,
   testimonial,
 }: TestimonialModalProps) {
   useEffect(() => {
     if (!open) return;
     const handleKeyDown = (event: KeyboardEvent) => {
       if (event.key === "Escape") {
         onClose();
       }
     };
     window.addEventListener("keydown", handleKeyDown);
     return () => {
       window.removeEventListener("keydown", handleKeyDown);
     };
   }, [open, onClose]);
 
   if (!open || !testimonial) return null;
 
   const ratingValue = Number(testimonial.rating || 0);
   const platformLogo =
     testimonial.platform?.logo || testimonial.platformLogo || "";
   const clientAvatarTrimmed = testimonial.avatar?.trim() || "";
   const hasClientAvatar = Boolean(clientAvatarTrimmed);
   const companyLogoSrc = testimonial.clientCompanyLogo?.trim() || "";
   const displayName = testimonial.clientName || "Client";
   const displayRole = [testimonial.clientDesignation, testimonial.clientCompany]
     .filter(Boolean)
     .join(", ");
   const formattedDate = testimonial.createdAt
     ? new Date(testimonial.createdAt).toLocaleDateString("en-US", {
         year: "numeric",
         month: "long",
         day: "numeric",
       })
     : null;
 
   return (
     <div
       className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
       onClick={onClose}
       role="dialog"
       aria-modal="true"
       aria-label="Testimonial details"
     >
       <div
         className="bg-white 2xl:max-w-5xl lg:max-w-3xl 2xl:p-10 lg:p-6 p-4 w-full relative shadow-xl overflow-y-auto max-h-[90vh]"
         onClick={(event) => event.stopPropagation()}
       >
         <button
           onClick={onClose}
           className="absolute 2xl:top-3 top-2 right-3 text-gray-600 hover:text-black text-2xl"
           aria-label="Close"
         >
           <X className="h-5 w-5" />
         </button>
 
         <div className="flex items-center justify-between gap-4 mt-2">
           {platformLogo ? (
             <Image
               src={platformLogo}
               alt={testimonial.platform?.name || "platform logo"}
               width={140}
               height={40}
               className="object-contain"
               unoptimized
             />
           ) : (
             <div className="text-sm text-gray-500">Client feedback</div>
           )}
           {formattedDate && (
             <p className="mt-0 2xl:text-[22px] lg:text-[18px] text-[16px] text-[#191F24] leading-relaxed">
               {formattedDate}
             </p>
           )}
         </div>
 
         <div className="flex justify-center mx-auto mt-4">
           <div className="shadow-xl bg-white w-full 2xl:p-5 p-4 rounded-xl flex flex-col gap-4 border border-gray-100">
             <h5 className="text-black font-semibold">Client feedback</h5>
             <div className="flex flex-row items-center justify-between gap-4 w-full">
               <div className="flex gap-2 items-center min-w-0">
                 <div className="flex gap-1 text-yellow-400 shrink-0">
                   {Array.from({ length: 5 }).map((_, index) => (
                     <FaStar
                       key={index}
                       className={
                         index < Math.round(ratingValue)
                           ? "text-yellow-400"
                           : "text-gray-200"
                       }
                     />
                   ))}
                 </div>
                 <h6 className="shrink-0">{ratingValue.toFixed(1)} / 5</h6>
               </div>
               {hasClientAvatar ? (
                 <div className="shrink-0 relative -top-12">
                   <Image
                    src={companyLogoSrc}
                    
                     alt={displayName}
                     width={72}
                     height={72}
                     className="w-16 h-16 md:w-[72px] md:h-[72px] rounded-full object-cover border border-gray-100 "
                     unoptimized
                   />
                 </div>
               ) : null}
             </div>
             <p className="text-black text-base whitespace-pre-line">
               {testimonial.review || "No review available."}
             </p>
           </div>
         </div>
 
         <div className="2xl:my-12 my-6">
           <h5 className="text-[22px] font-medium text-[#191F24]">
             {testimonial.clientCompany
               ? `Trusted by ${testimonial.clientCompany}`
               : "Trusted by our clients"}
           </h5>
         </div>
 
         <div className="mt-4 flex gap-3 items-center justify-between flex-wrap">
           <div className="flex gap-3 items-center">
             {companyLogoSrc ? (
               <Image
               src={clientAvatarTrimmed}
                 alt={testimonial.clientCompany || "Company logo"}
                 width={56}
                 height={56}
                 className="w-12 h-12 rounded-full object-fill bg-white border border-gray-100 "
                 unoptimized
               />
             ) : null}
             <div className="flex flex-col">
               <p className="text-[#191F24] font-bold">{displayName}</p>
               {displayRole && (
                 <p className="text-gray-500 text-sm">{displayRole}</p>
               )}
             </div>
           </div>
           {testimonial.hasProjectLink && testimonial.projectLink && (
             <Link
               href={testimonial.projectLink}
               className="text-[#4284F4] text-[16px] font-bold"
             >
               Check the project
             </Link>
           )}
         </div>
       </div>
     </div>
   );
 }
