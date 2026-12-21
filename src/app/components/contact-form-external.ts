export const EXTERNAL_CONTACT_API_URL =
  "https://stgps.appsndevs.com/hrs/public/api/ContactUs";

export interface ExternalContactFormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ExternalContactPayload {
  name: string;
  email: string;
  phone_number: string;
  company_name: string;
  contacted_website: string;
  message: string;
}

export function buildExternalContactPayload(
  values: ExternalContactFormValues,
): ExternalContactPayload {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    phone_number: values.phone.trim(),
    company_name: "",
    contacted_website: "Seasia",
    message: values.message.trim(),
  };
}
