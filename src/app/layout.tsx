import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  weight: "700",
  subsets: ["thai", "latin"],
  variable: "--font-kanit",
});

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  weight: ["400", "600"],
  subsets: ["thai", "latin"],
  variable: "--font-ibm-plex-thai",
});

export const metadata: Metadata = {
  title: "XunCoaching",
  description:
    "1:1 Coaching สำหรับคนที่เล่นเองแล้วไม่เห็นผล ค่อยๆ แก้ไปทีละจุดแบบไม่กดดัน จนคุณทำเองได้",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${kanit.variable} ${ibmPlexSansThai.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
