import "./globals.css";

export const metadata = {
  title: "TEAM3",
  description: "Landing base",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-screen bg-[#121314] text-white m-0 overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
