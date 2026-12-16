package br.com.konecta.repository;

import br.com.konecta.domain.MembroComunidade;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface MembroComunidadeRepository extends JpaRepository<MembroComunidade, Long> {

    boolean existsByComunidadeIdAndUsuarioId(Long comunidadeId, Long usuarioId);

    Optional<MembroComunidade> findByComunidadeIdAndUsuarioId(Long comunidadeId, Long usuarioId);

    long countByComunidadeId(Long comunidadeId);

    @EntityGraph(attributePaths = "usuario")
    Page<MembroComunidade> findByComunidadeId(Long comunidadeId, Pageable pageable);

    void deleteByComunidadeId(Long comunidadeId);

    void deleteByUsuarioId(Long usuarioId);
}
