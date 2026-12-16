export default function Galeria() {
    return (
        <section id="galeria" className="faixa">
            <div className="container">
                <h2 className="section-title">Registros do projeto</h2>
                <p className="section-subtitle">Cartazes, diários, resumos e as doações arrecadadas pela turma.</p>

                <div className="galeria-grid">
                    <figure className="foto">
                        <img src="imgs/galeria/cartaz-carolina.jpg" alt="Cartaz feito pelos estudantes com o desenho de Carolina Maria de Jesus escrevendo e pequenos textos sobre sua vida e obra" loading="lazy" />
                        <figcaption>Cartaz sobre a vida e a obra de Carolina Maria de Jesus.</figcaption>
                    </figure>
                    <figure className="foto">
                        <img src="imgs/galeria/cartaz-biografia.jpg" alt="Cartaz com o título Projeto Literário Carolina de Jesus, Leitura que Alimenta, com fotos e a biografia da autora" loading="lazy" />
                        <figcaption>Cartaz do projeto, com a biografia da autora.</figcaption>
                    </figure>
                    <figure className="foto">
                        <img src="imgs/galeria/cartaz-escola.jpg" alt="Cartaz manuscrito da Escola Municipal Hermann Gmeiner sobre Carolina Maria de Jesus, com fotos da autora e capas de livros" loading="lazy" />
                        <figcaption>Cartaz manuscrito com a história da autora e capas de seus livros.</figcaption>
                    </figure>
                    <figure className="foto">
                        <img src="imgs/galeria/resumos.jpg" alt="Resumos manuscritos e textos impressos sobre Carolina Maria de Jesus espalhados sobre uma mesa" loading="lazy" />
                        <figcaption>Resumos manuscritos das partes do livro.</figcaption>
                    </figure>
                    <figure className="foto">
                        <img src="imgs/galeria/diarios.jpg" alt="Folhas de diários escritos pelos estudantes, uma delas com a borda rasgada e aspecto envelhecido" loading="lazy" />
                        <figcaption>Diários escritos pelos estudantes, inspirados em Carolina.</figcaption>
                    </figure>
                    <figure className="foto">
                        <img src="imgs/galeria/doacoes.jpg" alt="Caixas de papelão com alimentos e produtos de higiene arrecadados, uma delas com a identificação Leitura que Alimenta" loading="lazy" />
                        <figcaption>Alimentos e produtos de higiene arrecadados na campanha.</figcaption>
                    </figure>
                </div>
            </div>
        </section>
    );
}
