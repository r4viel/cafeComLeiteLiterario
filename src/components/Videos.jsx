export default function Videos() {
    return (
        <section id="videos">
            <div className="container">
                <h2 className="section-title">Assista</h2>
                <p className="section-subtitle">Dois vídeos do canal para conhecer o projeto.</p>

                <div className="video-grid">
                    <figure className="video">
                        <div className="video-frame">
                            <iframe src="https://www.youtube-nocookie.com/embed/sx59_3-cNx0" title="Podcast Literário Carolina Maria de Jesus Quarto de Despejo" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                        </div>
                        <figcaption>
                            <span>Podcast Literário Carolina Maria de Jesus Quarto de Despejo</span>
                            <a className="link-texto" href="https://www.youtube.com/watch?v=sx59_3-cNx0" target="_blank" rel="noopener">Abrir no YouTube</a>
                        </figcaption>
                    </figure>

                    <figure className="video">
                        <div className="video-frame">
                            <iframe src="https://www.youtube-nocookie.com/embed/pfib2HyRXD4" title="A Luta Contra a Fome | Quarto de Despejo" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                        </div>
                        <figcaption>
                            <span>A Luta Contra a Fome | Quarto de Despejo</span>
                            <a className="link-texto" href="https://www.youtube.com/watch?v=pfib2HyRXD4" target="_blank" rel="noopener">Abrir no YouTube</a>
                        </figcaption>
                    </figure>
                </div>

                <p className="mais-videos"><a className="btn btn-outline" href="https://www.youtube.com/@cafecomleiteliterario" target="_blank" rel="noopener">Ver todos os vídeos no canal</a></p>
            </div>
        </section>
    );
}
