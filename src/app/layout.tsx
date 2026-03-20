import type { Metadata } from "next";
import Header from "./componentes/header/header";
import Footer from "./componentes/footer/footer";

import './page.css'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: "Viagens Fáceis",
  description: "Aqui você encontrará os melhores destinos para suas viagens!",
};

export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="pt-BR">
        <body>
          <Header />
          {children}
          <Footer />
        </body>
      </html>
    );
}
