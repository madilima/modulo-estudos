## Lesson 13 - For Loop and Debug

### What is a For Loop?
`A for loop is a repetition structure that lets you run a block of code several times, as long as a condition is true. It is made up of three main parts:`

`Initialization`: Defines the loop's control variable.   
`Condition`: Determines when the loop should stop.   
`Increment`: Updates the control variable after each iteration.  
Structure of the For Loop
The basic syntax of the for loop is:

```java
for(initialization; condition; increment) {
    // code to be executed
}
```

### Basic For Loop Example
Let's create a simple example of a for loop that prints numbers from 1 to 5:

```java
public class TesteFor {
    public static void main(String[] args) {
        for(int i = 1; i <= 5; i++) {
            System.out.println(i);
        }
    }
}
```

### Iterating over Arrays
Now, let's apply the for loop to go through an array of characters. Suppose we have an array with the name "Pablo":

```java
char[] nome = {'P', 'a', 'b', 'l', 'o'};
for(int i = 0; i < nome.length; i++) {
    System.out.println(nome[i]);
}
```

### `Important`: Index Access
It's crucial to remember that array indices start at 0. Therefore, when iterating over an array, we must make sure the loop condition does not go beyond the array's size.

### Debugging the For Loop
Using debug is an excellent way to understand how the for loop works. You can add breakpoints and follow the code execution step by step. This helps identify problems, such as accessing indices outside the array's bounds.

### Debug Example
When debugging the for loop, you can observe:

`The value of the control variable in each iteration.`  
`The condition that determines whether the loop continues.`  
`What happens when the condition is no longer true.`

```java
public class TesteFor {
    public static void main(String[] args) {
        for(int i = 1; i <= 5; i++) {
            System.out.println(i);
        }
    }
}
```

```java
public class IterarArray {
    public static void main(String[] args) {
        char[] nome = {'P', 'a', 'b', 'l', 'o'};
        for(int i = 0; i < nome.length; i++) {
            System.out.println(nome[i]);
        }
    }
}
```