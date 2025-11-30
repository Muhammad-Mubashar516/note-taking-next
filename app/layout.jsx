import "./globals.css"; // Agar css file hai to rehne dein, warna hata dein

export const metadata = {
  title: "My Notes App",
  description: "Created with MERN Stack",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}