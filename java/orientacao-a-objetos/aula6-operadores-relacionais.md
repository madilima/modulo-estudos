
## Aula 06 - Operadores Relacionais com Testes Unitários

O que são Operadores Relacionais?
Os operadores relacionais são utilizados para comparar dois valores e retornar um resultado booleano (verdadeiro ou falso). Os principais operadores relacionais são:

> : maior que
>= : maior ou igual a
< : menor que
<= : menor ou igual a
== : igual a
!= : diferente de
Exemplos de Operadores Relacionais
Vamos ver alguns exemplos práticos com operadores relacionais. 


`Análise dos Resultados`
**3 > 7 retorna false porque 3 não é maior que 7.
3 >= 7 retorna false porque 3 não é maior nem igual a 7.
3 < 4 retorna true porque 3 é menor que 4.
3 <= 3 retorna true porque 3 é igual a 3.
4 != 5 retorna true porque 4 é diferente de 5.
4 != 4 retorna false porque 4 é igual a 4.
4 == 4 retorna true porque 4 é igual a 4.**

```java
public class OperadoresRelacionais {
    public static void main(String[] args) {
        System.out.println("--- TESTE DE OPERADORES RELACIONAIS ---");
        
        System.out.println("1. Maior que (>):");
        System.out.println("3 > 7  -> " + (3 > 7));   // false
        
        System.out.println("\n2. Maior ou igual (>=):");
        System.out.println("3 >= 7 -> " + (3 >= 7));  // false
        
        System.out.println("\n3. Menor que (<):");
        System.out.println("3 < 4  -> " + (3 < 4));   // true
        
        System.out.println("\n4. Menor ou igual (<=):");
        System.out.println("3 <= 3 -> " + (3 <= 3));  // true
        
        System.out.println("\n5. Diferente de (!=):");
        System.out.println("4 != 5 -> " + (4 != 5));  // true
        System.out.println("4 != 4 -> " + (4 != 4));  // false
        
        System.out.println("\n6. Igual a (==):");
        System.out.println("4 == 4 -> " + (4 == 4));  // true
    }
}
```

