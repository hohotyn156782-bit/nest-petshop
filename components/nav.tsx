"use client";

import { useEffect, useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "./cart-store";
import { cn } from "@/lib/cn";

const links = [
  { href: "#shop", label: "Магазин" },
  { href: "#categories", label: "Категории" },
  { href: "#services", label: "Сервисы" },
  { href: "#journal", label: "Журнал" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 16); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
        scrolled
          ? "border-forest/15 bg-bone/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 lg:px-8">
        <a href="#top" className="flex items-baseline gap-3">
          <span className="font-display text-2xl font-bold leading-none tracking-tight">
            NEST
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50 sm:inline">
            est. 2018 / Moscow
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative font-mono text-[11px] uppercase tracking-[0.18em] text-forest/70 transition-colors hover:text-terra"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-terra transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Корзина (${count})`}
            className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-forest hover:text-terra"
          >
            <ShoppingBag size={16} />
            <span className="hidden sm:inline">Сумка</span>
            <span className="num-circle min-w-5 rounded-full border border-current px-1.5 text-center">
              {count.toString().padStart(2, "0")}
            </span>
          </button>
          <button
            type="button"
            aria-label="Меню"
            onClick={() => setMenu((v) => !v)}
            className="grid h-10 w-10 place-items-center border border-forest/20 lg:hidden"
          >
            {menu ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="border-t border-forest/15 bg-bone lg:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenu(false)}
              className="block border-b border-forest/10 px-5 py-4 font-mono text-xs uppercase tracking-widest hover:bg-bone-2"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
