"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";

import { CtaLink } from "@/components/site/cta-link";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { LINE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "ระบบดูแล", href: "#care" },
  { label: "แพ็กเกจ", href: "#courses" },
  { label: "ประวัติ", href: "#about" },
  { label: "ติดต่อ", href: "#contact" },
] as const;

const FOCUS_ON_LIGHT =
  "focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-secondary-foreground";

const MENU_ID = "site-menu";

export function Header() {
  const [open, setOpen] = React.useState(false);
  const headerRef = React.useRef<HTMLElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);

  // ปิดเมนูเมื่อกด Esc หรือแตะนอกแถบเมนู
  React.useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    // แถบเมนูติดด้านบนทุกขนาดจอ บนมือถือสูงคงที่ 78px เมนูที่กางจึงซ้อนทับเนื้อหาโดยไม่ดันหน้าเลื่อน
    <header
      ref={headerRef}
      className="sticky top-0 z-40 pt-[18px] max-[860px]:h-[78px] max-[860px]:pt-3"
    >
      <div className="container-page">
        <div className="relative flex flex-wrap overflow-hidden items-center justify-between gap-x-5 gap-y-1 rounded-[34px] bg-secondary py-2 pr-2 pl-[26px] text-secondary-foreground shadow-[0_6px_20px_rgba(0,0,0,0.35)] max-[860px]:rounded-[32px] max-[860px]:py-[7px] max-[860px]:pl-[22px] max-[640px]:gap-x-2 max-[640px]:pl-[18px] max-[370px]:gap-x-1.5 max-[370px]:pl-[14px]">
          <a
            href="#top"
            aria-label="XunCoaching หน้าแรก"
            onClick={() => setOpen(false)}
            className={`shrink-0 whitespace-nowrap rounded-sm font-heading text-[25px] leading-none font-bold max-[640px]:text-[21px] max-[370px]:text-[17px] ${FOCUS_ON_LIGHT}`}
          >
            <span className="text-primary">Xun</span>
            <span className="text-secondary-foreground">Coaching</span>
          </a>

          {/* จอกว้าง: ลิงก์เรียงแนวนอนกลางแถบ · มือถือ: กางเป็นรายการใต้โลโก้ภายในแถบเดิม */}
          <nav
            id={MENU_ID}
            aria-label="เมนูหลัก"
            className={cn(
              "flex items-center gap-[34px]",
              "max-[860px]:order-3 max-[860px]:w-full max-[860px]:flex-col max-[860px]:items-stretch max-[860px]:gap-0 max-[860px]:pt-1 max-[860px]:pr-[14px] max-[860px]:pb-2.5",
              !open && "max-[860px]:hidden"
            )}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`whitespace-nowrap rounded-sm text-[17px] leading-none text-secondary-foreground no-underline underline-offset-4 hover:underline max-[860px]:block max-[860px]:rounded-none max-[860px]:border-t max-[860px]:border-border-on-light max-[860px]:py-[11px] max-[860px]:text-[18px] max-[860px]:leading-[1.4] ${FOCUS_ON_LIGHT}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 max-[640px]:gap-1.5">
            <CtaLink
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="red"
              surface="light"
              arrowClassName="max-[640px]:hidden"
              className="max-[640px]:justify-center max-[640px]:px-5 max-[370px]:px-[14px] max-[370px]:text-[15px]"
            >
              ทัก LINE
            </CtaLink>

            <button
              ref={buttonRef}
              type="button"
              aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
              aria-controls={MENU_ID}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className={`hidden size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-background text-foreground hover:bg-background/85 max-[860px]:inline-flex max-[370px]:size-11 ${FOCUS_ON_LIGHT}`}
            >
              {open ? (
                <X className="size-[22px]" aria-hidden="true" />
              ) : (
                <Menu className="size-[22px]" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* เส้นบอกระยะการเลื่อน เต็มขอบล่างของแถบ มุมโค้งของแถบตัดปลายเส้นให้โค้งตาม ซ่อนตอนเมนูมือถือกาง */}
          {!open && (
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[3px] bg-border-on-light"
            >
              <ScrollProgress className="h-full rounded-none" />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
