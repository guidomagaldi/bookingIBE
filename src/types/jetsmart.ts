export type NavMenuItem = {
  label: string;
  children?: { label: string; href: string }[];
};

export type CarouselSlide = {
  id: string;
  bgImage: string;
  bgImageMobile?: string;
  offerImage?: string;
  offerImageMobile?: string;
  headline?: string;
  subheadline?: string;
  promoCode?: string;
  validity?: string;
  href: string;
};

export type DestinationCard = {
  title: string;
  description?: string;
  image: string;
  href: string;
};

export type ShortcutTile = {
  label: string;
  icon: "groups" | "jetsmart50" | "entertainment" | "about";
  href: string;
};

export type AllianceCard = {
  title: string;
  description: string;
  image: string;
  href: string;
};

export type FaqQuickLink = {
  icon: "checkin" | "pet" | "boardingpass";
  title: string;
  description: string;
  linkLabel: string;
  href: string;
};

export type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
  showVerMas?: boolean;
};

export type PaymentMethod = {
  name: string;
  image: string;
};

export type SocialLink = {
  network: "twitter" | "facebook" | "youtube" | "instagram" | "linkedin";
  href: string;
};
