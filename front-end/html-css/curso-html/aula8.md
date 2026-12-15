## Aula 08 - Técnica Container, Pseudo-classes e Pseudo-elementos

Técnica Container
A técnica de container é essencial para manter o alinhamento e a centralização dos elementos em um layout. Para criar um container:

Crie um elemento (pode ser uma div ou section) e nomeie como container.
Defina as propriedades CSS:
Margens automáticas para centralização horizontal.
Largura máxima para evitar que o conteúdo se estenda até as bordas da tela.
Exemplo de Código
css

.container {
    margin: 0 auto;
    max-width: 1280px;
    width: 100%;
}
Pseudo-classes
As pseudo-classes permitem aplicar estilos a elementos em estados específicos, como hover e focus. Por exemplo, para mudar a cor de fundo de um link ao passar o mouse:

Exemplo de Código
css

.menu-item a:hover {
    background-color: black;
    color: white;
}
Transições
As transições permitem suavizar a mudança de propriedades CSS. Para adicionar uma transição a um link no menu:

Defina a propriedade a ser animada (por exemplo, border-bottom).
Especifique a duração e o tipo de transição.
Exemplo de Código
css

.menu-item a {
    transition: border-bottom 0.4s ease;
}
Conclusão
Na aula de hoje, aprendemos a estruturar layouts utilizando a técnica de container, aplicamos pseudo-classes para interatividade e implementamos transições para um design mais dinâmico. Na próxima aula, vamos trabalhar com banners utilizando a propriedade position.

Try it out
Agora é sua vez! Experimente os exemplos abaixo para ver como as técnicas funcionam na prática.

Exemplo de Código para Container
html

<div class="container">
    <a href="#">Hover over me!</a>
</div>
Exemplo de Código para Pseudo-classes
css

.menu-item a:hover {
    background-color: black;
    color: white;
}
Exemplo de Código para Transições
css

.menu-item a {
    transition: border-bottom 0.4s ease;
}