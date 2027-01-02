import Link from "next/link";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <section className={styles.apresentacao}>
      <h1>Escolha seu próximo destino no Brasil</h1>
      <p>Do litoral à serra, reunimos lugares que valem a viagem.</p>
      <Link href="/destinos" className={styles.botao}>Ver destinos</Link>
    </section>
  );
}
