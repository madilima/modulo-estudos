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
];

if (typeof module !== 'undefined') module.exports = DESAFIOS;
