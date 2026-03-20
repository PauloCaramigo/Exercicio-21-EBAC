function Contato() {
    return (
        <>
            <form>
                <label htmlFor="nome">Nome:</label>
                <input type="text" name="nome" />

                <label htmlFor="email">Email:</label>
                <input type="text" name="email"/>

                <label htmlFor="mensagem">Mensagem:</label>
                <textarea name="mensagem"></textarea>

                <button type="submit">Enviar</button>
            </form>
        </>
    )
}

export default Contato