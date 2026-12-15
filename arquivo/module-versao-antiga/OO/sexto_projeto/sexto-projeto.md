## Project - Dictionary

In this exercise, we will model a dictionary that stores words in Portuguese and their respective translation into English, as well as words in English and their equivalent in Portuguese.

### Dicionario.java Class

This will be the central class of the application and must have only the methods explained below as public:

### **adicionarPalavra()**

Initially, our dictionary will be empty and, through this method, we register the words. The parameters of this method must be the word of type String, the translation of this word, also of type String, and the dictionary it will be linked to, of type TipoDicionario.

Finally, the method must have the following signature:

`public void adicionarPalavra(String palavra, String traducao, TipoDicionario dicionario)`

### **traduzir()**
This method will take as parameters the word whose translation is being sought and the dictionary in which it should be searched.

When the word does not exist in the searched dictionary, the system must throw an `unchecked` exception called `PalavraNaoEncontradaException`.

The system must also translate the word without distinguishing between uppercase and lowercase letters.

Finally, the method must have the following signature:

`public String traduzir(String palavra, TipoDicionario dicionarioDeBusca)`

### TipoDicionario.java Enumerator
This enumerator will be used to classify the English and Portuguese dictionaries. Therefore, its values must be INGLES and PORTUGUES.

### Maps

The Map resources, as seen in class, must be used to register the words, where the key is the searched word and the value is its translation. As a final tip, create a map for the Portuguese words and a map for the English words.

### *Example Test*

```java
@Test
public void deveTraduzirCarroELivroDoInglesParaPortuguesEDoPortuguesParaOIngles() {
    Dicionario dicionario = new Dicionario();
    dicionario.adicionarPalavra("Carro", "Car", TipoDicionario.INGLES);
    dicionario.adicionarPalavra("Livro", "Book", TipoDicionario.INGLES);
    dicionario.adicionarPalavra("Tiger", "Tigre", TipoDicionario.PORTUGUES);
    dicionario.adicionarPalavra("Paper", "Papel", TipoDicionario.PORTUGUES);

    assertEquals("Car", dicionario.traduzir("carro", TipoDicionario.INGLES));
    assertEquals("Book", dicionario.traduzir("lIVRO", TipoDicionario.INGLES));

    assertEquals("Papel", dicionario.traduzir("pApEr", TipoDicionario.PORTUGUES));
    assertEquals("Tigre", dicionario.traduzir("TIGER", TipoDicionario.PORTUGUES));
}

@Test(expected = PalavraNaoEncontradaException.class)
public void deveLancarExceptionQuandoUmaPalavraNaoForEncontrada() {
    Dicionario dicionario = new Dicionario();
    dicionario.adicionarPalavra("Carro", "Car", TipoDicionario.INGLES);
    dicionario.adicionarPalavra("Livro", "Book", TipoDicionario.INGLES);

    String traducao = dicionario.traduzir("Caneta", TipoDicionario.INGLES);
}
```

### Mandatory Classes

The submitted solution must contain .java files in `src/main/java` with the following class names:

>Dicionario  
TipoDicionario  
PalavraNaoEncontradaException

The CI pipeline validates the presence of these files as listed in expected_classes.txt at the root of the repository.

### Mandatory Tests

The submitted solution must contain unit tests with the following names:

>deveTraduzirCarroELivroDoInglesParaPortuguesEDoPortuguesParaOIngles  
deveLancarExceptionQuandoUmaPalavraNaoForEncontrada