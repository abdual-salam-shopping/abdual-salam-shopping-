import "./globals.css";

export const metadata = {
  title: "Abdul Salam Handicrafts — Hand-Embroidered Rilli, Bridal Pouches & Tassels, Hafizabad",
  description:
    "Hand-embroidered rilli panels, mirror-work bridal pouches, beaded tassels and handwoven mats, made by hand at Asad Market, Bazar Mohalla, Hafizabad.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Karla:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
