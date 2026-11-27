import type { Metadata } from "next";
import "@/app/invitation.css";

export const metadata: Metadata = {
  title: "Thiệp mời tốt nghiệp của Bơ 🎓",
  description: "Thiệp mời tốt nghiệp của Bơ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" style={{ margin: 0, padding: 0, height: "100%", width: "100%" }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Dancing+Script:wght@700&family=Great+Vibes&family=Lexend:wght@400;500;600;700;800&family=Old+Standard+TT:ital,wght@0,400;0,700;1,400&family=Pinyon+Script&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600&family=Playpen+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, padding: 0, height: "100%", width: "100%", overflowX: "hidden" }}>
        {children}
      </body>
    </html>
  );
}
