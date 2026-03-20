import styles from './page.module.css'

function Contato() {
    return (
        <>
            <form className={styles.form}>
                <label className={styles.form__label} htmlFor="nome">Nome:</label>
                <input className={styles.form__inputs} type="text" name="nome" />

                <label className={styles.form__label} htmlFor="email">Email:</label>
                <input className={styles.form__inputs} type="text" name="email"/>

                <label className={styles.form__label} htmlFor="mensagem">Mensagem:</label>
                <textarea className={styles.form__inputs} name="mensagem"></textarea>

                <button className={styles.form__buttom} type="submit">Enviar</button>
            </form>
        </>
    )
}

export default Contato