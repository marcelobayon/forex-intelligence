import type { ReactNode } from "react";

export const metadata = {
  title: "Forex Intelligence",
  description: "Paper-only EUR/USD measurement & backtesting system",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
