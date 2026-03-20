import Link from "next/link"
import styles from './header.module.css'

function Header() {
    return (
        <header className={styles.header}>
            <h1>
                <Link className={styles.header__title} href="/" >SkyFly</Link>
            </h1>

            <nav>
                <ul className={styles.header__nav}>
                    <Link className={styles.header__link} href="/" >Inicio</Link>
                    <Link className={styles.header__link} href="/destinos" >Destinos</Link>
                    <Link className={styles.header__link} href="/contato" >Contato</Link>
                </ul>
            </nav>
        </header>
    )
}

export default Header