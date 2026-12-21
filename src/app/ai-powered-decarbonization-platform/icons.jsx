const decarbonizationIcon = (src, size = 64) => {
  const Icon = ({ className }) => (
    <img src={src} alt="" width={size} height={size} className={className} />
  );
  return Icon;
};

export const DecarbonizationIcon1 = decarbonizationIcon("/images/casestudies/greensite-icon1.svg");
export const DecarbonizationIcon2 = decarbonizationIcon("/images/casestudies/greensite-icon2.svg");
export const DecarbonizationIcon3 = decarbonizationIcon("/images/casestudies/greensite-icon3.svg");
export const DecarbonizationIcon4 = decarbonizationIcon("/images/casestudies/greensite-icon4.svg");
export const DecarbonizationIcon5 = decarbonizationIcon("/images/casestudies/greensite-icon5.svg");
export const DecarbonizationIcon6 = decarbonizationIcon("/images/casestudies/greensite-icon6.svg");
export const DecarbonizationIcon7 = decarbonizationIcon("/images/casestudies/greensite-icon7.svg");
