const mheiIcon = (src, size = 80) => {
  const Icon = ({ className }) => (
    <img src={src} alt="" width={size} height={size} className={className} />
  );
  return Icon;
};

export const MheiIcon1 = mheiIcon("/images/casestudies/medication-icon1.svg");
export const MheiIcon2 = mheiIcon("/images/casestudies/medication-icon2.svg");
export const MheiIcon3 = mheiIcon("/images/casestudies/medication-icon3.svg");

