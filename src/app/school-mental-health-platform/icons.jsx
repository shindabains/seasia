const schoolMentalHealthIcon = (src, size = 80) => {
  const Icon = ({ className }) => (
    <img src={src} alt="" width={size} height={size} className={className} />
  );
  return Icon;
};

export const SchoolMentalHealthIcon1 = schoolMentalHealthIcon("/images/casestudies/mental-health-icon1.svg");
export const SchoolMentalHealthIcon2 = schoolMentalHealthIcon("/images/casestudies/mental-health-icon2.svg");
export const SchoolMentalHealthIcon3 = schoolMentalHealthIcon("/images/casestudies/mental-health-icon3.svg");
export const SchoolMentalHealthIcon4 = schoolMentalHealthIcon("/images/casestudies/mental-health-icon18.svg");
