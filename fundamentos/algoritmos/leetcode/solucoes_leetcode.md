# Soluções LeetCode — Java & C++

Compilação de todos os problemas resolvidos e explicados neste chat.

---

## 1. Two Sum

Dado um array de inteiros `nums` e um inteiro `target`, retorne os índices dos dois números que somam `target`. Pode-se assumir que existe exatamente uma solução, e o mesmo elemento não pode ser usado duas vezes.

### C++

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen; // value -> index
        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];
            if (seen.count(complement)) {
                return {seen[complement], i};
            }
            seen[nums[i]] = i;
        }
        return {}; // no solution found
    }
};
```

### Java

```java
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>(); // value -> index
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (seen.containsKey(complement)) {
                return new int[] { seen.get(complement), i };
            }
            seen.put(nums[i], i);
        }
        return new int[] {}; // no solution found
    }
}
```

### Explicação

Usamos um `HashMap`/`unordered_map` para guardar `valor → índice` de cada número já visto. Para cada elemento, calculamos o `complement` (`target - nums[i]`) e verificamos se ele já apareceu antes no mapa:

- Se sim, encontramos o par — retornamos os dois índices.
- Se não, guardamos o número atual no mapa e seguimos.

Isso evita comparar todos os pares (O(n²)) e resolve o problema em uma única passada.

**Complexidade:** Tempo O(n), Espaço O(n).

---

## 2. Palindrome Number

Dado um inteiro `x`, retorne `true` se `x` é um palíndromo.

```java
class Solution {
    public boolean isPalindrome(int x) {
        if (x < 0 || (x % 10 == 0 && x != 0)) {
            return false;
        }

        int reverted = 0;
        while (x > reverted) {
            reverted = reverted * 10 + x % 10;
            x /= 10;
        }

        return x == reverted || x == reverted / 10;
    }
}
```

### Explicação

Em vez de converter o número inteiro para string, reconstruímos apenas **metade** do número invertido e comparamos com a outra metade.

1. Números negativos e números terminados em `0` (exceto o próprio `0`) nunca são palíndromos.
2. Reverte-se o número dígito a dígito enquanto `x > reverted`.
3. Se o número tem quantidade par de dígitos, `x == reverted`. Se ímpar, descarta-se o dígito do meio com `reverted / 10`.

**Complexidade:** Tempo O(log₁₀ x), Espaço O(1).

---

## 3. Roman to Integer

Dado um numeral romano, converta-o para inteiro.

```java
class Solution {
    public int romanToInt(String s) {
        Map<Character, Integer> values = new HashMap<>();
        values.put('I', 1);
        values.put('V', 5);
        values.put('X', 10);
        values.put('L', 50);
        values.put('C', 100);
        values.put('D', 500);
        values.put('M', 1000);

        int total = 0;
        int n = s.length();

        for (int i = 0; i < n; i++) {
            int current = values.get(s.charAt(i));

            if (i + 1 < n && current < values.get(s.charAt(i + 1))) {
                total -= current;
            } else {
                total += current;
            }
        }

        return total;
    }
}
```

### Explicação

Percorremos a string comparando o valor do símbolo atual com o do próximo:

- Se o valor atual é **menor** que o do próximo símbolo (ex: `I` antes de `V` em `IV`), é um caso de subtração.
- Caso contrário, somamos normalmente.

**Complexidade:** Tempo O(n), Espaço O(1) (mapa fixo de 7 entradas).

---

## 4. Longest Common Prefix

Encontre o maior prefixo comum entre um array de strings. Se não houver, retorne `""`.

```java
class Solution {
    public String longestCommonPrefix(String[] strs) {
        if (strs == null || strs.length == 0) {
            return "";
        }

        String prefix = strs[0];

        for (int i = 1; i < strs.length; i++) {
            while (!strs[i].startsWith(prefix)) {
                prefix = prefix.substring(0, prefix.length() - 1);
                if (prefix.isEmpty()) {
                    return "";
                }
            }
        }

        return prefix;
    }
}
```

### Explicação

Começamos assumindo que a primeira string inteira é o prefixo comum, e vamos encolhendo esse prefixo (removendo o último caractere) toda vez que ele não bater com o início de alguma outra string do array.

**Complexidade:** Tempo O(S), onde S é a soma de todos os caracteres; Espaço O(1) extra.

---

## 5. Valid Parentheses

Dada uma string contendo apenas `(`, `)`, `{`, `}`, `[`, `]`, determine se ela é válida (parênteses abertos fechados corretamente, na ordem correta, e cada fechamento tem uma abertura correspondente).

```java
class Solution {
    public boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();

        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) {
                    return false;
                }

                char top = stack.pop();
                if ((c == ')' && top != '(') ||
                    (c == '}' && top != '{') ||
                    (c == ']' && top != '[')) {
                    return false;
                }
            }
        }

        return stack.isEmpty();
    }
}
```

### Explicação

Usamos uma **pilha** (`ArrayDeque`). Toda abertura é empilhada; toda vez que encontramos um fechamento, comparamos com o topo da pilha (o último aberto). Se não bater, é inválido. No final, a pilha deve estar vazia (todos os abertos foram fechados).

**Complexidade:** Tempo O(n), Espaço O(n) no pior caso.

---

## 6. Merge Two Sorted Lists

Dadas as cabeças de duas listas ligadas ordenadas, mescle-as em uma única lista ordenada, reaproveitando os nós existentes (splicing).

```java
/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */
class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        ListNode dummy = new ListNode(-1);
        ListNode current = dummy;

        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                current.next = list1;
                list1 = list1.next;
            } else {
                current.next = list2;
                list2 = list2.next;
            }
            current = current.next;
        }

        current.next = (list1 != null) ? list1 : list2;

        return dummy.next;
    }
}
```

### Explicação

Como as duas listas já estão ordenadas, comparamos os nós da frente de cada lista e "costuramos" (splicing) o menor deles na lista resultante, usando um nó fictício (`dummy`) para simplificar a construção. Quando uma das listas acaba, anexamos o restante da outra de uma vez.

**Complexidade:** Tempo O(n + m), Espaço O(1) extra.

---

## 7. Remove Duplicates from Sorted Array

Dado um array ordenado em ordem não decrescente, remova as duplicatas *in-place* de forma que cada elemento único apareça só uma vez, mantendo a ordem relativa. Retorne `k`, o número de elementos únicos.

```java
class Solution {
    public int removeDuplicates(int[] nums) {
        if (nums.length == 0) {
            return 0;
        }

        int slow = 0;

        for (int fast = 1; fast < nums.length; fast++) {
            if (nums[fast] != nums[slow]) {
                slow++;
                nums[slow] = nums[fast];
            }
        }

        return slow + 1;
    }
}
```

### Explicação

Técnica de **dois ponteiros** (slow/fast). Como o array está ordenado, duplicatas ficam sempre agrupadas. `slow` marca a posição do último elemento único escrito; `fast` percorre o array procurando o próximo valor diferente. Quando encontra, `slow` avança e o valor é copiado para essa posição, compactando o array.

**Complexidade:** Tempo O(n), Espaço O(1) — modificação in-place.

---

## Conceitos gerais explicados

### `HashMap<>` (Java)

`HashMap` é uma estrutura de dados que implementa a interface `Map`, guardando pares **chave → valor** com busca, inserção e verificação em tempo médio O(1) (graças ao *hashing*).

```java
Map<Character, Integer> values = new HashMap<>();
```

- `Map<Character, Integer>` é o tipo declarado (a interface), com os *generics* especificando o tipo da chave (`Character`) e do valor (`Integer`).
- `new HashMap<>()` é a implementação concreta sendo criada.
- Boa prática: declarar do lado esquerdo com a interface (`Map`) e instanciar do lado direito com a implementação (`HashMap`), permitindo trocar a implementação facilmente no futuro.

Principais operações:
```java
map.put(chave, valor);       // insere ou atualiza
map.get(chave);               // busca o valor de uma chave
map.containsKey(chave);       // verifica se a chave existe
```

### O parâmetro `s`

`s` é apenas o nome de uma variável/parâmetro do tipo `String`, convenção comum em problemas de código para abreviar "string". Não tem significado especial — poderia se chamar qualquer outra coisa.

Métodos comuns usados:
```java
s.length()      // tamanho da string
s.charAt(i)     // caractere na posição i
s.toCharArray() // converte a string em um array de char
```
