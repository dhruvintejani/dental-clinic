import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader, SiteFooter, PageTransition } from "@/components/site-ui";

export const metadata: Metadata = {
  title: { default:"Innovation Dental Clinic | Advanced Dental Care", template:"%s | Innovation Dental Clinic" },
  description:"Modern dentistry with a patient-first approach. Discover thoughtful dental care, advanced technology and treatment options at Innovation Dental Clinic.",
  openGraph:{title:"Innovation Dental Clinic",description:"A healthier, brighter smile starts with thoughtful dental care.",type:"website"}
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><SiteHeader/><PageTransition>{children}</PageTransition><SiteFooter/></body></html>;
}