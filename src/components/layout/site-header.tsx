"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BrandLockup } from "@/components/brand/brand-lockup";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { isMenu, navigation, type NavGroup, type NavLink, type NavMenu } from "@/config/navigation";
import { siteConfig, startAction } from "@/config/site";
import { cn } from "@/lib/utils";

/** A menu link: in-site links use Link, outside ones open in a new tab. */
function MenuLink({ link, onNavigate, compact = false }: { link: NavLink; onNavigate: () => void; compact?: boolean }) {
  const Icon = link.icon;
  const body = (
    <>
      {Icon && <Icon size={16} strokeWidth={1.5} className="shrink-0 text-ink-3 transition-colors duration-150 group-hover:text-ink-2" aria-hidden="true" />}
      <span className="min-w-0 flex-1 leading-5">{link.label}</span>
      {link.note && !compact && <span className="shrink-0 font-mono text-[11px] text-ink-3">{link.note}</span>}
      {link.external && <ArrowUpRight size={14} strokeWidth={1.5} className="shrink-0 text-ink-3" aria-hidden="true" />}
    </>
  );
  const className = "group -mx-2 flex min-h-10 items-center gap-3 rounded-md px-2 py-2 text-sm text-ink transition-colors duration-150 hover:bg-raised";
  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" onClick={onNavigate} className={className}>{body}</a>
  ) : (
    <Link href={link.href} onClick={onNavigate} className={className}>{body}</Link>
  );
}

function Group({ group, onNavigate }: { group: NavGroup; onNavigate: () => void }) {
  return (
    <div>
      <p className="mb-2 text-[13px] font-medium text-ink-3">{group.title}</p>
      <ul>
        {group.links.map((link) => <li key={link.href + link.label}><MenuLink link={link} onNavigate={onNavigate} /></li>)}
      </ul>
    </div>
  );
}

