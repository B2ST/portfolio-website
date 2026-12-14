export const BRAND = "Morning Swell";
export const BRAND_SHORT = "Morning Swell";

export const EMAIL = "108.arnav@gmail.com";
export const PHONE_DISPLAY = "0424 182 363";
export const PHONE_TEL = "+61424182363";
export const LINKEDIN = "https://linkedin.com/in/arnav-singh-a91528137";

// Every "get a quote" action goes to the form in the contact section.
export const QUOTE_HREF = "#contact";

// Free key from https://web3forms.com, set as WEB3FORMS_KEY in Vercel.
// Without it, the form falls back to opening a pre-filled email.
export const WEB3FORMS_KEY = (import.meta.env.WEB3FORMS_KEY ||
  import.meta.env.VITE_WEB3FORMS_KEY) as string | undefined;
