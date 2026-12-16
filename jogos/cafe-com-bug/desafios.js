/*
  Café com Bug — os desafios.

  Dois tipos:

  tipo: 'saida'   "Qual é a saída?": escolher o que o programa imprime.
                  opcoes, correta (índice)

  tipo: 'bug'     "Caça ao bug": clicar na linha do problema e dizer o motivo.
                  categoria   'compilacao' | 'execucao' | 'logica'
                  bug         um trecho que só existe na linha do bug
                  tambem      (opcional) trechos de outras linhas que também valem
                  sintoma     (opcional) a linha onde o erro aparece, se for outra:
                              clicar nela dá uma dica em vez de erro
                  excecao     (execucao) a exceção lançada
                  esperado    o que o programa deveria imprimir
                  obtido      (logica) o que o programa com bug imprime
                  corrigido   o programa consertado
                  motivos, motivo (índice do certo)

  Todo programa é compilado e executado de verdade (Java 17) por:
      node jogos/cafe-com-bug/verificar.js
*/
const DESAFIOS = [
  {
    tipo: 'saida',
    titulo: 'Pizza para dois',
    conceito: 'Divisão de inteiros',
    codigo: `public class Main {
    public static void main(String[] args) {
        int pedacos = 7;
        int pessoas = 2;
        System.out.println(pedacos / pessoas);
        System.out.println(pedacos % pessoas);
        System.out.println(pedacos / 2.0);
    }
}`,
    opcoes: ['3.5\n1\n3.5', '3\n1\n3.5', '3\n1\n3', '4\n1\n3.5'],
    correta: 1,
    explicacao: `<p>Entre dois <code>int</code>, a divisão também é inteira: <code>7 / 2</code> dá <code>3</code> e a parte decimal é <strong>descartada</strong> (não arredonda). O <code>%</code> devolve o resto, <code>1</code>.</p>
<p>Basta um dos lados ser decimal para a conta virar <code>double</code>: <code>7 / 2.0</code> dá <code>3.5</code>.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Gritando o nome',
    conceito: 'String é imutável',
    codigo: `public class Main {
    public static void main(String[] args) {
        String nome = "maria";
        nome.toUpperCase();
        System.out.println(nome);

        String grito = nome.toUpperCase();
        System.out.println(grito);
    }
}`,
    opcoes: ['MARIA\nMARIA', 'maria\nmaria', 'maria\nMARIA', 'MARIA\nmaria'],
    correta: 2,
    explicacao: `<p>Uma <code>String</code> nunca muda depois de criada. <code>toUpperCase()</code> não altera <code>nome</code>: ele <strong>devolve uma String nova</strong>.</p>
<p>Na linha 4 essa String nova é jogada fora, porque ninguém guardou. Na linha 7 ela vai para <code>grito</code>.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'Somando de 1 a 3',
    conceito: 'Variável local sem valor',
    categoria: 'compilacao',
    codigo: `public class Main {
    public static void main(String[] args) {
        int total;
        for (int i = 1; i <= 3; i++) {
            total += i;
        }
        System.out.println(total);
    }
}`,
    bug: 'total += i',
    tambem: ['int total;'],
    esperado: '6',
    corrigido: `public class Main {
    public static void main(String[] args) {
        int total = 0;
        for (int i = 1; i <= 3; i++) {
            total += i;
        }
        System.out.println(total);
    }
}`,
    motivos: [
      'O for não pode começar em 1',
      'A variável total é usada antes de receber um valor',
      'O operador += não funciona com int',
      'Falta importar a classe System',
    ],
    motivo: 1,
    explicacao: `<p>O programa nem compila: <em>variable total might not have been initialized</em>. <code>total += i</code> é <code>total = total + i</code>, e na primeira volta <code>total</code> ainda não tem valor.</p>
<p>Atributos de classe começam com <code>0</code> sozinhos; <strong>variáveis locais não</strong>. A correção é <code>int total = 0;</code>.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'A letra seguinte',
    conceito: 'char também é número',
    codigo: `public class Main {
    public static void main(String[] args) {
        char letra = 'A';
        System.out.println(letra + 1);
        System.out.println((char) (letra + 1));
        System.out.println("" + letra + 1);
    }
}`,
    opcoes: ['B\nB\nA1', '66\nB\nA1', 'A1\nB\nA1', '66\nB\n66'],
    correta: 1,
    explicacao: `<p>Um <code>char</code> guarda o código do caractere: <code>'A'</code> é 65. Somar <code>char + int</code> dá <code>int</code>, então imprime <code>66</code>. O <em>cast</em> <code>(char)</code> transforma de volta em letra: <code>B</code>.</p>
<p>Na última linha a conta vai da esquerda para a direita: <code>"" + letra</code> já é a String <code>"A"</code>, e String + número junta os textos: <code>A1</code>.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Antes ou depois?',
    conceito: 'x++ e ++x',
    codigo: `public class Main {
    public static void main(String[] args) {
        int x = 5;
        int a = x++;
        int b = ++x;
        System.out.println(a + " " + b + " " + x);
    }
}`,
    opcoes: ['5 7 7', '6 7 7', '5 6 6', '6 6 7'],
    correta: 0,
    explicacao: `<p><code>x++</code> <strong>usa e depois soma</strong>: <code>a</code> recebe 5 e <code>x</code> vira 6.</p>
<p><code>++x</code> <strong>soma e depois usa</strong>: <code>x</code> vira 7 e <code>b</code> recebe 7.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'Maioridade',
    conceito: '= não é ==',
    categoria: 'compilacao',
    codigo: `public class Main {
    public static void main(String[] args) {
        int idade = 18;
        if (idade = 18) {
            System.out.println("Pode tirar a carteira");
        }
    }
}`,
    bug: 'if (idade = 18)',
    esperado: 'Pode tirar a carteira',
    corrigido: `public class Main {
    public static void main(String[] args) {
        int idade = 18;
        if (idade >= 18) {
            System.out.println("Pode tirar a carteira");
        }
    }
}`,
    motivos: [
      'Faltou um ponto e vírgula depois do if',
      'O if só aceita String',
      '= atribui um valor; para comparar é == (ou >=)',
      'A variável idade precisava ser double',
    ],
    motivo: 2,
    explicacao: `<p><code>=</code> <strong>guarda</strong> um valor; <code>==</code> <strong>compara</strong>. <code>idade = 18</code> devolve um <code>int</code>, e o <code>if</code> do Java só aceita <code>boolean</code>: <em>incompatible types: int cannot be converted to boolean</em>.</p>
<p>Em C esse erro passaria em silêncio; o Java recusa na compilação. Para "18 anos ou mais", o certo é <code>idade &gt;= 18</code>.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'Média das notas',
    conceito: 'Índice fora do array',
    categoria: 'execucao',
    codigo: `public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 9, 6};
        int soma = 0;
        for (int i = 0; i <= notas.length; i++) {
            soma += notas[i];
        }
        System.out.println(soma / notas.length);
    }
}`,
    bug: 'i <= notas.length',
    sintoma: 'soma += notas[i]',
    excecao: 'ArrayIndexOutOfBoundsException',
    esperado: '7',
    corrigido: `public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 9, 6};
        int soma = 0;
        for (int i = 0; i < notas.length; i++) {
            soma += notas[i];
        }
        System.out.println(soma / notas.length);
    }
}`,
    motivos: [
      'O laço vai até o índice 3, mas o array só tem os índices 0, 1 e 2',
      'Arrays em Java começam no índice 1',
      'soma precisava ser double',
      'notas.length devolve 2, não 3',
    ],
    motivo: 0,
    explicacao: `<p>O array tem 3 notas, nos índices <strong>0, 1 e 2</strong>. Com <code>i &lt;= notas.length</code>, o laço tenta <code>notas[3]</code> e o programa para com <code>ArrayIndexOutOfBoundsException</code>.</p>
<p>O erro <em>aparece</em> na linha do <code>soma += notas[i]</code>, mas a <em>causa</em> está na condição do <code>for</code>: o certo é <code>i &lt; notas.length</code>.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Três cafés iguais?',
    conceito: '== e equals em String',
    codigo: `public class Main {
    public static void main(String[] args) {
        String a = "café";
        String b = "café";
        String c = new String("café");
        System.out.println(a == b);
        System.out.println(a == c);
        System.out.println(a.equals(c));
    }
}`,
    opcoes: ['true\ntrue\ntrue', 'false\nfalse\ntrue', 'true\nfalse\ntrue', 'true\nfalse\nfalse'],
    correta: 2,
    explicacao: `<p><code>==</code> compara se são <strong>o mesmo objeto</strong>; <code>equals</code> compara <strong>o conteúdo</strong>.</p>
<p>Textos escritos direto no código (literais) iguais são guardados uma vez só, então <code>a</code> e <code>b</code> apontam para o mesmo objeto. Já <code>new String(...)</code> sempre cria um objeto novo. Moral: para comparar texto, use sempre <code>equals</code>.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'A média que não quebra',
    conceito: 'Divisão inteira escondida',
    categoria: 'logica',
    codigo: `public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 8, 8};
        int soma = 0;
        for (int nota : notas) {
            soma += nota;
        }
        double media = soma / notas.length;
        System.out.println(media);
    }
}`,
    bug: 'double media = soma / notas.length',
    obtido: '7.0',
    esperado: '7.666666666666667',
    corrigido: `public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 8, 8};
        int soma = 0;
        for (int nota : notas) {
            soma += nota;
        }
        double media = (double) soma / notas.length;
        System.out.println(media);
    }
}`,
    motivos: [
      'O for-each não soma todas as notas',
      'A conta é feita entre dois int e só depois vira double',
      'double não guarda casas decimais',
      'notas.length deveria ser notas.size()',
    ],
    motivo: 1,
    explicacao: `<p>O programa roda e imprime <code>7.0</code>, mas a média de 7, 8 e 8 é 7,67. <code>soma / notas.length</code> é <code>int / int</code>: dá <code>7</code>, e só <strong>depois</strong> o 7 é guardado no <code>double</code>.</p>
<p>Converta um dos lados antes da conta: <code>(double) soma / notas.length</code>.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'Fim de semana?',
    conceito: 'switch sem break',
    categoria: 'logica',
    codigo: `public class Main {
    public static void main(String[] args) {
        int dia = 6;
        String tipo;
        switch (dia) {
            case 6:
            case 7:
                tipo = "fim de semana";
            default:
                tipo = "dia útil";
        }
        System.out.println(tipo);
    }
}`,
    bug: 'tipo = "fim de semana"',
    obtido: 'dia útil',
    tambem: ['default:'],
    esperado: 'fim de semana',
    corrigido: `public class Main {
    public static void main(String[] args) {
        int dia = 6;
        String tipo;
        switch (dia) {
            case 6:
            case 7:
                tipo = "fim de semana";
                break;
            default:
                tipo = "dia útil";
        }
        System.out.println(tipo);
    }
}`,
    motivos: [
      'case 6 e case 7 não podem ficar juntos',
      'Faltou o break: depois do case 7 a execução continua no default',
      'switch não funciona com int',
      'A variável tipo precisava ser final',
    ],
    motivo: 1,
    explicacao: `<p>No <code>switch</code> clássico, depois de entrar num <code>case</code> a execução <strong>continua descendo</strong> até achar um <code>break</code>. Sem ele, <code>tipo</code> recebe "fim de semana" e logo depois "dia útil".</p>
<p>Juntar <code>case 6:</code> e <code>case 7:</code> é proposital e está certo. No Java moderno, o <code>switch</code> com setas (<code>case 6, 7 -&gt; ...</code>) não tem esse problema.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Um a mais que o máximo',
    conceito: 'Estouro de int',
    codigo: `public class Main {
    public static void main(String[] args) {
        int maximo = Integer.MAX_VALUE;
        System.out.println(maximo + 1);
        long grande = maximo + 1L;
        System.out.println(grande);
    }
}`,
    opcoes: [
      '2147483648\n2147483648',
      'Erro: o número não cabe no int',
      '-2147483648\n2147483648',
      '-2147483648\n-2147483648',
    ],
    correta: 2,
    explicacao: `<p>Um <code>int</code> vai de −2.147.483.648 a 2.147.483.647. Passar do máximo não dá erro: o valor <strong>dá a volta</strong> para o menor número (<em>overflow</em>).</p>
<p>Com <code>1L</code> (um <code>long</code>), a conta inteira é feita em <code>long</code>, que tem espaço de sobra.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Dez centavos mais vinte',
    conceito: 'double × BigDecimal',
    codigo: `import java.math.BigDecimal;

public class Main {
    public static void main(String[] args) {
        System.out.println(0.1 + 0.2);
        System.out.println(0.1 + 0.2 == 0.3);
        BigDecimal soma = new BigDecimal("0.1").add(new BigDecimal("0.2"));
        System.out.println(soma);
    }
}`,
    opcoes: [
      '0.3\ntrue\n0.3',
      '0.30000000000000004\nfalse\n0.3',
      '0.30000000000000004\ntrue\n0.3',
      '0.30000000000000004\nfalse\n0.30000000000000004',
    ],
    correta: 1,
    explicacao: `<p><code>double</code> guarda os números em binário, e 0,1 não tem representação exata em binário (como 1/3 em decimal). A soma sai <code>0.30000000000000004</code>, e por isso a comparação com <code>0.3</code> dá <code>false</code>.</p>
<p>Para dinheiro, use <code>BigDecimal</code> criado a partir de <strong>texto</strong> (<code>new BigDecimal("0.1")</code>): a conta é exata.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'O apelido',
    conceito: 'NullPointerException',
    categoria: 'execucao',
    codigo: `public class Main {
    static String apelido(String nome) {
        if (nome.equals("Maria")) {
            return "Madu";
        }
        return nome;
    }

    public static void main(String[] args) {
        System.out.println(apelido("Maria"));
        System.out.println(apelido(null));
    }
}`,
    bug: 'nome.equals("Maria")',
    tambem: ['apelido(null)'],
    excecao: 'NullPointerException',
    esperado: 'Madu\nnull',
    corrigido: `public class Main {
    static String apelido(String nome) {
        if ("Maria".equals(nome)) {
            return "Madu";
        }
        return nome;
    }

    public static void main(String[] args) {
        System.out.println(apelido("Maria"));
        System.out.println(apelido(null));
    }
}`,
    motivos: [
      'Um método static não pode devolver String',
      'Chamar um método em null (nome.equals) lança NullPointerException',
      'equals só funciona com números',
      'O return dentro do if impede o segundo return',
    ],
    motivo: 1,
    explicacao: `<p>Na segunda chamada <code>nome</code> é <code>null</code>, e <code>null.equals(...)</code> não existe: o programa para com <code>NullPointerException</code>.</p>
<p>Um truque comum é inverter: <code>"Maria".equals(nome)</code>. O literal nunca é nulo, e <code>equals(null)</code> só devolve <code>false</code>.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'O som do bicho',
    conceito: 'Polimorfismo',
    codigo: `class Animal {
    String som() { return "..."; }
}

class Gato extends Animal {
    @Override
    String som() { return "miau"; }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Gato();
        System.out.println(a.som());
    }
}`,
    opcoes: ['...', 'miau', 'Erro de compilação', 'Gato'],
    correta: 1,
    explicacao: `<p>A variável é do tipo <code>Animal</code>, mas o <strong>objeto</strong> é um <code>Gato</code>. Para métodos sobrescritos, o Java escolhe a versão <strong>do objeto</strong>, na hora em que o programa roda.</p>
<p>É o polimorfismo: o mesmo <code>a.som()</code> pode miar, latir ou piar, dependendo do objeto guardado ali.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Quem fala?',
    conceito: 'Sobrecarga',
    codigo: `public class Main {
    static String falar(Object o) { return "objeto"; }
    static String falar(String s) { return "texto"; }

    public static void main(String[] args) {
        Object x = "oi";
        System.out.println(falar(x));
        System.out.println(falar("oi"));
    }
}`,
    opcoes: ['texto\ntexto', 'objeto\nobjeto', 'objeto\ntexto', 'texto\nobjeto'],
    correta: 2,
    explicacao: `<p>Aqui não é sobrescrita, é <strong>sobrecarga</strong>: dois métodos com o mesmo nome e parâmetros diferentes. A escolha acontece <strong>na compilação</strong>, pelo tipo <strong>declarado</strong> da variável.</p>
<p><code>x</code> foi declarada como <code>Object</code>, então vai para <code>falar(Object)</code>, mesmo guardando uma String. Compare com o desafio anterior: lá quem decide é o objeto; aqui, o tipo da variável.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'Abrindo uma conta',
    conceito: 'Classe abstrata',
    categoria: 'compilacao',
    codigo: `abstract class Conta {
    abstract String tipo();
}

class Poupanca extends Conta {
    String tipo() { return "poupança"; }
}

public class Main {
    public static void main(String[] args) {
        Conta c = new Conta();
        System.out.println(c.tipo());
    }
}`,
    bug: 'new Conta()',
    esperado: 'poupança',
    corrigido: `abstract class Conta {
    abstract String tipo();
}

class Poupanca extends Conta {
    String tipo() { return "poupança"; }
}

public class Main {
    public static void main(String[] args) {
        Conta c = new Poupanca();
        System.out.println(c.tipo());
    }
}`,
    motivos: [
      'Poupanca precisava de @Override',
      'Não dá para criar um objeto de uma classe abstrata',
      'Uma variável do tipo Conta não pode guardar uma Poupanca',
      'O método tipo() precisava ser public',
    ],
    motivo: 1,
    explicacao: `<p><code>Conta</code> é <code>abstract</code>: ela existe para ser herdada, e o método <code>tipo()</code> nem tem corpo. Por isso <code>new Conta()</code> não compila: <em>Conta is abstract; cannot be instantiated</em>.</p>
<p>Crie a classe concreta (<code>new Poupanca()</code>) e guarde numa variável do tipo <code>Conta</code>: isso é permitido e é o começo do polimorfismo.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Números iguais, objetos diferentes',
    conceito: 'Integer e ==',
    codigo: `public class Main {
    public static void main(String[] args) {
        Integer a = 127, b = 127;
        Integer c = 1000, d = 1000;
        System.out.println(a == b);
        System.out.println(c == d);
        System.out.println(c.equals(d));
    }
}`,
    opcoes: ['true\ntrue\ntrue', 'false\nfalse\ntrue', 'true\nfalse\ntrue', 'true\ntrue\nfalse'],
    correta: 2,
    explicacao: `<p><code>Integer</code> é um objeto, então <code>==</code> compara se é <strong>o mesmo objeto</strong>. O Java reaproveita os objetos de −128 a 127 (um <em>cache</em>), por isso <code>a == b</code> dá <code>true</code>; com 1000, são dois objetos diferentes.</p>
<p>A mesma moral das Strings: para comparar valores de objetos, <code>equals</code>. Ou use <code>int</code>, que é primitivo.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Tirando o 1',
    conceito: 'remove(int) × remove(Object)',
    codigo: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numeros = new ArrayList<>(List.of(1, 2, 3));
        numeros.remove(1);
        System.out.println(numeros);
    }
}`,
    opcoes: ['[2, 3]', '[1, 3]', '[1, 2]', 'Erro: 1 não é um índice válido'],
    correta: 1,
    explicacao: `<p><code>List</code> tem dois <code>remove</code>: <code>remove(int índice)</code> e <code>remove(Object valor)</code>. Com um <code>int</code> literal, o Java escolhe o do <strong>índice</strong>: sai o elemento da posição 1, que é o <code>2</code>.</p>
<p>Para tirar o <strong>valor</strong> 1: <code>numeros.remove(Integer.valueOf(1))</code>.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'Limpando a lista',
    conceito: 'Remover durante o for-each',
    categoria: 'execucao',
    codigo: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> nomes = new ArrayList<>(List.of("Ana", "Bia", "Caio"));
        for (String nome : nomes) {
            if (nome.startsWith("A")) {
                nomes.remove(nome);
            }
        }
        System.out.println(nomes);
    }
}`,
    bug: 'nomes.remove(nome)',
    sintoma: 'for (String nome : nomes)',
    excecao: 'ConcurrentModificationException',
    esperado: '[Bia, Caio]',
    corrigido: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> nomes = new ArrayList<>(List.of("Ana", "Bia", "Caio"));
        nomes.removeIf(nome -> nome.startsWith("A"));
        System.out.println(nomes);
    }
}`,
    motivos: [
      'startsWith diferencia maiúsculas e minúsculas',
      'List.of cria uma lista que não pode mudar',
      'A lista é alterada enquanto o for-each ainda está percorrendo ela',
      'Faltou o break depois do remove',
    ],
    motivo: 2,
    explicacao: `<p>O for-each usa um <em>iterador</em> que percorre a lista. Remover um item <strong>pela lista</strong> no meio do caminho deixa o iterador perdido, e na volta seguinte ele lança <code>ConcurrentModificationException</code>, na linha do <code>for</code>.</p>
