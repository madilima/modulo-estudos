## Aula 05 - Operadores Lógicos com Testes Unitários


Revisão de Variáveis Booleanas

```java
public class ExemploBoolean {
    public static void main(String[] args) {
        boolean valor1 = true;
        boolean valor2 = false;
        System.out.println(valor1);
        System.out.println(valor2);
    }
}
```

`Tabela Verdade dos Operadores Lógicos
Operador AND (E)
O operador AND é representado por && e retorna true somente se ambas as condições forem verdadeiras. A tabela verdade é:`

| Condição 1	| Condição 2	| Resultado |
| :--- | :--- | :--- |
| TRUE	        | TRUE	        | TRUE
| TRUE	        | FALSE     	| FALSE
| FALSE	        | TRUE	        | FALSE
| FALSE	        | FALSE	        | FALSE

```java
public class ExemploAnd {
    public static void main(String[] args) {
        boolean cond1 = (1 > 0);
        boolean cond2 = (1 > -1);
        boolean resultado = cond1 && cond2;
        System.out.println(resultado); // TRUE
    }
}
```

`Operador OR (OU)
O operador OR é representado por || e retorna true se pelo menos uma das condições for verdadeira. A tabela verdade é:`

| Condição 1	| Condição 2	| Resultado |
| :--- | :--- | :--- |
| TRUE	        | TRUE	        | TRUE
| TRUE	        | FALSE     	| TRUE
| FALSE	        | TRUE	        | TRUE
| FALSE	        | FALSE	        | FALSE


```java
public class ExemploOr {
    public static void main(String[] args) {
        boolean cond1 = (2 > 1);
        boolean cond2 = (2 > 2);
        boolean resultado = cond1 || cond2;
        System.out.println(resultado); // TRUE
    }
}
```


`Operador XOR (OU Exclusivo)
O operador XOR é representado por ^ e retorna true se exatamente uma das condições for verdadeira. A tabela verdade é:`

| Condição 1	| Condição 2	| Resultado |
| :--- | :--- | :--- |
| TRUE	        | TRUE	        | FALSE
| TRUE	        | FALSE     	| TRUE
| FALSE	        | TRUE	        | TRUE
| FALSE	        | FALSE	        | FALSE


```java
public class ExemploXor {
    public static void main(String[] args) {
        boolean cond1 = (2 > 1);
        boolean cond2 = (2 > 2);
        boolean resultado = cond1 ^ cond2;
        System.out.println(resultado); // TRUE
    }
}
```


`Operador NOT (NEGAÇÃO)
O operador NOT é representado por ! e inverte o valor da condição. A tabela verdade é:`

| Condição	| Resultado |
| :--- | :--- |
|   TRUE	| FALSE     
|  FALSE	| TRUE



```java
public class ExemploNot {
    public static void main(String[] args) {
        boolean cond = (2 > 1);
        boolean resultado = !cond;
        System.out.println(resultado); // FALSE
    }
}


public class TesteOperadoresLogicos {
    public static void main(String[] args) {
        System.out.println("--- TESTE DE OPERADORES LÓGICOS ---");
        
        // Arrange (Preparação das variáveis)
        boolean a = true;
        boolean b = false;
        
        System.out.println("Valores Iniciais:");
        System.out.println("Variável 'a' = " + a);
        System.out.println("Variável 'b' = " + b);
        System.out.println("-----------------------------------");
        
        // Act & Assert (Ação e exibição)
        System.out.println("1. AND (&&) - Ambos precisam ser verdadeiros:");
        System.out.println("a && b -> " + (a && b)); // Esperado: FALSE
        
        System.out.println("\n2. OR (||) - Pelo menos um precisa ser verdadeiro:");
        System.out.println("a || b -> " + (a || b)); // Esperado: TRUE
        
        System.out.println("\n3. XOR (^) - Apenas um pode ser verdadeiro (exclusivo):");
        System.out.println("a ^ b -> " + (a ^ b));   // Esperado: TRUE
        
        System.out.println("\n4. NOT (!) - Inverte o valor booleano:");
        System.out.println("!a (negação de true)  -> " + (!a)); // Esperado: FALSE
        System.out.println("!b (negação de false) -> " + (!b)); // Esperado: TRUE
    }
}
```