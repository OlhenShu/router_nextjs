import { AuthProvider } from "@/context/AuthContext";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Next.js Router Demo",
  description: "Демонстрація маршрутизації в Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body>
        <AuthProvider>
          <div id="app-root">
            <nav style={{borderBottom: '1px solid var(--border)', padding: '10px', display: 'flex', gap: '20px', justifyContent: 'center'}}>
              <Link href="/">Home</Link>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/users">Users</Link>
            </nav>
            <main id="center">
              {children}
            </main>
            <footer id="spacer"></footer>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
