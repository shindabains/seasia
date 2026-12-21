"use client"
import { useEffect } from "react";
import SectionHeader from "../components/dashboard/Title"

// --- Icon Definitions (Lucide-inspired SVGs) ---
const BriefcaseIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    <rect width="20" height="14" x="2" y="6" rx="2"/>
  </svg>
);
const SettingsIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 0-.74 2.8l.17.48a2 2 0 0 1-.41 2.16l-.41.41a2 2 0 0 0 0 2.82l-.41-.41a2 2 0 0 1-.41 2.16l.17.48a2 2 0 0 0 .74 2.8l.43.25a2 2 0 0 1 1 1.73v.18a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 0 .74-2.8l-.17-.48a2 2 0 0 1 .41-2.16l.41-.41a2 2 0 0 0 0-2.82l-.41-.41a2 2 0 0 1-.41-2.16l.17-.48a2 2 0 0 0-.74-2.8l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);
const BrainIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a2 2 0 0 0-2 2v2H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2v4a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4h2a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-4V4a2 2 0 0 0-2-2z"/>
    <path d="M12 2v6"/>
    <path d="M8 8v8"/>
    <path d="M16 8v8"/>
  </svg>
);
const BarChartIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="20" x2="12" y2="10"/>
    <line x1="18" y1="20" x2="18" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="16"/>
    <line x1="3" y1="20" x2="21" y2="20"/>
  </svg>
);

// Map icon names to their corresponding components
const ICON_MAP = {
  briefcase: BriefcaseIcon,
  settings: SettingsIcon,
  brain: BrainIcon,
  'bar-chart': BarChartIcon,
};

// --- Data for the Service List (Using the first 3 items to fit the box better) ---
const servicesData = [
  { id: 1, title: 'Mobile Development', icon: 'briefcase' },
  { id: 2, title: 'Software Development', icon: 'settings' },
  { id: 3, title: 'AI-Powered Testing Solutions', icon: 'brain' },
  { id: 4, title: 'API Development', icon: 'bar-chart' },
];

/**
 * Renders a single service item card (Resized for dashboard box).
 */
const ServiceItem = ({ service }) => {
  const IconComponent = ICON_MAP[service.icon] || BriefcaseIcon;

  return (
    <div className="
      flex items-center 
      px-3 py-1.5 
      bg-white 
      border border-gray-200 
      shadow-sm 
      hover:shadow-md hover:border-blue-400 
      transition duration-300 ease-in-out
      cursor-pointer
      w-full
    "
    >
      
      {/* Icon Circle */}
      <div className="
        flex-shrink-0 
        w-7 h-7
        bg-blue-100 rounded-full 
        flex items-center justify-center 
        mr-2
      ">
        <IconComponent className="w-3 h-3 text-blue-600" />
      </div>

      {/* Title */}
      <span className="text-xs font-semibold text-gray-800 truncate">
        {service.title}
      </span>
    </div>
  );
};

const App = () => {
  useEffect(() => {
    document.body.classList.add('dashboard-page');
    
    return () => {
      document.body.classList.remove('dashboard-page');
    };
  }, []);

  return (
    <div className="flex h-screen w-full p-4 items-center justify-center bg-[#EBEEF6] ">
      <div className="grid h-full w-full grid-cols-12 grid-rows-12 gap-4">
        
        {/* Box 1 (col-span-3 row-span-8) */}
        <div className="col-span-3 row-span-8 bg-white p-4 shadow-lg flex justify-center items-center hidden md:flex">Box 1</div>
        
        {/* Box 2 (col-span-6 row-span-6) */}
        <div className="col-span-6 row-span-6 bg-white p-4 shadow-lg flex justify-center items-center hidden md:flex">Box 2</div>
        
        {/* Box 3 (col-span-3 row-span-4) */}
        <div className="col-span-3 row-span-4 bg-white p-4 shadow-lg flex justify-center items-center hidden md:flex">Box 3</div>
        
        {/* Box 4: Header Only (col-span-3 row-span-4) - First Header */}
        <div className="col-span-3 row-span-4 bg-white p-5 flex flex-col justify-start shadow-lg hidden md:flex"> 	
          <SectionHeader title="Services" buttonText="View More" />
          <div className="space-y-1 mt-3 flex-grow">
            {
              servicesData.slice(0, 4).map((service) => (
                <ServiceItem key={service.id} service={service} />
              ))
            }
          </div>
        </div>
        
        {/* Box 5 (col-span-3 row-span-6) */}
        <div className="col-span-3 row-span-6 bg-white p-4 shadow-lg flex justify-center items-center hidden md:flex">Box 5</div>
        
        {/* Box 6 (col-span-3 row-span-6) */}
        <div className="col-span-3 row-span-6 bg-white p-4 shadow-lg flex justify-center items-center hidden md:flex">Box 6</div>
        
        {/* Box 7: Header + Service List (col-span-3 row-span-4) - Second Header and List */}
        <div className="col-span-3 row-span-4 bg-white px-3 py-2 flex flex-col shadow-lg hidden md:flex">
          <SectionHeader title="Services" buttonText="View More" />
          
          <div className="space-y-1 mt-1 flex-grow">
            {
              servicesData.slice(0, 4).map((service) => (
                <ServiceItem key={service.id} service={service} />
              ))
            }
          </div>
        </div>
        
        {/* Box 8 (col-span-3 row-span-4) */}
        <div className="col-span-3 row-span-4 bg-white p-4 shadow-lg flex justify-center items-center hidden md:flex">Box 8</div>
        
        {/* Mobile view - simplified layout */}
        <div className="col-span-12 row-span-12 flex flex-col gap-4 md:hidden">
          <div className="bg-white p-4 shadow-lg flex justify-center items-center">Box 1</div>
          <div className="bg-white p-4 shadow-lg flex justify-center items-center">Box 2</div>
          <div className="bg-white p-4 shadow-lg flex justify-center items-center">Box 3</div>
          <div className="bg-white px-3 py-2 shadow-lg">
            <SectionHeader title="Services" buttonText="View More" />
            <div className="space-y-1 mt-1">
              {
                servicesData.slice(0, 4).map((service) => (
                  <ServiceItem key={service.id} service={service} />
                ))
              }
            </div>
          </div>
          <div className="bg-white p-4 shadow-lg flex justify-center items-center">Box 5</div>
          <div className="bg-white p-4 shadow-lg flex justify-center items-center">Box 6</div>
          <div className="bg-white px-3 py-2 shadow-lg">
            <SectionHeader title="Services" buttonText="View More" />
            <div className="space-y-1 mt-1">
              {
                servicesData.slice(0, 4).map((service) => (
                  <ServiceItem key={service.id} service={service} />
                ))
              }
            </div>
          </div>
          <div className="bg-white p-4 shadow-lg flex justify-center items-center">Box 8</div>
        </div>
      </div>
    </div>
  );
};

export default App;