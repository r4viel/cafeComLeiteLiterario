export default function Projeto() {
    return (
        <section id="projeto">
            <div className="container">
                <h2 className="section-title">O que é o projeto</h2>
                <div className="projeto-grid">
                    <div className="projeto-texto">
                        <p>O Café com Leite Literário é o canal da Profª. Keylla no YouTube. Nele ficam os podcasts literários feitos pelos estudantes do 9º ano da Escola Municipal Hermann Gmeiner, em Caicó (RN), dentro do projeto Leitura que Alimenta.</p>
                        <p>Em fevereiro e março de 2026, a turma leu <em>Quarto de Despejo: Diário de uma Favelada</em>, de Carolina Maria de Jesus. Escreveram resumos, diários e redações, fizeram cartazes, gravaram podcasts e organizaram uma campanha de alimentos e produtos de higiene entregue a um abrigo de idosos da cidade.</p>
                        <p>O perfil <strong>Literatura que Alimenta</strong>, no Instagram, acompanha o projeto.</p>
                    </div>

                    <div className="projeto-menu">
                        <h3>O que você encontra</h3>
                        <ul className="menu">
                            <li>
                                <span className="menu-nome">Vídeos</span>
                                <span className="menu-ponto" aria-hidden="true"></span>
                                <span className="menu-onde">YouTube</span>
                                <p>Os podcasts literários dos estudantes, no canal Café com Leite Literário.</p>
                            </li>
                            <li>
                                <span className="menu-nome">Publicações</span>
                                <span className="menu-ponto" aria-hidden="true"></span>
                                <span className="menu-onde">Instagram</span>
                                <p>Novidades e registros no perfil Literatura que Alimenta.</p>
                            </li>
                            <li>
                                <span className="menu-nome">Pesquisas</span>
                                <span className="menu-ponto" aria-hidden="true"></span>
                                <span className="menu-onde">Neste site</span>
                                <p>O relatório e o diário de bordo do projeto Leitura que Alimenta.</p>
                            </li>
                            <li>
                                <span className="menu-nome">Fotos</span>
                                <span className="menu-ponto" aria-hidden="true"></span>
                                <span className="menu-onde">Neste site</span>
                                <p>Cartazes, diários, resumos e as doações arrecadadas.</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
