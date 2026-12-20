import "./globals.css";
export const metadata = { title: "ZentPay | Your Digital World, One Platform", description: "A simple digital services platform prototype." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}