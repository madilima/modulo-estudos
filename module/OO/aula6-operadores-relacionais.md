
## Lesson 06 - Relational Operators with Unit Tests

What are Relational Operators?
Relational operators are used to compare two values and return a boolean result (true or false). The main relational operators are:

> : greater than
>= : greater than or equal to
< : less than
<= : less than or equal to
== : equal to
!= : not equal to
Examples of Relational Operators
Let's look at some practical examples with relational operators. 


`Analysis of the Results`
**3 > 7 returns false because 3 is not greater than 7.
3 >= 7 returns false because 3 is neither greater than nor equal to 7.
3 < 4 returns true because 3 is less than 4.
3 <= 3 returns true because 3 is equal to 3.
4 != 5 returns true because 4 is different from 5.
4 != 4 returns false because 4 is equal to 4.
4 == 4 returns true because 4 is equal to 4.**

```java
public class OperadoresRelacionais {
    public static void main(String[] args) {
        System.out.println("--- RELATIONAL OPERATORS TEST ---");
        
        System.out.println("1. Greater than (>):");
        System.out.println("3 > 7  -> " + (3 > 7));   // false
        
        System.out.println("\n2. Greater than or equal (>=):");
        System.out.println("3 >= 7 -> " + (3 >= 7));  // false
        
        System.out.println("\n3. Less than (<):");
        System.out.println("3 < 4  -> " + (3 < 4));   // true
        
        System.out.println("\n4. Less than or equal (<=):");
        System.out.println("3 <= 3 -> " + (3 <= 3));  // true
        
        System.out.println("\n5. Not equal to (!=):");
        System.out.println("4 != 5 -> " + (4 != 5));  // true
        System.out.println("4 != 4 -> " + (4 != 4));  // false
        
        System.out.println("\n6. Equal to (==):");
        System.out.println("4 == 4 -> " + (4 == 4));  // true
    }
}
```

