"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CtaLink } from "@/components/site/cta-link";

const NAV_ITEMS = [
  { label: "ระบบดูแล", href: "#care" },
  { label: "แพ็กเกจ", href: "#courses" },
  { label: "โปรโมชั่น", href: "#promo" },
  { label: "ประวัติ", href: "#about" },
  { label: "ติดต่อ", href: "#contact" },
] as const;

const FOCUS_ON_LIGHT =
  "focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-secondary-foreground";

export function Header() {
  const [open, setOpen] = React.useState(false);
  const menuTriggerRef = React.useRef<HTMLButtonElement>(null);
  const pendingHashRef = React.useRef<string | null>(null);

  function handleMobileLinkClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    event.preventDefault();
    pendingHashRef.current = href;
    setOpen(false);
  }

  function handleOpenChangeComplete(nextOpen: boolean) {
    if (!nextOpen && pendingHashRef.current) {
      const hash = pendingHashRef.current;
      pendingHashRef.current = null;
      const targetId = hash.startsWith("#") ? hash.slice(1) : hash;
      const target = document.getElementById(targetId);
      window.history.pushState(null, "", hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  return (
    <header className="pt-[18px] max-[860px]:sticky max-[860px]:top-0 max-[860px]:z-40 max-[860px]:pt-3">
      <div className="container-page">
        <div className="flex items-center justify-between gap-5 rounded-[34px] bg-secondary py-2 pr-2 pl-[26px] text-secondary-foreground max-[860px]:rounded-[32px] max-[860px]:py-[7px] max-[860px]:pr-2 max-[860px]:pl-[22px] max-[860px]:shadow-[0_6px_20px_rgba(0,0,0,0.35)] max-[640px]:gap-2 max-[640px]:pl-[18px] max-[370px]:gap-1.5 max-[370px]:pl-[14px]">
          <a
            href="#top"
            aria-label="XunCoaching หน้าแรก"
            className={`shrink-0 whitespace-nowrap rounded-sm font-heading text-[25px] leading-none font-bold max-[640px]:text-[21px] max-[370px]:text-[17px] ${FOCUS_ON_LIGHT}`}
          >
            <span className="text-primary">Xun</span>
            <span className="text-secondary-foreground">Coaching</span>
          </a>

          <nav
            aria-label="เมนูหลัก"
            className="flex items-center gap-[34px] max-[860px]:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-sm text-[17px] leading-none text-secondary-foreground no-underline underline-offset-4 hover:underline ${FOCUS_ON_LIGHT}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 max-[640px]:gap-1.5">
            <CtaLink
              href="#contact"
              variant="red"
              surface="light"
              arrowClassName="max-[640px]:hidden"
              className="max-[640px]:justify-center max-[640px]:px-5 max-[370px]:px-[14px] max-[370px]:text-[15px]"
            >
              ทัก LINE
            </CtaLink>

            <Sheet
              open={open}
              onOpenChange={setOpen}
              onOpenChangeComplete={handleOpenChangeComplete}
            >
              <SheetTrigger
                ref={menuTriggerRef}
                render={
                  <Button
                    variant="default"
                    size="icon"
                    aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
                    className={`hidden size-12 shrink-0 items-center justify-center rounded-full border-transparent bg-background text-foreground hover:bg-background/85 focus-visible:border-transparent focus-visible:ring-0 max-[860px]:inline-flex max-[370px]:size-11 ${FOCUS_ON_LIGHT}`}
                  />
                }
              >
                {open ? (
                  <X className="size-5" aria-hidden="true" />
                ) : (
                  <Menu className="size-5" aria-hidden="true" />
                )}
              </SheetTrigger>

              <SheetContent
                side="top"
                showCloseButton={false}
                finalFocus={menuTriggerRef}
                className="gap-0 border-b border-border-on-light bg-secondary p-0 text-secondary-foreground shadow-[0_6px_20px_rgba(0,0,0,0.35)]"
              >
                <SheetTitle className="sr-only">เมนูหลัก</SheetTitle>
                <div className="container-page pt-3 pb-4">
                  <div className="flex items-center justify-between py-[7px] pr-2 pl-[22px] max-[640px]:pl-[18px] max-[370px]:pl-[14px]">
                    <span className="shrink-0 whitespace-nowrap font-heading text-[25px] leading-none font-bold max-[640px]:text-[21px] max-[370px]:text-[17px]">
                      <span className="text-primary">Xun</span>
                      <span className="text-secondary-foreground">
                        Coaching
                      </span>
                    </span>

                    <SheetClose
                      render={
                        <Button
                          variant="default"
                          size="icon"
                          aria-label="ปิดเมนู"
                          className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full border-transparent bg-background text-foreground hover:bg-background/85 focus-visible:border-transparent focus-visible:ring-0 max-[370px]:size-11 ${FOCUS_ON_LIGHT}`}
                        />
                      }
                    >
                      <X className="size-5" aria-hidden="true" />
                    </SheetClose>
                  </div>

                  <nav aria-label="เมนูหลัก" className="mt-2 flex flex-col">
                    {NAV_ITEMS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={(event) =>
                          handleMobileLinkClick(event, item.href)
                        }
                        className={`block border-t border-border-on-light py-[11px] text-[18px] leading-[1.4] text-secondary-foreground no-underline underline-offset-4 hover:underline ${FOCUS_ON_LIGHT}`}
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
