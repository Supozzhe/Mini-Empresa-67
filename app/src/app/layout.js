import "./globals.css";

export const metadata = {
  title: "GG Coach Perú | Marketplace de Coaching Gamer",
  description:
    "Encuentra coaches de alto rango en Valorant, League of Legends, Dota 2 y CS2. Paga con Yape o Plin en soles. Sube de rango con los mejores coaches peruanos y LATAM.",
  keywords: "coaching gamer, coach valorant perú, coach lol perú, subir de rango, coaching esports, yape gaming",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
