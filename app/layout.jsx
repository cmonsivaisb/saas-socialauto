
export const metadata = {
  title: "SocialAuto | Scheduler",
  description: "Programador de redes para PyMEs"
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <div className="container">
          {children}
          <div className="footer">SocialAuto • Demo • Vercel</div>
        </div>
      </body>
    </html>
  );
}
