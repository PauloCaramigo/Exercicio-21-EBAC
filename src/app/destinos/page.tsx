import Card from "../componentes/card/card"
import styles from './page.module.css'

import { viagens } from './viagens/viagens.js';

function Destinos() {
    return (
        <>
            <h1 className={styles.title}>Aqui ficarão os destinos que farei</h1>
            <section className={styles.grid}>
                {viagens.map(viagem => <Card viagem={viagem} key={viagem.id}/>)}
            </section>
        </>
    )
}

export default Destinos