<p>Use <code>nomes.removeIf(nome -&gt; nome.startsWith("A"))</code>, ou um <code>Iterator</code> com <code>iterador.remove()</code>. (O <code>List.of</code> é imutável, mas aqui ele foi copiado para um <code>ArrayList</code>, que muda.)</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Dois pontos iguais',
    conceito: 'equals sem hashCode',
    codigo: `import java.util.HashSet;
import java.util.Set;

class Ponto {
    int x, y;
    Ponto(int x, int y) { this.x = x; this.y = y; }

    @Override
    public boolean equals(Object o) {
        return o instanceof Ponto p && p.x == x && p.y == y;
    }
}

public class Main {
    public static void main(String[] args) {
        Set<Ponto> pontos = new HashSet<>();
        pontos.add(new Ponto(1, 2));
        pontos.add(new Ponto(1, 2));
        System.out.println(pontos.size());
    }
}`,
    opcoes: ['1', '2', '0', 'Erro de compilação: falta hashCode'],
    correta: 1,
    explicacao: `<p>Um <code>HashSet</code> primeiro usa o <code>hashCode()</code> para achar a "gaveta" do objeto e só depois compara com <code>equals</code>. Sem sobrescrever <code>hashCode</code>, cada objeto tem um código diferente, os dois pontos vão para gavetas diferentes, e o <code>equals</code> nem é chamado.</p>
<p>A regra: <strong>sobrescreveu <code>equals</code>, sobrescreva <code>hashCode</code></strong> (por exemplo, <code>Objects.hash(x, y)</code>). Um <code>record Ponto(int x, int y)</code> já faz os dois sozinho.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Somando ou juntando?',
    conceito: 'Concatenação da esquerda para a direita',
    codigo: `public class Main {
    public static void main(String[] args) {
        System.out.println(1 + 2 + "3" + 4 + 5);
        System.out.println("1" + (2 + 3));
    }
}`,
    opcoes: ['12345\n15', '3345\n15', '3345\n123', '15\n15'],
    correta: 1,
    explicacao: `<p>O <code>+</code> é avaliado <strong>da esquerda para a direita</strong>. <code>1 + 2</code> são dois números: dá <code>3</code>. Depois, <code>3 + "3"</code> envolve uma String, então vira texto: <code>"33"</code>. A partir daí tudo é texto: <code>"334"</code>, <code>"3345"</code>.</p>
