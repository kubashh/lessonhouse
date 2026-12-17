import { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lessonhouse · Live tutoring",
  description: "",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
