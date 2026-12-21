const dtcbtIcon = (src, size = 80) => {
  const Icon = ({ className }) => (
    <img src={src} alt="" width={size} height={size} className={className} />
  );
  return Icon;
};

export const DtcbtIcon1 = dtcbtIcon("/images/casestudies/therapeutic-icon1.svg");
export const DtcbtIcon2 = dtcbtIcon("/images/casestudies/therapeutic-icon2.svg");
export const DtcbtIcon3 = dtcbtIcon("/images/casestudies/therapeutic-icon3.svg");