<p>Na segunda linha, os parênteses fazem a soma acontecer antes: <code>2 + 3 = 5</code>, e só depois <code>"1" + 5</code> dá <code>"15"</code>.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'Confirmar o pedido',
    conceito: 'Comparar texto com ==',
    categoria: 'logica',
    codigo: `public class Main {
    public static void main(String[] args) {
        String resposta = "SIM".toLowerCase();
        if (resposta == "sim") {
            System.out.println("Confirmado");
        } else {
            System.out.println("Cancelado");
        }
    }
}`,
    bug: 'resposta == "sim"',
    obtido: 'Cancelado',
    esperado: 'Confirmado',
    corrigido: `public class Main {
    public static void main(String[] args) {
        String resposta = "SIM".toLowerCase();
        if (resposta.equals("sim")) {
            System.out.println("Confirmado");
        } else {
            System.out.println("Cancelado");
        }
    }
}`,
    motivos: [
      'toLowerCase() não funciona com letras maiúsculas',
      'O == compara se é o mesmo objeto, e toLowerCase() criou uma String nova',
      'Faltam chaves no else',
      'Strings só podem ser comparadas com compareTo',
    ],
    motivo: 1,
    explicacao: `<p><code>toLowerCase()</code> devolve uma String <strong>nova</strong>. O conteúdo é "sim", mas é outro objeto, diferente do literal <code>"sim"</code>, e o <code>==</code> compara objetos.</p>
<p>No desafio "Três cafés iguais?" o <code>==</code> deu <code>true</code> por sorte, porque os dois eram literais. Texto que vem de métodos, de arquivos ou do teclado nunca é o mesmo objeto: use sempre <code>equals</code> (ou <code>equalsIgnoreCase</code>, que dispensa até o <code>toLowerCase</code>).</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'O dobro de quê?',
    conceito: 'Passagem por valor',
    codigo: `public class Main {
    static void dobrar(int numero, int[] lista) {
        numero = numero * 2;
        lista[0] = lista[0] * 2;
    }

    public static void main(String[] args) {
        int x = 5;
        int[] valores = {5};
        dobrar(x, valores);
        System.out.println(x + " " + valores[0]);
    }
}`,
    opcoes: ['10 10', '5 5', '5 10', '10 5'],
    correta: 2,
    explicacao: `<p>Java sempre passa <strong>uma cópia</strong> do valor. Para o <code>int</code>, a cópia é o número 5: mudar <code>numero</code> dentro do método não mexe no <code>x</code>.</p>
