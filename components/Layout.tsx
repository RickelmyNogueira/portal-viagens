import Link from "next/link";
import styles from "@/styles/Layout.module.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.pagina}>
      <header className={styles.header}>
        <span className={styles.logo}>Portal de Viagens</span>
        <nav className={styles.nav}>
          <Link href="/">Início</Link>
          <Link href="/destinos">Destinos</Link>
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>Portal de Viagens, exercício em Next.js</footer>
    </div>
  );
}
