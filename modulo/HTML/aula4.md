Estrutura Inicial
Começamos criando uma estrutura básica em HTML e CSS:

index.html
html




    
    
    <title>Aula 04 - Flexbox</title>
    


    <header class="header">
        <a href="http://cwi.com.br"><img src="logo.png" class="logo" alt="Logo CWI"></a>
        <ul class="menu">
            <li class="menu-item"><a href="#">Home</a></li>
            <li class="menu-item"><a href="#">Services</a></li>
            <li class="menu-item"><a href="#">Oportunidades</a></li>
            <li class="menu-item"><a href="#">Contato</a></li>
        </ul>
    </header>

style.css
css

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    background-color: #f0f0f0;
}

.header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 80px;
    background-color: white;
}

.logo {
    width: 120px;
    display: inline-block;
    max-width: 100%;
}

.menu {
    display: flex;
    list-style: none;
    padding: 0;
    margin: 0;
}

.menu-item {
    margin: 0 10px;
}

.menu-item a {
    padding: 20px;
    text-decoration: none;
    color: black;
}
Propriedades do Flexbox
Flex Container e Flex Items
Flex Container: O elemento pai que contém os itens flexíveis, definido com display: flex;.
Flex Items: Os elementos filhos dentro do flex container.
Direções do Flexbox
Utilizamos a propriedade flex-direction para definir a direção dos itens:

row: Itens dispostos em linha (padrão).
row-reverse: Itens dispostos em linha, mas na ordem inversa.
column: Itens dispostos em coluna.
column-reverse: Itens dispostos em coluna, na ordem inversa.
Justificação e Alinhamento
Justify Content
Controla o espaçamento entre os itens:

flex-start: Alinha no início.
flex-end: Alinha no final.
center: Centraliza os itens.
space-between: Espaçamento igual entre os itens.
space-around: Espaçamento igual ao redor dos itens.
Align Items
Controla o alinhamento vertical dos itens:

flex-start: Alinha no topo.
flex-end: Alinha na base.
center: Centraliza verticalmente.
stretch: Preenche a altura do container.
Flex Wrap
A propriedade flex-wrap permite que os itens quebrem para uma nova linha quando não há espaço suficiente:

nowrap: Itens não quebram (padrão).
wrap: Itens quebram para a próxima linha.
Exemplo Prático
Vamos aplicar o que aprendemos criando um menu de navegação:

Definimos o display: flex; no header para alinhar o logo e o menu lado a lado.
Utilizamos justify-content: space-between; para espaçar logo e menu.
No menu, aplicamos display: flex; para alinhar os itens horizontalmente.
Conclusão
Nesta aula, aprendemos a usar o Flexbox para criar layouts responsivos e estilizar um menu de navegação. Com o Flexbox, é possível organizar elementos de forma eficiente e responsiva, facilitando o desenvolvimento de interfaces modernas.

Try it out
Agora é sua vez! Experimente os exemplos abaixo para ver como o Flexbox funciona na prática.

Exemplo 1: Estrutura HTML
html




    
    
    <title>Exemplo Flexbox</title>
    


    <header class="header">
        <a href="#"><img src="logo.png" class="logo" alt="Logo"></a>
        <ul class="menu">
            <li class="menu-item"><a href="#">Home</a></li>
            <li class="menu-item"><a href="#">Sobre</a></li>
            <li class="menu-item"><a href="#">Contato</a></li>
        </ul>
    </header>

Exemplo 2: Estilos CSS
css

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    background-color: #fff;
}

.menu {
    display: flex;
}

.menu-item {
    margin: 0 15px;
}
Exemplo 3: Flexbox em Ação
css

.menu-item a {
    padding: 10px 15px;
    text-decoration: none;
    color: #333;
}