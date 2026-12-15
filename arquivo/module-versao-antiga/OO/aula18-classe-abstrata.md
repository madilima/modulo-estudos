## Lesson 18 - Abstract Class and Abstract Method

### What is an Abstract Class?

An abstract class is a class that cannot be instantiated directly. It serves as a template for other classes, which will inherit its characteristics and behaviors. In the example we used, the `Celular` class is an abstract class, while `Galaxy S20` and `Nokia` are concrete classes that extend it.

### Abstract Class Example
To define an abstract class in Java, we use the `abstract` keyword:

```java
public abstract class Celular {
    // Common attributes and methods
}
```

### Abstract Method
An abstract method is a method that has no implementation in the abstract class. Subclasses are required to implement this method. For example, we can define an abstract method `conectarOperadora` in the `Celular` class:

### Abstract Method Example

```java
public abstract void conectarOperadora();
```

### Class Hierarchy
In the class hierarchy, `Celular` is an abstraction, and the concrete classes, such as `Galaxy` S20 and `Nokia`, must implement the abstract methods defined in the parent class. This ensures that all phones have the functionality to connect to a carrier, but each one can implement it differently.

### Implementation in Subclasses

```java 
public class GalaxyS20 extends Celular {
    @Override
    public void conectarOperadora() {
        // Specific implementation for Galaxy S20
    }
}

public class Nokia extends Celular {
    @Override
    public void conectarOperadora() {
        // Specific implementation for Nokia
    }
}
```

```java
public abstract class Celular {
    public abstract void conectarOperadora();
}

public class GalaxyS20 extends Celular {
    @Override
    public void conectarOperadora() {
        System.out.println("Connecting Galaxy S20 to the carrier.");
    }
}

public class Nokia extends Celular {
    @Override
    public void conectarOperadora() {
        System.out.println("Connecting Nokia to the carrier.");
    }
}

public class Main {
    public static void main(String[] args) {
        Celular galaxy = new GalaxyS20();
        galaxy.conectarOperadora();
        Celular nokia = new Nokia();
        nokia.conectarOperadora();
    }
}
```