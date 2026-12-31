import CardDestino from "@/components/CardDestino";
import { destinos } from "@/data/destinos";
import styles from "@/styles/Destinos.module.css";

export default function Destinos() {
  return (
    <>
      <h1 className={styles.titulo}>Destinos</h1>
      <div className={styles.grade}>
        {destinos.map(({ id, ...destino }) => (
          <CardDestino key={id} {...destino} />
        ))}
      </div>
    </>
  );
}
