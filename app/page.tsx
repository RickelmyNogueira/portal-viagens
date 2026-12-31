import Link from "next/link";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <section className={styles.hero}>
      <h1>Sua próxima viagem começa aqui</h1>
      <p>Conheça destinos brasileiros, das dunas do Maranhão às serras do Sul.</p>
      <Link className={styles.botao} href="/destinos">Ver destinos</Link>
    </section>
  );
}
