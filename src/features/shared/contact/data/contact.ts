import { ShieldCheck } from "../../../../shared/components/ui/icons";

export type ContactFormField = "firstName" | "email" | "subject" | "message";

export type ContactFieldConfig = {
  key: ContactFormField;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "textarea";
  wide?: boolean;
};

export const contactHeading = "How can we help?";

export const contactFields: ContactFieldConfig[] = [
  { key: "firstName", label: "First name", placeholder: "Ada" },
  {
    key: "email",
    label: "Email",
    placeholder: "ada@example.com",
    type: "email",
  },
  {
    key: "subject",
    label: "What do you need help with?",
    placeholder: "The app, privacy, or general support",
  },
  {
    key: "message",
    label: "Message",
    placeholder: "Tell us how we can help",
    type: "textarea",
    wide: true,
  },
];

export const contactInitialValues: Record<ContactFormField, string> = {
  firstName: "",
  email: "",
  subject: "",
  message: "",
};

// Publish a support email and response timeframe once the team confirms them.
export const contactRows = [
  {
    icon: ShieldCheck,
    label:
      "Please don't include sensitive documents or identification numbers in this form. If we need evidence from you, we'll request it securely through the app.",
  },
];

export const contactSocialIcons = [
  {
    icon: "/assets/facebook.svg",
    label: "Facebook",
    color: "#1877F2",
    href: "https://www.facebook.com/profile.php?id=61597247760312",
  },
  {
    icon: "/assets/twitter.svg",
    label: "X",
    color: "#111111",
    href: "https://x.com/Ontiverhq",
  },
  {
    icon: "/assets/instagram.svg",
    label: "Instagram",
    color: "#E1306C",
    href: "https://www.instagram.com/ontiverhq/",
  },
  {
    icon: "/assets/linkedin.svg",
    label: "LinkedIn",
    color: "#0A66C2",
    href: "https://www.linkedin.com/company/ontiverhq",
  },
];
