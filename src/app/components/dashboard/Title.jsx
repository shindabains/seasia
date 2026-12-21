"use client"

/**
 * Renders a stylized section header with a title and an action button.
 * It's designed to be fully responsive using flexbox and standard Tailwind utilities.
 *
 * @param {string} title - The main title text (e.g., "Services").
 * @param {string} buttonText - The text displayed on the action button (e.g., "View More").
 * @returns {JSX.Element} The SectionHeader component.
 */
const SectionHeader = ({ title = "Section Title", buttonText = "Action Button" }) => {

    // Simple Arrow SVG component (using lucide-react equivalent since we can't import it)
    const ArrowRightIcon = () => (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 8C0 9.58225 0.469192 11.129 1.34824 12.4446C2.22729 13.7602 3.47672 14.7855 4.93853 15.391C6.40034 15.9965 8.00887 16.155 9.56072 15.8463C11.1126 15.5376 12.538 14.7757 13.6569 13.6569C14.7757 12.538 15.5376 11.1126 15.8463 9.56072C16.155 8.00887 15.9965 6.40034 15.391 4.93853C14.7855 3.47672 13.7602 2.22729 12.4446 1.34824C11.129 0.469192 9.58225 0 8 0C5.87897 0.00229405 3.84547 0.845885 2.34568 2.34568C0.845885 3.84547 0.00229405 5.87897 0 8ZM9.69 4.19533L12.0807 6.586C12.2664 6.77172 12.4138 6.99221 12.5143 7.23489C12.6148 7.47756 12.6666 7.73766 12.6666 8.00033C12.6666 8.263 12.6148 8.5231 12.5143 8.76578C12.4138 9.00845 12.2664 9.22894 12.0807 9.41467L9.69 11.8047L9.67333 11.8207C9.61096 11.8842 9.53649 11.9346 9.45431 11.9689C9.37214 12.0032 9.28393 12.0207 9.19489 12.0203C9.10585 12.02 9.01778 12.0018 8.93588 11.9668C8.85399 11.9319 8.77992 11.8809 8.71806 11.8168C8.6562 11.7528 8.6078 11.677 8.57571 11.5939C8.54361 11.5109 8.52849 11.4222 8.53121 11.3332C8.53394 11.2442 8.55447 11.1567 8.59159 11.0757C8.62871 10.9948 8.68166 10.9221 8.74733 10.862L10.9427 8.66667L4 8.67133C3.82319 8.67133 3.65362 8.60109 3.52859 8.47607C3.40357 8.35105 3.33333 8.18148 3.33333 8.00467C3.33333 7.82785 3.40357 7.65829 3.52859 7.53326C3.65362 7.40824 3.82319 7.338 4 7.338L10.942 7.33333L8.74733 5.138C8.68366 5.0765 8.63287 5.00294 8.59793 4.9216C8.56299 4.84027 8.5446 4.75279 8.54383 4.66427C8.54306 4.57575 8.55993 4.48796 8.59345 4.40603C8.62697 4.3241 8.67647 4.24966 8.73907 4.18707C8.80166 4.12447 8.8761 4.07497 8.95803 4.04145C9.03996 4.00793 9.12775 3.99106 9.21627 3.99183C9.30479 3.9926 9.39227 4.01099 9.4736 4.04593C9.55494 4.08087 9.6285 4.13166 9.69 4.19533Z" fill="#337BFF" />
        </svg>

    );

    return (
        <div className="flex justify-between items-center   w-full  mx-auto">

            {/* Title and Underline Accent */}
            <div className="flex items-center space-x-2">
                <div className=" text-xl font-semibold  leading-none">
                    {title}
                </div>
                {/* The small blue underline/accent */}
                <div className="h-1 bg-[#4284F4] w-12 rounded-[4px]"></div>
            </div>

            {/* Button */}
            <button
                // The button has a white background, black border, large rounded corners, 
                // and a smooth transition effect for hover state.
                className="
          flex items-center cursor-pointer justify-center 
          px-5 py-2 
          text-[12px] font-medium 
          bg-white 
          border-1 border-[#000000] rounded-full 
          shadow-lg hover:shadow-xl 
          transition duration-300 ease-in-out
          active:scale-[0.98] gap-2
        "
            >
                {buttonText}
                <ArrowRightIcon />
            </button>

        </div>
    );
};
export default SectionHeader;