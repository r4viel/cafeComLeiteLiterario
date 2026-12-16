import { useEffect, useState } from 'react';

const links = [
    ['#inicio', 'Início'],
    ['#projeto', 'O projeto'],
    ['#pesquisas', 'Pesquisas'],
    ['#videos', 'Vídeos'],
    ['#galeria', 'Fotos'],
    ['#sobre', 'Sobre'],
    ['#equipe', 'Equipe'],
    ['#redes', 'Redes'],
];

export default function Header() {
    const [aberto, setAberto] = useState(false);
    const [rolado, setRolado] = useState(false);

    // Linha sob o cabeçalho ao rolar a página
    useEffect(() => {
        const atualizar = () => setRolado(window.scrollY > 10);
        atualizar();
        window.addEventListener('scroll', atualizar, { passive: true });
        return () => window.removeEventListener('scroll', atualizar);
    }, []);

    // Fecha o menu ao apertar Esc
    useEffect(() => {
        const aoApertar = (e) => e.key === 'Escape' && setAberto(false);
        document.addEventListener('keydown', aoApertar);
        return () => document.removeEventListener('keydown', aoApertar);
    }, []);

    return (
        <header id="header" className={rolado ? 'scrolled' : undefined}>
            <div className="nav-container">
                <a className="logo" href="#inicio">
                    <img src="imgs/logo.svg" alt="" width="36" height="36" />
                    <span>Café com Leite Literário</span>
                </a>
                <nav aria-label="Principal">
                    <ul className={aberto ? 'nav-menu active' : 'nav-menu'} id="navMenu">
                        {links.map(([href, texto]) => (
                            <li key={href}>
                                <a href={href} onClick={() => setAberto(false)}>{texto}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <button
                    className={aberto ? 'hamburger active' : 'hamburger'}
                    id="hamburger"
                    type="button"
                    aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
                    aria-expanded={aberto}
                    aria-controls="navMenu"
                    onClick={() => setAberto(!aberto)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </header>
    );
}
