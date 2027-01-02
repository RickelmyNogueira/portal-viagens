import Image from "next/image";
import type { Destino } from "@/data/destinos";
import styles from "@/styles/CardDestino.module.css";

type Props = Pick<Destino, "nome" | "imagem" | "descricao">;

export default function CardDestino({ nome, imagem, descricao }: Props) {
  return (
    <article className={styles.card}>
      <Image src={imagem} alt={`Paisagem de ${nome}`} width={600} height={400} className={styles.imagem} />
      <div className={styles.conteudo}>
        <h2>{nome}</h2>
        <p>{descricao}</p>
      </div>
    </article>
  );
}
