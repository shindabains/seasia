const claimsIcon = (src, size = 80) => {
  const Icon = ({ className }) => (
    <img src={src} alt="" width={size} height={size} className={className} />
  );
  return Icon;
};

export const ClaimsIcon1 = claimsIcon("/images/casestudies/claim-icon1.svg");
export const ClaimsIcon2 = claimsIcon("/images/casestudies/claim-icon2.svg");
export const ClaimsIcon3 = claimsIcon("/images/casestudies/claim-icon3.svg");

