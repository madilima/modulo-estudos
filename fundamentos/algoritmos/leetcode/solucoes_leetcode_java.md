# Soluções LeetCode em Java

Este documento reúne todos os problemas resolvidos nesta conversa, com código Java e explicação detalhada de cada um.

---

## 1. Remove Element

**Enunciado:** Dado um array `nums` e um inteiro `val`, remova in-place todas as ocorrências de `val`. A ordem dos elementos pode mudar. Retorne `k`, o número de elementos diferentes de `val`; os primeiros `k` elementos de `nums` devem conter os elementos que não são `val`.

```java
class Solution {
    public int removeElement(int[] nums, int val) {
        int k = 0;
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] != val) {
                nums[k] = nums[i];
                k++;
            }
        }
        return k;
    }
}
```

**Explicação:**
- `k` é um ponteiro que marca onde o próximo elemento válido deve ser escrito.
- `i` percorre o array; quando `nums[i] != val`, copiamos o valor para `nums[k]` e avançamos `k`.
- Elementos iguais a `val` são simplesmente ignorados (sobrescritos).
- Ao final, `nums[0..k-1]` contém todos os elementos válidos, e `k` é o total deles.

**Complexidade:** O(n) tempo, O(1) espaço extra.

---

## 2. Find the Index of the First Occurrence in a String (strStr)

**Enunciado:** Dadas as strings `needle` e `haystack`, retorne o índice da primeira ocorrência de `needle` em `haystack`, ou `-1` se não existir.

```java
class Solution {
    public int strStr(String haystack, String needle) {
        int n = haystack.length();
        int m = needle.length();
        
        for (int i = 0; i + m <= n; i++) {
            int j = 0;
            while (j < m && haystack.charAt(i + j) == needle.charAt(j)) {
                j++;
            }
            if (j == m) {
                return i;
            }
        }
        
        return -1;
    }
}
```

**Explicação:**
- `i` percorre todas as posições possíveis em `haystack` onde `needle` poderia começar (`i + m <= n` evita ultrapassar o limite).
- `j` compara caractere por caractere `needle` com a parte correspondente de `haystack`.
- Se `j` chegar a `m`, todos os caracteres bateram — retorna `i`.
- Se nenhuma posição funcionar, retorna `-1`.

**Complexidade:** O(n·m) no pior caso.

---

## 3. Search Insert Position

**Enunciado:** Dado um array ordenado de inteiros distintos e um valor `target`, retorne o índice se `target` for encontrado. Caso contrário, retorne o índice onde ele seria inserido em ordem. Deve ser O(log n).

```java
class Solution {
    public int searchInsert(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            
            if (nums[mid] == target) {
                return mid;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        return left;
    }
}
```

**Explicação:**
- Busca binária clássica com `left` e `right` delimitando o intervalo de busca.
- `mid` calculado evitando overflow.
- Se `nums[mid] == target`, retorna `mid`.
- Se `nums[mid] < target`, move `left` para a direita; caso contrário, move `right` para a esquerda.
- Quando o loop termina sem encontrar o valor, `left` aponta exatamente para a posição correta de inserção.

**Complexidade:** O(log n).

---

## 4. Length of Last Word

**Enunciado:** Dada uma string `s` com palavras e espaços, retorne o tamanho da última palavra.

```java
class Solution {
    public int lengthOfLastWord(String s) {
        int i = s.length() - 1;
        
        // Pula os espaços no final da string
        while (i >= 0 && s.charAt(i) == ' ') {
            i--;
        }
        
        // Conta os caracteres da última palavra
        int length = 0;
        while (i >= 0 && s.charAt(i) != ' ') {
            length++;
            i--;
        }
        
        return length;
    }
}
```

**Explicação:**
- Percorre a string de trás para frente.
- Primeiro `while`: pula espaços finais até encontrar um caractere de palavra.
- Segundo `while`: conta os caracteres da última palavra até encontrar um espaço ou o início da string.

**Complexidade:** O(n).

---

## 5. Plus One

**Enunciado:** Um inteiro grande é representado por um array `digits` (do dígito mais significativo ao menos significativo, sem zeros à esquerda). Incremente o número em 1 e retorne o array resultante.

```java
class Solution {
    public int[] plusOne(int[] digits) {
        int n = digits.length;
        
        for (int i = n - 1; i >= 0; i--) {
            if (digits[i] < 9) {
                digits[i]++;
                return digits;
            }
            digits[i] = 0;
        }
        
        // Se chegou aqui, todos os dígitos eram 9 (ex: [9,9,9] -> [1,0,0,0])
        int[] result = new int[n + 1];
        result[0] = 1;
        return result;
    }
}
```

