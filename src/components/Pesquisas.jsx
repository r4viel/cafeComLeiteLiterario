export default function Pesquisas() {
    return (
        <section id="pesquisas" className="faixa">
            <div className="container">
                <h2 className="section-title">Pesquisas do projeto</h2>
                <p className="section-subtitle">O relatório e o diário de bordo do projeto Leitura que Alimenta: Carolina Maria de Jesus.</p>

                {/* Para incluir uma pesquisa nova, copie um bloco <article className="ficha"> inteiro. */}
                <article className="ficha">
                    <div className="ficha-meta">
                        <span>2026</span>
                        <span>Relatório de pesquisa</span>
                    </div>
                    <div className="ficha-corpo">
                        <h3>Leitura que Alimenta: Carolina Maria de Jesus</h3>
                        <p>Relatório feito para uma feira pelos estudantes do 9º ano da Escola Municipal Hermann Gmeiner. Conta como a leitura de <em>Quarto de Despejo</em> virou resumos, cartazes, diários, podcasts e uma campanha de doação de alimentos.</p>

                        <details className="detalhes">
                            <summary>Ver resumo do relatório</summary>
                            <dl>
                                <dt>Orientadora</dt>
                                <dd>Profª. Josicleide Ferreira da Silva Azevedo</dd>
                                <dt>Escola</dt>
                                <dd>Escola Municipal Hermann Gmeiner, Caicó (RN)</dd>
                                <dt>Período</dt>
                                <dd>Fevereiro e março de 2026 (dois meses)</dd>
                                <dt>Área</dt>
                                <dd>Ciências Humanas, Letras e Artes, Sociais Aplicadas</dd>
                                <dt>Pergunta da pesquisa</dt>
                                <dd>Como levar a literatura marginal, como a de Carolina Maria de Jesus, para as aulas do Ensino Fundamental, de modo a estimular reflexão crítica, interdisciplinaridade e engajamento social?</dd>
                                <dt>Objetivo</dt>
                                <dd>Usar <em>Quarto de Despejo</em> como ferramenta pedagógica para a reflexão crítica, a produção de textos e o engajamento social, unindo literatura, cidadania e solidariedade.</dd>
                                <dt>Como foi feito</dt>
                                <dd>Encontros semanais com duas aulas: uma de leitura e análise e outra de produção de texto. O livro foi dividido entre os estudantes, que registraram suas impressões em resumos manuscritos.</dd>
                                <dt>Resultados</dt>
                                <dd>Os estudantes avançaram na leitura crítica, na escrita e na oralidade. A campanha de doações mobilizou as famílias e beneficiou o abrigo Dispensário Professor Pedro Gurgel.</dd>
                                <dt>Palavras-chave</dt>
                                <dd>Solidariedade, literatura marginal, leitura crítica, educação</dd>
                            </dl>
                            <h4>Referências do relatório</h4>
                            <ul className="referencias">
                                <li>CANDIDO, Antonio. O direito à literatura. In: <em>Vários Escritos</em>. São Paulo: Duas Cidades, 1995.</li>
                                <li>EVARISTO, Conceição. Literatura negra: uma voz quilombola na literatura brasileira. Belo Horizonte: Mazza, 2010.</li>
                                <li>FREIRE, Paulo. <em>A importância do ato de ler</em>. Cortez, 2022.</li>
                                <li>JESUS, Carolina Maria de. <em>Quarto de despejo: diário de uma favelada</em>. São Paulo: Ática, 2016.</li>
                                <li>MARINHO, J. I. R.; DO AMPARO, F. V. S.; BANDOLI, G. M. D. Do cânone literário à periferização: reflexões sobre o ensino de literatura com Quarto de Despejo. <em>Scientia Generalis</em>, v. 7, n. 1, 2026.</li>
                            </ul>
                        </details>
                    </div>
                </article>

                <article className="ficha">
                    <div className="ficha-meta">
                        <span>2026</span>
                        <span>Diário de bordo</span>
                    </div>
                    <div className="ficha-corpo">
                        <h3>Diário de bordo: Leitura que Alimenta</h3>
                        <p>O registro semana a semana do projeto, de 5 de fevereiro a 26 de março de 2026: o que os estudantes fizeram, o que decidiram e o que foi difícil.</p>

                        <details className="detalhes">
                            <summary>Ver os registros semana a semana</summary>
                            <ol className="registros">
                                <li>
                                    <time datetime="2026-02-05">05/02/2026</time>
                                    <p><strong>Roda de conversa.</strong> A turma conheceu a história de Carolina Maria de Jesus, falou sobre desigualdade e fome e dividiu o livro entre os estudantes.</p>
                                    <p className="desafio">Desafio: ninguém conhecia a autora.</p>
                                </li>
                                <li>
                                    <time datetime="2026-02-12">12/02/2026</time>
                                    <p><strong>Resumos e cartazes.</strong> Cada estudante resumiu sua parte do livro, e a turma fez cartazes sobre a autora.</p>
                                    <p className="desafio">Desafio: resumir sem perder detalhes importantes.</p>
                                </li>
                                <li>
                                    <time datetime="2026-02-19">19/02/2026</time>
                                    <p><strong>Documentário e debate.</strong> Depois de assistir a um documentário sobre Carolina, cada um trouxe um ponto que ligou ao livro.</p>
                                    <p className="desafio">Desafio: a timidez na hora de falar no debate.</p>
                                </li>
                                <li>
                                    <time datetime="2026-02-26">26/02/2026</time>
                                    <p><strong>Diários.</strong> Os estudantes escreveram diários sobre a própria vida, comparando com o que Carolina viveu.</p>
                                    <p className="desafio">Desafio: a insegurança de compartilhar coisas pessoais.</p>
                                </li>
                                <li>
                                    <time datetime="2026-03-05">05/03/2026</time>
                                    <p><strong>Redações.</strong> Textos sobre desigualdade social no Brasil, ligando o livro aos dias de hoje.</p>
                                    <p className="desafio">Desafio: organizar ideias e argumentos.</p>
                                </li>
                                <li>
                                    <time datetime="2026-03-12">12/03/2026</time>
                                    <p><strong>Podcast.</strong> Em grupos, gravaram podcasts comentando trechos do livro e falando da autora.</p>
                                    <p className="desafio">Desafio: problemas de som e a edição.</p>
                                </li>
                                <li>
                                    <time datetime="2026-03-19">19/03/2026</time>
                                    <p><strong>Campanha de arrecadação.</strong> Alimentos e produtos de higiene, com a ajuda da escola e das famílias.</p>
                                    <p className="desafio">Desafio: organizar tudo e pedir ajuda fora da escola.</p>
                                </li>
                                <li>
                                    <time datetime="2026-03-26">26/03/2026</time>
                                    <p><strong>Entrega das doações.</strong> Os alimentos e produtos chegaram ao abrigo de idosos da cidade, o momento que a turma chamou de mais especial.</p>
                                    <p className="desafio">Desafio: organizar o transporte das doações.</p>
                                </li>
                            </ol>
                            <h4>O que a turma concluiu</h4>
                            <p>A leitura pode ir além das páginas do livro. Os estudantes dizem que aprenderam a trabalhar em equipe, a valorizar a opinião dos colegas e a transformar conhecimento em ação solidária.</p>
                        </details>
                    </div>
                </article>
            </div>
        </section>
    );
}
