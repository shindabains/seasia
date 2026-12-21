const mampIcon = (src, size = 80) => {
  const Icon = ({ className }) => (
    <img src={src} alt="" width={size} height={size} className={className} />
  );
  return Icon;
};

export const MampIcon1 = mampIcon("/images/casestudies/member-medical-icon1.svg");
export const MampIcon2 = mampIcon("/images/casestudies/member-medical-icon2.svg");
export const MampIcon3 = mampIcon("/images/casestudies/member-medical-icon3.svg");

