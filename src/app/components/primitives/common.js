  export const sectionWrapperBack = {
  base: "bg-[url('/images/frameback.webp')] bg-cover bg-center h-screen",
};

export const gradientText = {
  base: "relative bg-[linear-gradient(90deg,#ff4db8_0%,#f4b242_30%,#4284f4_65%,#1fd8d8_100%)] bg-clip-text text-transparent  drop-shadow-lg",
  shadow:
    "absolute inset-0 bg-[linear-gradient(90deg,#ff4db8_0%,#f4b242_30%,#4284f4_65%,#1fd8d8_100%)] blur-2xl opacity-30",
};


export const spacer =  {
  base: "h-[50px] 2xl:h-[100px]",
} ;
 
const spans = {
  1: "col-span-12 xl:col-span-1",
  2: "col-span-12 xl:col-span-2",
  3: "col-span-12 xl:col-span-3",
  4: "col-span-12 xl:col-span-4",
  5: "col-span-12 xl:col-span-5",
  6: "col-span-12 xl:col-span-6",
  7: "col-span-12 xl:col-span-7",
  8: "col-span-12 xl:col-span-8",
  9: "col-span-12 xl:col-span-9",
  10: "col-span-12 xl:col-span-10",
  11: "col-span-12 xl:col-span-11",
  12: "col-span-12 xl:col-span-12",
};


export const grid = {
  base: "grid grid-cols-12 gap-0",
  span: (count) => spans[count] || spans[12], // default to full width if not found
};
// use case

// <div className={grid.base}>
//   <div className={`${grid.span(7)} bg-blue-200`}>7 Columns on desktop</div>
//   <div className={`${grid.span(5)} bg-green-200`}>5 Columns on desktop</div>
// </div>

export const bannerBack = {
  base: "bg-[url('/images/herosection.webp')] bg-cover bg-center  py-[50px] 2xl:py-[150px] px-2 2xl:px-0",
};
export const bannerBack2 = {
  base: "container",
};

// export const flexGrid = {
//   base: "grid  gap-x-[48px] gap-y-[48px] justify-center items-stretch [grid-template-columns:repeat(3,1fr)]",
//   item: "bg-[#0B3570] p-6 w-full [&:nth-child(2)]:bg-[#337BFF]",
// };
export const flexGrid = {
  base:"flex flex-wrap items-stretch justify-center gap-[30px]",
  item:"w-full xl:w-[calc(33.3%-30px)] p-8"
} 
export const flexGridKey = {
  base: "flex flex-wrap items-stretch justify-center gap-6",
  item: "w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)] p-6"
}
export const corevalue = {
  base: "grid md:grid-cols-2 lg:grid-cols-3 gap-6 ",
  item: "w-full p-6",
};
export const corevalue2 = {
  base: "flex 2xl:flex-nowrap flex-wrap justify-center gap-6 ",
  item: "w-full p-10",
};
export const challenges = {
 base: "grid grid-cols-1 lg:grid-cols-3 gap-10 ",
};

export const deliveryGrid = {
  
  base: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6",
};
export const TrustedExcellence = {
  base: "px-[46px] 2xl:pt-[70px] pt-[50px] 2xl:pb-[70px] pb-[50px] pl-[35px]  bg-white/40 backdrop-blur-[15px] shadow-sm",
  items: "!font-[600]  xl:border-r border-[#CDCDCD] whitespace-normal  sm:px-10 flex-1 text-center  flex items-center sm:justify-center last:border-0"
};



export const ProvedChips = {
  baseWrap:"ps-[100px] 2xl:ps-[100px] mt-10 xl:mt-[0] relative before:content-[''] before:absolute before:left-0 before:top-0 before:w-[0px] xl:before:w-[1px] before:h-full before:bg-[#337BFF] counter-wrap ", 
base: "border-b border-[#434343] py-[25px] 2xl:py-[50px] flex flex-col gap-y-4 first:pt-0 last:border-b-0  ",

  itemCount:"relative counter-item before:content-[''] before:absolute before:left-[-60px] 2xl:before:left-[-120px] before:top-[15px] before:-translate-y-1/2 before:rounded-full before:w-[42px] before:h-[42px] before:bg-[#337BFF]",
  itemsChips: "list-disc"
};
export const Industrieschips = {
  baseWrap:"ps-[100px] 2xl:ps-[100px] mt-10 xl:mt-[0] relative before:content-[''] before:absolute before:left-0 before:top-0 before:w-[0px] xl:before:w-[1px] before:h-full before:bg-[#337BFF] counter-wrap py-10  ", 
base: "border-b border-[#434343] py-[25px] 2xl:py-[50px] flex flex-col gap-y-4 first:pt-0 last:border-b-0 last:pb-0 ",


  itemCount:"relative counter-item before:content-[''] before:absolute before:left-[-80px] xl:before:left-[-120px] before:top-[15px] before:-translate-y-1/2 before:rounded-full before:w-[42px] before:h-[42px] before:bg-[#337BFF]",
  itemsChips: ""
};
export const Bulleted = {
  baseWrap:"ps-[100px] 2xl:ps-[100px] mt-10 xl:mt-[0] relative before:content-[''] before:absolute before:left-0 before:top-0 before:w-[0px] xl:before:w-[1px] before:h-full before:bg-[#337BFF] counter-wrap py-10  ", 
base: "border-b border-[#434343] py-[25px] 2xl:py-[50px] flex flex-col gap-y-4 first:pt-0 last:border-b-0 last:pb-0 ",


  itemCount:"relative counter-item before:content-[''] before:absolute before:left-[-80px] xl:before:left-[-120px] before:top-[15px] before:-translate-y-1/2 before:rounded-full before:w-[42px] before:h-[42px] before:bg-[#337BFF]",
  itemsChips: ""
};
export const ProvenResults = {
  base:"px-[30px] sm:px-[50px] py-[50px] bg-white flex flex-col flex-1 md:last:ps-[100px] ",
  scale:"xl:scale-[1.15]  bg-white/10 shadow-[0_4px_54px_0_rgba(0,0,0,0.05)] backdrop-blur-[7.5px]",
};
export const Feature = {
  base:"lg:p-[50px] p-[30px] flex flex-col flex-1 md:last:ps-[100px] ",
  scale:"xl:scale-[1.15]  bg-white/10 shadow-[0_4px_54px_0_rgba(0,0,0,0.05)] backdrop-blur-[7.5px]",
};
export const Provenbullets = {
  base:"p-[50px] bg-white flex flex-col flex-1 last:ps-[50px] md:last:ps-[100px] ",
  scale:"xl:scale-[1.15]  bg-white/10 shadow-[0_4px_54px_0_rgba(0,0,0,0.05)] backdrop-blur-[7.5px]",
};
export const Footer = {
  base: " sm:bg-[url('/images/footer.webp')] bg-no-repeat bg-[#1B1B1B] text-white pt-12 pb-20 md:pb-0",
};