export type NavItem = {
  href: string;
  label: string;
  activePrefix?: string;
};

export type FooterColumn = {
  title: string;
  items: Array<{ href: string; label: string }>;
};

/** Primary navigation — mirrors the reference header. */
export const navItems: NavItem[] = [
  { href: "/products", label: "Products" },
  { href: "/developers", label: "Developers" },
  { href: "/customers", label: "Customers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog", activePrefix: "/blog" },
  { href: "/about", label: "About" },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Products",
    items: [
      { href: "/products#payments", label: "Payments" },
      { href: "/products#payouts", label: "Payouts" },
      { href: "/products#fx", label: "FX" },
      { href: "/products#accounts", label: "Accounts" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Developers",
    items: [
      { href: "/developers", label: "Documentation" },
      { href: "/developers#api", label: "API reference" },
      { href: "/developers#webhooks", label: "Webhooks" },
      { href: "/developers#cli", label: "CLI" },
      { href: "/developers#changelog", label: "Changelog" },
    ],
  },
  {
    title: "Company",
    items: [
      { href: "/about", label: "About" },
      { href: "/customers", label: "Customers" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { href: "/legal", label: "Privacy" },
      { href: "/legal#terms", label: "Terms" },
      { href: "/pricing#security", label: "Security" },
    ],
  },
];

export function isCurrentPath(pathname: string, item: NavItem) {
  if (item.href === "/") return pathname === "/";
  const activePrefix = item.activePrefix ?? item.href;
  return pathname === item.href || pathname.startsWith(`${activePrefix}/`);
}
