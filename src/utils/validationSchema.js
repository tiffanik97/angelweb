import * as Yup from "yup";

// Yup validation schema for contact form
export const contactFormValidationSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .matches(/^[a-zA-Z\s'-]+$/, "Name should only contain letters")
    .trim(),
  email: Yup.string()
    .required("Corporate email is required")
    .email("Please enter a valid email address")
    .test(
      "has-tld",
      "Please enter a valid email address (e.g., name@company.com)",
      (value) => {
        if (!value) return false;
        const v = String(value).trim();
        const at = v.lastIndexOf("@");
        if (at <= 0 || at === v.length - 1) return false;
        const domain = v.slice(at + 1);
        // disallow domains without a dot and require 2+ char TLD
        if (!domain.includes(".")) return false;
        const last = domain.lastIndexOf(".");
        const tld = domain.slice(last + 1);
        return tld.length >= 2;
      }
    )
    .test("is-corporate", "Please use a corporate email address", (value) => {
      if (!value) return false;
      const freeProviders = [
        "@gmail.com",
        "@yahoo.com",
        "@hotmail.com",
        "@outlook.com",
        "@live.com",
        "@icloud.com",
        "@aol.com",
        "@protonmail.com",
        "@mail.com",
        "@ymail.com",
        "@gmx.com",
      ];
      return !freeProviders.some((provider) =>
        value.toLowerCase().endsWith(provider)
      );
    })
    .trim(),
  company: Yup.string()
    .required("Company name is required")
    .matches(/^[a-zA-Z\s'&.,()-]+$/, "Company name should only contain letters")
    .trim(),
  mobile: Yup.string()
    .required("Mobile number is required")
    .test(
      "is-sg-mobile",
      "Please enter a valid Singapore mobile number (8 digits starting with 6, 8, or 9)",
      (value) => {
        if (!value) return false;
        const cleaned = value.replace(/\s+/g, "");
        return /^[689]\d{7}$/.test(cleaned);
      }
    ),
  newsletter: Yup.boolean(),
});
