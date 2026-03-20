import { Viagem } from '@/app/types/types'
import styles from './card.module.css'

type Props = {
    viagem : Viagem;
}

function Card({viagem} : Props) {
    const {id, nome, descricao} = viagem;

    return (
        <div className={styles.card}>
            <img className={styles.card__img} src="https://placehold.co/200x200" alt="Imagem ilustrativa da viagem" />

            <div className={styles.card__textos}>    
                <h3>{nome}</h3>
                <p>{descricao}</p>
            </div>
        </div>
    )
}

export default Card