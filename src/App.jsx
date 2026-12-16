import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projeto from './components/Projeto';
import Pesquisas from './components/Pesquisas';
import Videos from './components/Videos';
import Galeria from './components/Galeria';
import Sobre from './components/Sobre';
import Equipe from './components/Equipe';
import Redes from './components/Redes';
import Contato from './components/Contato';
import Footer from './components/Footer';

export default function App() {
    // Abre direto na seção quando o endereço tem #
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) document.getElementById(id)?.scrollIntoView();
    }, []);

    return (
        <>
            <a className="skip-link" href="#projeto">Ir para o conteúdo</a>
            <Header />
            <main>
                <Hero />
                <Projeto />
                <Pesquisas />
                <Videos />
                <Galeria />
                <Sobre />
                <Equipe />
                <Redes />
                <Contato />
            </main>
            <Footer />
        </>
    );
}
