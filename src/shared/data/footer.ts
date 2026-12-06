export type FooterGroup = {
  category: string;
  list: FooterLink[];
};

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterIcon = {
  icon: string;
  alt: string;
  href: string;
};

export const enterpriseFooterGroups: FooterGroup[] = [
  {
    category: "Product",
    list: [
      { label: "Features", href: "/enterprise/platform" },
      { label: "Pricing", href: "/enterprise/pricing" },
      { label: "Developers", href: "https://docs.ontiver.com/", external: true },
      { label: "Security & Trust", href: "/enterprise/security" },
      { label: "Use Cases", href: "/enterprise/use-cases" },
    ],
  },
  {
    category: "Use Cases",
    list: [
      { label: "Fintechs", href: "/enterprise/use-cases/fintechs" },
      { label: "Lenders", href: "/enterprise/use-cases/digital-lenders" },
      { label: "Marketplaces", href: "/enterprise/use-cases/marketplaces" },
      { label: "HR Platforms", href: "/enterprise/use-cases/hr-platforms" },
      { label: "Logistics & Delivery", href: "/enterprise/use-cases/logistics-delivery" },
      { label: "Schools", href: "/enterprise/use-cases/schools" },
    ],
  },
  {
    category: "Company",
    list: [
      // { label: "About", href: "/about" },
      { label: "Resources", href: "/enterprise/resources" },
      { label: "Blog", href: "/blogs" },
      { label: "Contact", href: "/enterprise/contact" },
      { label: "Support", href: "/enterprise/support" },
      // { label: "Careers", href: "/careers" },
    ],
  },
  {
    category: "Legal",
    list: [
      { label: "Legal Centre", href: "/legal" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Account Deletion", href: "/account-deletion" },
    ],
  },
];

export const individualFooterGroups: FooterGroup[] = [
  {
    category: "For Individuals",
    list: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Identity Benefits", href: "/identity" },
      { label: "Where It Helps", href: "/use-cases" },
      { label: "Security & Privacy", href: "/security" },
    ],
  },
  {
    category: "Resources",
    list: [
      { label: "Resources", href: "/resources" },
      { label: "Blog", href: "/blogs" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    category: "Company",
    list: [
      { label: "Enterprise", href: "/enterprise" },
      { label: "Contact", href: "/contact" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    category: "Legal",
    list: [
      { label: "Legal Centre", href: "/legal" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Account Deletion", href: "/account-deletion" },
    ],
  },
];

export const footerGroups = individualFooterGroups;

export const footerIcons: FooterIcon[] = [
  {
    icon: "/assets/facebook.svg",
    alt: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597247760312",
  },
  {
    icon: "/assets/twitter.svg",
    alt: "X",
    href: "https://x.com/Ontiverhq",
  },
  {
    icon: "/assets/instagram.svg",
    alt: "Instagram",
    href: "https://www.instagram.com/ontiverhq/",
  },
  {
    icon: "/assets/linkedin.svg",
    alt: "LinkedIn",
    href: "https://www.linkedin.com/company/ontiverhq",
  },
];
