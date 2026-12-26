import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description: "Inquiries and commissions.",
};

export default function ContactPage() {
  return <ContactSection />;
}