<p>Para o array, a cópia é do <strong>endereço</strong> do array: <code>lista</code> e <code>valores</code> apontam para o mesmo array, então mudar <code>lista[0]</code> muda o que <code>valores</code> enxerga.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'Um PI mais preciso',
    conceito: 'Variável final',
    categoria: 'compilacao',
    codigo: `public class Main {
    public static void main(String[] args) {
        final double PI = 3.14;
        double raio = 2;
        PI = 3.14159;
        System.out.println(PI * raio * raio);
    }
}`,
    bug: 'PI = 3.14159;',
    tambem: ['final double PI = 3.14;'],
    esperado: '12.56636',
    corrigido: `public class Main {
    public static void main(String[] args) {
        final double PI = 3.14159;
        double raio = 2;
        System.out.println(PI * raio * raio);
    }
}`,
    motivos: [
      'Uma variável final só pode receber valor uma vez',
      'double não aceita tantas casas decimais',
      'O nome PI é reservado pelo Java',
      'raio precisava ser int',
    ],
    motivo: 0,
    explicacao: `<p><code>final</code> quer dizer "este valor não muda mais". Depois de <code>PI = 3.14</code>, qualquer nova atribuição é recusada: <em>cannot assign a value to final variable PI</em>.</p>
<p>É uma proteção útil para constantes. Se o valor precisa ser outro, mude a declaração; e para o PI de verdade, o Java já tem <code>Math.PI</code>.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'Somando os preços',
    conceito: 'NumberFormatException',
    categoria: 'execucao',
    codigo: `public class Main {
    public static void main(String[] args) {
        String[] precos = {"10", "25", "7.5"};
        int total = 0;
        for (String preco : precos) {
            total += Integer.parseInt(preco);
        }
        System.out.println(total);
    }
}`,
    bug: 'Integer.parseInt(preco)',
    tambem: ['"7.5"', 'int total = 0;'],
    excecao: 'NumberFormatException',
    esperado: '42.5',
    corrigido: `public class Main {
    public static void main(String[] args) {
        String[] precos = {"10", "25", "7.5"};
        double total = 0;
        for (String preco : precos) {
            total += Double.parseDouble(preco);
        }
        System.out.println(total);
    }
}`,
    motivos: [
      'O for-each não funciona com arrays de String',
      'Integer.parseInt só converte números inteiros, e "7.5" tem casa decimal',
      'Falta inicializar o array',
      'O += não funciona com o resultado de um método',
    ],
    motivo: 1,
    explicacao: `<p><code>Integer.parseInt("7.5")</code> não sabe o que fazer com o ponto e lança <code>NumberFormatException</code>. Os dois primeiros preços passam; o terceiro derruba o programa.</p>
