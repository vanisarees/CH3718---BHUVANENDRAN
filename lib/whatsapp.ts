import { business } from "@/data/business";

export function whatsappLink(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const generalEnquiry = whatsappLink(
  "Hello Vani Sarees, I would like to know more about your saree collections.",
);

export function productEnquiry(code: string) {
  return whatsappLink(
    `Hello Vani Sarees, I am interested in saree design D.No ${code} from your Exclusive Uniform Sarees catalogue. Please share availability and details.`,
  );
}

export function collectionEnquiry(name: string) {
  return whatsappLink(
    `Hello Vani Sarees, I would like to see designs from your ${name} collection.`,
  );
}
