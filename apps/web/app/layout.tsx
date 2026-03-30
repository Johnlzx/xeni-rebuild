import type { ReactNode } from "react";
import "../styles/globals.css";

export const metadata = {
  title: "Xeni Rebuild",
  description: "Standalone rebuild workspace for Xeni"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
