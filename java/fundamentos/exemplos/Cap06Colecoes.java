// Capítulo 6: coleções e generics.
// Rode com:  java Cap06Colecoes.java

record Aluno(String nome, String turma, double nota) {}

void main() {
    listas();
    conjuntos();
    mapas();
    filasEPilhas();
    ordenacao();
    generics();
}

void listas() {
    IO.println("--- List ---");
    List<String> tarefas = new ArrayList<>();   // declare pela interface (List), crie pela implementação
    tarefas.add("estudar");
    tarefas.add("treinar");
    tarefas.add(0, "acordar");
    IO.println(tarefas + " | tamanho " + tarefas.size() + " | contém 'treinar'? " + tarefas.contains("treinar"));
    IO.println("Primeiro: " + tarefas.getFirst() + " | último: " + tarefas.getLast() + " | invertida: " + tarefas.reversed());

    List<String> fixa = List.of("a", "b");      // imutável
    try {
        fixa.add("c");
    } catch (UnsupportedOperationException e) {
        IO.println("List.of é imutável: não deixa adicionar");
    }

    // Remover enquanto percorre com for-each quebra; use removeIf (ou um Iterator)
    var numeros = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));
    try {
        for (Integer n : numeros) if (n % 2 == 0) numeros.remove(n);
    } catch (ConcurrentModificationException e) {
        IO.println("ConcurrentModificationException ao remover dentro do for-each");
    }
    numeros = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));
    numeros.removeIf(n -> n % 2 == 0);
    IO.println("Com removeIf: " + numeros);
}

void conjuntos() {
    IO.println("--- Set (sem repetidos) ---");
    var visitantes = new HashSet<>(List.of("ana", "bruno", "ana", "carla", "bruno"));
    IO.println("HashSet (sem ordem garantida): " + visitantes.size() + " pessoas");
    IO.println("LinkedHashSet (ordem de inserção): " + new LinkedHashSet<>(List.of("c", "a", "b", "a")));
    IO.println("TreeSet (ordenado): " + new TreeSet<>(List.of("c", "a", "b", "a")));
}

void mapas() {
    IO.println("--- Map (chave -> valor) ---");
    Map<String, Integer> estoque = new HashMap<>();
    estoque.put("caneta", 10);
    estoque.put("caderno", 5);
    estoque.put("caneta", 12);                          // mesma chave: substitui
    IO.println("caneta: " + estoque.get("caneta") + " | borracha: " + estoque.getOrDefault("borracha", 0));

    // Contar palavras: merge soma 1 se a chave já existe, ou começa com 1
    var contagem = new TreeMap<String, Integer>();
    for (String palavra : "o rato roeu a roupa do rei de roma o rato".split(" ")) {
        contagem.merge(palavra, 1, Integer::sum);
    }
    IO.println("Contagem: " + contagem);

    for (var entrada : contagem.entrySet()) {
        if (entrada.getValue() > 1) IO.println("  '" + entrada.getKey() + "' aparece " + entrada.getValue() + " vezes");
    }

    // computeIfAbsent: agrupar sem precisar checar se a lista já existe
    var porTurma = new TreeMap<String, List<String>>();
    for (var aluno : List.of(new Aluno("Ana", "A", 9), new Aluno("Bia", "B", 7), new Aluno("Caio", "A", 6))) {
        porTurma.computeIfAbsent(aluno.turma(), t -> new ArrayList<>()).add(aluno.nome());
    }
    IO.println("Por turma: " + porTurma);
}

void filasEPilhas() {
    IO.println("--- Queue e Deque ---");
    Queue<String> fila = new ArrayDeque<>();            // FIFO: primeiro a entrar, primeiro a sair
    fila.offer("cliente 1");
    fila.offer("cliente 2");
    fila.offer("cliente 3");
    IO.println("Atendendo " + fila.poll() + ", restam " + fila);

    Deque<String> pilha = new ArrayDeque<>();           // LIFO: o último a entrar sai primeiro
    pilha.push("página 1");
    pilha.push("página 2");
    pilha.push("página 3");
    IO.println("Voltar: saiu " + pilha.pop() + ", topo agora " + pilha.peek());

    var prioridade = new PriorityQueue<Integer>(Comparator.reverseOrder()); // sempre sai o maior
    prioridade.addAll(List.of(3, 9, 1, 7));
    IO.println("Maior primeiro: " + prioridade.poll() + ", depois " + prioridade.poll());
}

void ordenacao() {
    IO.println("--- Ordenando com Comparator ---");
    var alunos = new ArrayList<>(List.of(
            new Aluno("Caio", "A", 6), new Aluno("Ana", "B", 9), new Aluno("Bia", "A", 9)));
    alunos.sort(Comparator.comparing(Aluno::nota).reversed().thenComparing(Aluno::nome));
    alunos.forEach(a -> IO.println("  " + a.nota() + " " + a.nome()));
}

// Método genérico: funciona para qualquer tipo que saiba se comparar (Comparable)
<T extends Comparable<T>> T maior(List<T> itens) {
    T maior = itens.getFirst();
    for (T item : itens) if (item.compareTo(maior) > 0) maior = item;
    return maior;
}

// Wildcard: aceita List<Integer>, List<Double>... qualquer lista de "algum tipo de Number"
double somar(List<? extends Number> numeros) {
    double total = 0;
    for (Number n : numeros) total += n.doubleValue();
    return total;
}

void generics() {
    IO.println("--- Generics ---");
    IO.println("Maior texto: " + maior(List.of("pera", "uva", "abacaxi")) + " | maior número: " + maior(List.of(3, 42, 7)));
    IO.println("Soma de inteiros e de decimais: " + somar(List.of(1, 2, 3)) + " e " + somar(List.of(1.5, 2.5)));
}