function MenuPanel({ menu, onNavigate }: { menu: NavMenu; onNavigate: () => void }) {
  return (
    <div className="mx-auto max-w-310 px-8">
      <div className={cn("grid gap-10 py-8", menu.feature ? "grid-cols-12" : "grid-cols-3")}>
        <div className={cn("grid grid-cols-3 gap-10", menu.feature ? "col-span-9" : "col-span-3")}>
          {menu.columns.map((column, index) => (
            <div key={index} className="space-y-7">
              {column.map((group) => <Group key={group.title} group={group} onNavigate={onNavigate} />)}
            </div>
          ))}
        </div>
        {menu.feature && (
          <Link href={menu.feature.href} onClick={onNavigate} className="group col-span-3 self-start rounded-2xl border border-line bg-card p-4 transition-colors duration-150 hover:border-line-strong">
            <span className="relative block aspect-video overflow-hidden rounded-xl">
              <Image src={menu.feature.image} alt="" fill sizes="280px" className="object-cover" />
            </span>
            <span className="mt-4 block text-[15px] font-medium text-ink">{menu.feature.title}</span>
            <span className="mt-1 block text-sm leading-5 text-ink-2">{menu.feature.text}</span>
          </Link>
        )}
      </div>
      {menu.footer && (
        <ul className="flex flex-wrap gap-x-12 gap-y-4 border-t border-line py-5">
          {menu.footer.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={onNavigate} className="group block">
                <span className="flex items-center gap-1.5 text-sm font-medium text-ink transition-colors duration-150 group-hover:text-accent">
                  {link.label}
                  <ArrowUpRight size={14} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
                </span>
                {link.note && <span className="mt-0.5 block text-xs text-ink-3">{link.note}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Each menu remembers the page it was opened on, so going to another page (a link, back or forward) closes it.
  const [openOn, setOpenOn] = useState<{ id: string; path: string } | null>(null);
  const [mobileOpenOn, setMobileOpenOn] = useState<string | null>(null);
  const open = openOn?.path === pathname ? openOn.id : null;
  const mobileOpen = mobileOpenOn === pathname;
  const [scrolled, setScrolled] = useState(false);
  const overFilm = overlay && !scrolled && !open && !mobileOpen;

  useEffect(() => {
    if (!overlay) return;
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [overlay]);

  const setOpen = (id: string) => setOpenOn({ id, path: pathname });

  const cancelClose = () => { if (closeTimer.current) clearTimeout(closeTimer.current); };
  const close = useCallback(() => { cancelClose(); setOpenOn(null); }, []);
  const closeSoon = () => { cancelClose(); closeTimer.current = setTimeout(() => setOpenOn(null), 140); };
  const closeAll = useCallback(() => { close(); setMobileOpenOn(null); }, [close]);

  // Escape closes and hands focus back to the menu's button; a click anywhere outside the header closes too.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const trigger = document.getElementById(`nav-trigger-${open}`);
      close();
      trigger?.focus();
    };
    const onPointer = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) close(); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onPointer); };
  }, [open, close]);

  // While the phone menu is open the page behind it does not scroll.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [mobileOpen]);

  const active = navigation.find((item) => item.id === open);

  return (
    <header
      ref={header}
      onPointerLeave={(event) => event.pointerType === "mouse" && closeSoon()}
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-200",
        overlay && "-mb-[65px]",
        overFilm ? "border-transparent [--ink:#fff] [--ink-2:#f5f5f5] [--raised:#ffffff26]" : "border-line bg-page/90 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-16 max-w-310 items-center justify-between gap-6 px-4 sm:px-8">
        <BrandLockup inverse={overFilm} />
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.id}>
                {isMenu(item) ? (
                  <button
                    type="button"
                    id={`nav-trigger-${item.id}`}
                    aria-expanded={open === item.id}
                    aria-controls={`nav-menu-${item.id}`}
                    onClick={() => (open === item.id ? close() : setOpen(item.id))}
                    onPointerEnter={(event) => { if (event.pointerType === "mouse") { cancelClose(); setOpen(item.id); } }}
                    className={cn("flex items-center gap-1 rounded-md px-3 py-2 text-sm transition-colors duration-150 hover:text-ink", open === item.id ? "text-ink" : "text-ink-2")}
                  >
                    {item.label}
                    <ChevronDown size={14} strokeWidth={1.5} aria-hidden="true" className={cn("transition-transform duration-200 ease-standard", open === item.id && "rotate-180")} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    onPointerEnter={(event) => event.pointerType === "mouse" && closeSoon()}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn("block rounded-md px-3 py-2 text-sm transition-colors duration-150 hover:text-ink", pathname === item.href ? "text-ink" : "text-ink-2")}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link href={siteConfig.merchantLoginUrl} className="rounded-md px-3 py-2 text-sm text-ink-2 transition-colors duration-150 hover:text-ink">Merchant login</Link>
          <Link href={startAction.href} className={cn(buttonVariants({ size: "sm" }), overFilm && "rounded-full bg-white text-black hover:bg-white/90")}>{startAction.label}</Link>
        </div>
        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpenOn(mobileOpen ? null : pathname)}
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          {mobileOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
        </div>
      </div>

      {active && isMenu(active) && (
        <div
          id={`nav-menu-${active.id}`}
          role="region"
          aria-labelledby={`nav-trigger-${active.id}`}
          onPointerEnter={cancelClose}
          className="absolute inset-x-0 top-full hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line-strong bg-page shadow-[var(--shadow-float)] animate-[rise_200ms_var(--ease-standard)] lg:block"
        >
          <MenuPanel menu={active} onNavigate={close} />
        </div>
      )}

      {mobileOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-page px-4 pb-8 pt-2 lg:hidden">
          <ul className="mx-auto max-w-310">
            {navigation.map((item) => (
              <li key={item.id} className="border-b border-line">
                {isMenu(item) ? (
                  <details className="group/details">
                    <summary className="flex h-14 cursor-pointer list-none items-center justify-between text-base text-ink [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <ChevronDown size={18} strokeWidth={1.5} className="text-ink-3 transition-transform duration-200 group-open/details:rotate-180" aria-hidden="true" />
                    </summary>
                    <div className="space-y-6 pb-6 pl-2">
                      {item.columns.flat().map((group) => (
                        <div key={group.title}>
                          <p className="mb-1 text-[13px] font-medium text-ink-3">{group.title}</p>
                          <ul>
                            {group.links.map((link) => <li key={link.href + link.label}><MenuLink link={link} onNavigate={closeAll} compact /></li>)}
                          </ul>
                        </div>
                      ))}
                      {item.footer && (
                        <ul className="border-t border-line pt-3">
                          {item.footer.map((link) => <li key={link.href}><MenuLink link={link} onNavigate={closeAll} compact /></li>)}
                        </ul>
                      )}
                    </div>
                  </details>
                ) : (
                  <Link href={item.href} onClick={closeAll} className="flex h-14 items-center text-base text-ink">{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-6 grid max-w-310 grid-cols-2 gap-2">
            <Link href={siteConfig.merchantLoginUrl} className={buttonVariants({ variant: "secondary" })}>Merchant login</Link>
            <Link href={startAction.href} onClick={closeAll} className={buttonVariants()}>{startAction.label}</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
