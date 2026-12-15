## Lesson 05 - Logical Operators with Unit Tests


Review of Boolean Variables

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

`Truth Table of the Logical Operators
AND Operator
The AND operator is represented by && and returns true only if both conditions are true. The truth table is:`

| Condition 1	| Condition 2	| Result |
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

`OR Operator
The OR operator is represented by || and returns true if at least one of the conditions is true. The truth table is:`

| Condition 1	| Condition 2	| Result |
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


`XOR Operator (Exclusive OR)
The XOR operator is represented by ^ and returns true if exactly one of the conditions is true. The truth table is:`

| Condition 1	| Condition 2	| Result |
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


`NOT Operator (NEGATION)
The NOT operator is represented by ! and inverts the value of the condition. The truth table is:`

| Condition	| Result |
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
        System.out.println("--- LOGICAL OPERATORS TEST ---");
        
        // Arrange (Preparing the variables)
        boolean a = true;
        boolean b = false;
        
        System.out.println("Initial Values:");
        System.out.println("Variable 'a' = " + a);
        System.out.println("Variable 'b' = " + b);
        System.out.println("-----------------------------------");
        
        // Act & Assert (Action and display)
        System.out.println("1. AND (&&) - Both must be true:");
        System.out.println("a && b -> " + (a && b)); // Expected: FALSE
        
        System.out.println("\n2. OR (||) - At least one must be true:");
        System.out.println("a || b -> " + (a || b)); // Expected: TRUE
        
        System.out.println("\n3. XOR (^) - Only one can be true (exclusive):");
        System.out.println("a ^ b -> " + (a ^ b));   // Expected: TRUE
        
        System.out.println("\n4. NOT (!) - Inverts the boolean value:");
        System.out.println("!a (negation of true)  -> " + (!a)); // Expected: FALSE
        System.out.println("!b (negation of false) -> " + (!b)); // Expected: TRUE
    }
}
```