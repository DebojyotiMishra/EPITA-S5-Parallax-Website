import "./globals.css";

export const metadata = {
  title: "Parallax Website",
  description: "Modern parallax website with smooth animations",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
