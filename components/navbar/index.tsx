import Link from "next/link";

const navItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Products",
    href: "/products",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  return (
    <div className="w-full h-16 bg-zinc-500">
      <nav className="w-full h-full max-w-3xl mx-auto flex items-center justify-between font-bold ">
        {navItems.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            className="hover:text-zinc-400"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
