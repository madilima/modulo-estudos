package br.com.konecta.repository;

import br.com.konecta.domain.Comunidade;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ComunidadeRepository extends JpaRepository<Comunidade, Long> {

    @Query("""
            SELECT c FROM Comunidade c
            WHERE LOWER(c.nome) LIKE LOWER(CONCAT('%', :busca, '%'))
            """)
    Page<Comunidade> buscarPorNome(@Param("busca") String busca, Pageable pageable);
}