<p>Dados de fora (arquivos, formulários) quase sempre chegam como texto, e converter é onde mais aparecem erros. Aqui a correção é usar <code>Double.parseDouble</code> com um total <code>double</code> (ou <code>BigDecimal</code>, se for dinheiro).</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Arredondando',
    conceito: 'Cast e Math.round',
    codigo: `public class Main {
    public static void main(String[] args) {
        System.out.println((int) 2.9);
        System.out.println(Math.round(2.5));
        System.out.println(Math.round(-2.5));
    }
}`,
    opcoes: ['3\n3\n-3', '2\n3\n-3', '2\n2\n-2', '2\n3\n-2'],
    correta: 3,
    explicacao: `<p>O <em>cast</em> <code>(int)</code> não arredonda: ele <strong>corta</strong> a parte decimal, então <code>2.9</code> vira <code>2</code>.</p>
<p><code>Math.round</code> arredonda para o inteiro mais próximo e, no empate (,5), vai <strong>para cima</strong>, no sentido do maior número: <code>2.5</code> vira <code>3</code>, e <code>-2.5</code> vira <code>-2</code>, porque −2 é maior que −3.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'Preços em dobro',
    conceito: 'O for-each não altera o array',
    categoria: 'logica',
    codigo: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] precos = {10, 20, 30};
        for (int preco : precos) {
            preco = preco * 2;
        }
        System.out.println(Arrays.toString(precos));
    }
}`,
    bug: 'preco = preco * 2',
    tambem: ['for (int preco : precos)'],
    obtido: '[10, 20, 30]',
    esperado: '[20, 40, 60]',
    corrigido: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] precos = {10, 20, 30};
        for (int i = 0; i < precos.length; i++) {
            precos[i] = precos[i] * 2;
        }
        System.out.println(Arrays.toString(precos));
    }
}`,
    motivos: [
      'Arrays.toString imprime os valores antigos',
      'O for-each não funciona com int',
      'preco é uma cópia de cada valor; mudar a cópia não muda o array',
      'Faltou um return dentro do for',
    ],
    motivo: 2,
    explicacao: `<p>No for-each, <code>preco</code> recebe uma <strong>cópia</strong> de cada valor do array (é a passagem por valor de novo). Dobrar a cópia não toca no array.</p>
