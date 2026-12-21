const mdstIcon = (src, size = 80) => {
  const Icon = ({ className }) => (
    <img src={src} alt="" width={size} height={size} className={className} />
  );
  return Icon;
};

export const MdstIcon1 = mdstIcon("/images/casestudies/medical-device-icon1.svg");
export const MdstIcon2 = mdstIcon("/images/casestudies/medical-device-icon2.svg");
export const MdstIcon3 = mdstIcon("/images/casestudies/medical-device-icon3.svg");
export const MdstIcon4 = mdstIcon("/images/casestudies/medical-device-icon4.svg");

