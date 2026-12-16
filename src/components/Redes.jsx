export default function Redes() {
    return (
        <section id="redes" className="faixa">
            <div className="container">
                <h2 className="section-title">Acompanhe o projeto</h2>
                <p className="section-subtitle">Cada rede tem um tipo de conteúdo. Siga as duas.</p>

                <div className="social-grid">
                    <article className="social-card">
                        <svg className="social-icon" viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="10" width="42" height="28" rx="9" fill="#8C5426"/><path d="M20 17.5v13l11-6.5z" fill="#F7F0E6"/></svg>
                        <h3>YouTube</h3>
                        <p className="social-handle"><a href="https://www.youtube.com/@cafecomleiteliterario" target="_blank" rel="noopener">@cafecomleiteliterario</a></p>
                        <p>Todos os vídeos do projeto reunidos em um só canal. Inscreva-se para não perder os próximos.</p>
                        <a className="btn btn-primary" href="https://www.youtube.com/@cafecomleiteliterario" target="_blank" rel="noopener">Inscrever-se no canal</a>
                    </article>

                    <article className="social-card">
                        <svg className="social-icon" viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="5" width="38" height="38" rx="11" fill="none" stroke="#8C5426" strokeWidth="4"/><circle cx="24" cy="24" r="8.5" fill="none" stroke="#8C5426" strokeWidth="4"/><circle cx="34.5" cy="13.5" r="2.6" fill="#8C5426"/></svg>
                        <h3>Instagram</h3>
                        <p className="social-handle"><a href="https://www.instagram.com/literatura_que_alimenta" target="_blank" rel="noopener">@literatura_que_alimenta</a></p>
                        <p>Publicações e novidades do projeto, no perfil Literatura que Alimenta.</p>
                        <a className="btn btn-primary" href="https://www.instagram.com/literatura_que_alimenta" target="_blank" rel="noopener">Seguir no Instagram</a>
                    </article>
                </div>
            </div>
        </section>
    );
}