<p>Para alterar os elementos, é preciso o índice: <code>precos[i] = precos[i] * 2</code>. O for-each serve para <strong>ler</strong>.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Quem fala por último?',
    conceito: 'try / finally com return',
    codigo: `public class Main {
    static int teste() {
        try {
            return 1;
        } finally {
            System.out.println("finally");
        }
    }

    public static void main(String[] args) {
        System.out.println(teste());
    }
}`,
    opcoes: ['1', '1\nfinally', 'finally\n1', 'finally'],
    correta: 2,
    explicacao: `<p>O bloco <code>finally</code> roda <strong>sempre</strong> que o <code>try</code> termina, até quando ele termina com <code>return</code>. O valor 1 fica guardado, o <code>finally</code> imprime a mensagem, e só então o método devolve o 1 para o <code>main</code>, que o imprime.</p>
<p>Por isso o <code>finally</code> é o lugar de fechar arquivos e conexões: ele roda dê certo ou dê errado.</p>`,
  },
  {
    tipo: 'bug',
    titulo: 'Fatorial sem fim',
    conceito: 'Recursão sem caso base',
    categoria: 'execucao',
    codigo: `public class Main {
    static int fatorial(int n) {
        return n * fatorial(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(fatorial(5));
    }
}`,
    bug: 'return n * fatorial(n - 1);',
    excecao: 'StackOverflowError',
    esperado: '120',
    corrigido: `public class Main {
    static int fatorial(int n) {
        if (n <= 1) {
            return 1;
        }
        return n * fatorial(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(fatorial(5));
    }
}`,
    motivos: [
      'Um método static não pode chamar a si mesmo',
      'O resultado não cabe num int',
      'Falta o caso base: a função nunca para de chamar a si mesma',
      'fatorial(5) deveria ser fatorial(5.0)',
    ],
    motivo: 2,
    explicacao: `<p>Cada chamada de método ocupa um espaço na <strong>pilha</strong> de execução. Sem uma condição de parada, <code>fatorial</code> chama <code>fatorial(4)</code>, <code>fatorial(3)</code>... e continua no 0, no −1, no −2, até a pilha encher: <code>StackOverflowError</code>.</p>
<p>Toda recursão precisa de um <strong>caso base</strong>, que devolve sem chamar de novo: <code>if (n &lt;= 1) return 1;</code>.</p>`,
  },
  {
    tipo: 'saida',
    titulo: 'Pontos de record',
    conceito: 'record',
    codigo: `record Ponto(int x, int y) {}

public class Main {
    public static void main(String[] args) {
        Ponto a = new Ponto(1, 2);
        Ponto b = new Ponto(1, 2);
        System.out.println(a.equals(b));
        System.out.println(a == b);
        System.out.println(a);
    }
}`,
    opcoes: [
      'true\ntrue\nPonto[x=1, y=2]',
      'false\nfalse\nPonto@1b6d3586',
      'true\nfalse\nPonto[x=1, y=2]',
      'true\nfalse\nPonto(1, 2)',
    ],
    correta: 2,
    explicacao: `<p>Um <code>record</code> é uma classe feita para guardar dados. O Java escreve sozinho o construtor, os métodos de acesso (<code>a.x()</code>), o <code>equals</code>, o <code>hashCode</code> e o <code>toString</code>.</p>
<p>O <code>equals</code> gerado compara os campos, então dá <code>true</code>. O <code>==</code> continua comparando objetos: são dois <code>new</code>, então <code>false</code>. E o <code>toString</code> mostra <code>Ponto[x=1, y=2]</code>. É a solução pronta para o problema do desafio "Dois pontos iguais".</p>`,
  },
];

if (typeof module !== 'undefined') module.exports = DESAFIOS;
