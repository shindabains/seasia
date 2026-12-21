const telehealthIcon = (src, size = 80) => {
  const Icon = ({ className }) => (
    <img src={src} alt="" width={size} height={size} className={className} />
  );
  return Icon;
};

export const TelehealthIcon1 = telehealthIcon("/images/casestudies/telehealth-icon1.svg");
export const TelehealthIcon2 = telehealthIcon("/images/casestudies/telehealth-icon2.svg");
export const TelehealthIcon3 = telehealthIcon("/images/casestudies/telehealth-icon3.svg");
