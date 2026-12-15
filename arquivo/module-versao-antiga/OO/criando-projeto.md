## Project Lesson
### Creating a project to implement the exercise

### *Creating the Maven Project*
**Start the IDE:** Open your development environment.  
**New Project:** Go to the File menu and select New Project.
**Select Maven:** In the window that opens, choose the Maven option, which should be selected by default. Click Next to continue.  
**Standard Structure:** Maven will create a standard project structure, which includes a file called pom.xml.

### *Project Structure*
When comparing a Maven project with a conventional project, you'll notice a few differences:

**The Maven project contains the src/main/java folder for the source code and src/test/java for the tests.**  
**The pom.xml file is crucial for managing the project's dependencies and configurations.**

## Creating Classes and Tests

**Create the Exemplo Class:** Inside the `src/main/`java folder, create a new class called Exemplo:

```java
public class Exemplo {
    public boolean getExemplo() {
        return true;
    }
}
```

**Create the Test Class:** Now, create a test class called ExemploTeste in the `src/test/java` folder:

```java
import static org.junit.Assert.assertTrue;
import org.junit.Test;

public class ExemploTeste {
    @Test
    public void deveRetornarTrueNoExemplo() {
        Exemplo exemplo = new Exemplo();
        assertTrue(exemplo.getExemplo());
    }
}
```

```java
public class Exemplo {
    public boolean getExemplo() {
        return true;
    }
}

public class ExemploTeste {
    public static void main(String[] args) {
        Exemplo exemplo = new Exemplo();
        System.out.println(exemplo.getExemplo()); // Should print true
    }
}
```