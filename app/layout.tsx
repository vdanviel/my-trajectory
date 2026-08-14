import { Inter } from "next/font/google";
import "./globals.css";
import {ThemeProvider} from "@/component/ThemeContext";
import {LanguageProvider} from "@/component/LanguageContext";

const inter = Inter({
  subsets: ['cyrillic']
});

export const metadata = {
  title: "Minha trajetória",
};

export default function RootLayout({ children, searchParams }: { children: React.ReactNode; searchParams: { [key: string]: string | string[] | undefined } }) {
  const rawLang = searchParams?.language;
  const lang = Array.isArray(rawLang) ? rawLang[0] : rawLang;
  const htmlLang = lang === 'en' ? 'en' : 'pt';

  return (
    <html lang={htmlLang}>
      <body 
        className={`${inter.className} min-h-screen antialiased transition-colors duration-300`}
        style={{
          backgroundImage: "url('/bullseye-gradient.svg')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      >
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}