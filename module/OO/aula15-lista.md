## Lesson 15 - Lists and Debug

### *Creating a List*

To start, let's create a list of strings. In Java, we use the `ArrayList` class for this:

```java
import java.util.ArrayList;
import java.util.List;

public class ExemplosListas {
    public static void main(String[] args) {
        List<String> nomes = new ArrayList<>();
    }
}
```

### Adding Elements
To add elements to the list, we use the `add` method:

```java
nomes.add("Pablo");
nomes.add("César");
```

We can check the size of the list with the `size` method:
```java
System.out.println(nomes.size()); // Output: 2
```
### *Printing Elements*
To print a specific element, we use the `get` method, which takes the element's index:

```java
System.out.println(nomes.get(1)); // Output: César
```

### *Using a Loop to Print*
To print all the elements of the list, we can use a `for` loop:

```java 
for (int i = 0; i < nomes.size(); i++) {
    System.out.println(nomes.get(i));
}
```
Or, more elegantly, we can use the `for-each` loop:

```java
for (String nome : nomes) {
    System.out.println(nome);
}
```

### *Removing Elements*
To remove an element, we use the `remove` method, passing the index of the element to be removed:

```java
nomes.remove(1); // Removes the element at position 1
```

### *Clearing the List*
We can clear all the elements of the list with the `clear` method:

```java 
nomes.clear();
```

```java
import java.util.ArrayList;
import java.util.List;

public class ExemplosListas {
    public static void main(String[] args) {
        List<String> nomes = new ArrayList<>();
        nomes.add("Pablo");
        nomes.add("César");
        System.out.println(nomes.size()); // Output: 2
        System.out.println(nomes.get(1)); // Output: César
        for (String nome : nomes) {
            System.out.println(nome);
        }
        nomes.remove(1); // Removes the element at position 1
        System.out.println(nomes.size()); // Output: 1
    }
}
```