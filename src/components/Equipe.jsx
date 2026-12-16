import { turmas } from '../data/turmas';

export default function Equipe() {
    return (
        <section id="equipe">
            <div className="container">
                <h2 className="section-title">Equipe do projeto</h2>
                <p className="section-subtitle">Estudantes que, junto com a Profª. Keylla, fazem o Leitura que Alimenta acontecer.</p>

                {turmas.map((turma) => (
                    <div className="turma" key={turma.nome}>
                        <h3>{turma.nome}</h3>
                        <div className="turma-fotos">
                            {turma.fotos.map((foto) => (
                                <figure className="foto" key={foto.src}>
                                    <img src={foto.src} width={foto.width} height={foto.height} alt={foto.alt} loading="lazy" />
                                    <figcaption>{foto.legenda}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
