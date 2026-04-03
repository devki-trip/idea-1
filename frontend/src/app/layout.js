import "./globals.css";
import { AuthProvider } from "../context/AuthContext";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export const metadata = {
  title: "FindMe",
  description: "Meet New People Instantly",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
