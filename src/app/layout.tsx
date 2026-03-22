import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Backend",
  description: "API Backend only",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
