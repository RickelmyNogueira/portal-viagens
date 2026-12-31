import Link from "next/link";
import styles from "@/styles/Layout.module.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.pagina}>
      <header className={styles.header}>
        <span className={styles.marca}>Rota Brasil</span>
        <nav className={styles.menu}>
          <Link href="/">Início</Link>
          <Link href="/destinos">Destinos</Link>
        </nav>
      </header>
      <main className={styles.conteudo}>{children}</main>
      <footer className={styles.footer}>Rota Brasil, portal de viagens</footer>
    </div>
  );
}
