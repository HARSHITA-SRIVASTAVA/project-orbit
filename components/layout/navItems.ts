export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Engineering", href: "/engineering" },
  { label: "Experience", href: "/experience" },
  { label: "Milestones", href: "/milestones" },
  { label: "Contact", href: "/contact" },
];
