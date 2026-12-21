const aestheticIcon = (src, size = 80) => {
  const Icon = ({ className }) => (
    <img src={src} alt="" width={size} height={size} className={className} />
  );
  return Icon;
};

export const AestheticIcon1 = aestheticIcon("/images/casestudies/apms-icon1.svg");
export const AestheticIcon2 = aestheticIcon("/images/casestudies/apms-icon2.svg");
export const AestheticIcon3 = aestheticIcon("/images/casestudies/apms-icon3.svg");

