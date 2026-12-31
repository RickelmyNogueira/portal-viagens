import Image from "next/image";
import type { Destino } from "@/data/destinos";
import styles from "@/styles/CardDestino.module.css";

type Props = Omit<Destino, "id">;

export default function CardDestino({ nome, imagem, descricao }: Props) {
  return (
    <article className={styles.card}>
      <Image className={styles.imagem} src={imagem} alt={nome} width={400} height={260} />
      <div className={styles.texto}>
        <h2>{nome}</h2>
        <p>{descricao}</p>
      </div>
    </article>
  );
}
