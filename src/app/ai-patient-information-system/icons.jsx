const patientInfoIcon = (src, size = 80) => {
  const Icon = ({ className }) => (
    <img src={src} alt="" width={size} height={size} className={className} />
  );
  return Icon;
};

export const PatientInfoIcon1 = patientInfoIcon("/images/casestudies/ai-pateint-icon1.svg");
export const PatientInfoIcon2 = patientInfoIcon("/images/casestudies/ai-pateint-icon2.svg");
export const PatientInfoIcon3 = patientInfoIcon("/images/casestudies/ai-pateint-icon3.svg");

