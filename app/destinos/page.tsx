import CardDestino from "@/components/CardDestino";
import { destinos } from "@/data/destinos";
import styles from "@/styles/Destinos.module.css";

export default function Destinos() {
  return (
    <section>
      <h1 className={styles.titulo}>Destinos</h1>
      <div className={styles.grade}>
        {destinos.map((destino) => (
          <CardDestino
            key={destino.id}
            nome={destino.nome}
            imagem={destino.imagem}
            descricao={destino.descricao}
          />
        ))}
      </div>
    </section>
  );
}