**Explicação:**
- Percorre o array de trás para frente (dígito menos significativo primeiro).
- Se o dígito for menor que 9, soma 1 e retorna imediatamente.
- Se o dígito for 9, vira 0 e o "vai um" é propagado para o dígito anterior.
- Se todos os dígitos eram 9, cria um novo array com 1 posição a mais, com `1` na frente.

**Complexidade:** O(n).

---

## 6. Add Binary

**Enunciado:** Dadas duas strings binárias `a` e `b`, retorne a soma delas como uma string binária.

```java
class Solution {
    public String addBinary(String a, String b) {
        StringBuilder result = new StringBuilder();
        int i = a.length() - 1;
        int j = b.length() - 1;
        int carry = 0;
        
        while (i >= 0 || j >= 0 || carry != 0) {
            int sum = carry;
            
            if (i >= 0) {
                sum += a.charAt(i) - '0';
                i--;
            }
            if (j >= 0) {
                sum += b.charAt(j) - '0';
                j--;
            }
            
            result.append(sum % 2);
            carry = sum / 2;
        }
        
        return result.reverse().toString();
    }
}
```

**Explicação:**
- `i` e `j` percorrem `a` e `b` da direita para a esquerda (soma como fazemos na mão).
- `carry` guarda o "vai um" entre colunas.
- Em cada iteração soma os dígitos correspondentes (mais o carry), anexa `sum % 2` ao resultado e atualiza `carry = sum / 2`.
- Como o resultado é construído do menos para o mais significativo, é necessário **reverter** a string no final.

**Complexidade:** O(max(n, m)).

---

## 7. Sqrt(x)

**Enunciado:** Dado um inteiro não negativo `x`, retorne a raiz quadrada de `x` arredondada para baixo. Não é permitido usar funções de potência prontas.

```java
class Solution {
    public int mySqrt(int x) {
        if (x < 2) {
            return x;
        }
        
        long left = 1;
        long right = x / 2;
        long ans = 1;
        
        while (left <= right) {
            long mid = left + (right - left) / 2;
            long square = mid * mid;
            
            if (square == x) {
                return (int) mid;
            } else if (square < x) {
                ans = mid;
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        return (int) ans;
    }
}
```

**Explicação:**
- Casos especiais: `x < 2` retorna o próprio `x`.
- Busca binária entre `1` e `x/2` (a raiz nunca é maior que `x/2` para `x >= 2`).
- Usa `long` para evitar overflow em `mid * mid`.
- `ans` guarda o maior `mid` cujo quadrado não ultrapassa `x` — essa é a resposta final.

**Complexidade:** O(log x).

---

## 8. Climbing Stairs

**Enunciado:** É preciso `n` passos para subir uma escada. A cada vez você pode subir 1 ou 2 degraus. De quantas formas distintas você pode chegar ao topo?

```java
class Solution {
    public int climbStairs(int n) {
        if (n <= 2) {
            return n;
        }
        
        int prev2 = 1; // formas de chegar no degrau 1
        int prev1 = 2; // formas de chegar no degrau 2
        
        for (int i = 3; i <= n; i++) {
            int current = prev1 + prev2;
            prev2 = prev1;
            prev1 = current;
        }
        
        return prev1;
    }
}
```

**Explicação:**
- É a sequência de Fibonacci disfarçada: `formas(i) = formas(i-1) + formas(i-2)`.
- Casos base: `formas(1) = 1`, `formas(2) = 2`.
- Usa apenas duas variáveis (`prev1`, `prev2`) para economizar memória, em vez de um array completo.

**Complexidade:** O(n) tempo, O(1) espaço.

---

## 9. Remove Duplicates from Sorted List

**Enunciado:** Dada a `head` de uma lista encadeada ordenada, remova todas as duplicatas de forma que cada elemento apareça apenas uma vez. Retorne a lista ordenada.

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
    public ListNode deleteDuplicates(ListNode head) {
        ListNode current = head;
        
        while (current != null && current.next != null) {
            if (current.val == current.next.val) {
                current.next = current.next.next;
            } else {
                current = current.next;
            }
        }
        
        return head;
    }
}
```

**Explicação:**
- Como a lista já está ordenada, duplicatas são sempre vizinhas.
- Se `current.val == current.next.val`, "pula" o nó duplicado (`current.next = current.next.next`) sem avançar `current`, pois pode haver mais de uma duplicata seguida.
- Se forem diferentes, avança `current` normalmente.
- `head` não muda, pois só removemos nós depois dele.

**Complexidade:** O(n) tempo, O(1) espaço extra.

---

*Documento gerado a partir da conversa sobre soluções de problemas do LeetCode em Java.*
