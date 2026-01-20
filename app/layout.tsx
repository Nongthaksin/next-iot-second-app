import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "iot sau 2026",
  description: "สาขาวิศวกรรมอินเทอร์เน็ตของสรรพสิ่ง คณะวิศวกรรมศาสตร์ ม.เอเขียอาคเนย์",
  keywords: ["iot", "sau"],
  icons:[{
    url: "/next.svg",
  }],
  authors: [{
    name: "IoT SAU",
    url: "https://iot.sau.ac.th",
  }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={kanit.className}
      >
        {children}
      </body>
    </html>
  );
}
