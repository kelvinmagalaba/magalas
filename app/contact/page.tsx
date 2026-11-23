import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact MAGALAS",
  description:
    "Start a conversation with MAGALAS — via WhatsApp, email or our direct project inquiry desk.",
};

export default function ContactPage() {
  return <ContactSection />;
}
