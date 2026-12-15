package delivery;

import java.util.Collection;
import java.util.Comparator;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

public class Cardapio {

    private final Map<String, Prato> pratos = new LinkedHashMap<>();   // código -> prato, na ordem de cadastro

    public Cardapio adicionar(Prato prato) {
        if (pratos.putIfAbsent(prato.codigo(), prato) != null) {
            throw new IllegalArgumentException("Código repetido: " + prato.codigo());
        }
        return this;   // devolver "this" permite encadear: cardapio.adicionar(a).adicionar(b)
    }

    public Optional<Prato> buscar(String codigo) {
        return Optional.ofNullable(pratos.get(codigo));
    }

    public Collection<Prato> pratos() {
        return List.copyOf(pratos.values());
    }

    /** Agrupa por categoria. EnumMap: mapa otimizado para chaves enum, na ordem do enum. */
    public Map<Categoria, List<Prato>> porCategoria() {
        return pratos.values().stream().collect(Collectors.groupingBy(
                Prato::categoria, () -> new EnumMap<>(Categoria.class), Collectors.toList()));
    }

    public List<Prato> maisBaratos(Categoria categoria, int quantidade) {
        return pratos.values().stream()
                .filter(p -> p.categoria() == categoria)
                .sorted(Comparator.comparing(Prato::preco).thenComparing(Prato::nome))
                .limit(quantidade)
                .toList();
    }
}
