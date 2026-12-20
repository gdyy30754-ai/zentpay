
import "../globals.css";

export const metadata = {
  title: "ZentPay | Your Digital World, One Platform",
  description: "Your digital services platform."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
