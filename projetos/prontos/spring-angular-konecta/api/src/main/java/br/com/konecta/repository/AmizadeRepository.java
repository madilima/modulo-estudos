package br.com.konecta.repository;

import br.com.konecta.domain.Amizade;
import br.com.konecta.domain.StatusAmizade;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface AmizadeRepository extends JpaRepository<Amizade, Long> {

    @EntityGraph(attributePaths = "solicitante")
    List<Amizade> findByDestinatarioIdAndStatusOrderByDataSolicitacaoDesc(Long destinatarioId, StatusAmizade status);

    Optional<Amizade> findByIdAndDestinatarioIdAndStatus(Long id, Long destinatarioId, StatusAmizade status);

    boolean existsBySolicitanteIdAndDestinatarioIdAndStatus(Long solicitanteId, Long destinatarioId, StatusAmizade status);

    @Query("""
            SELECT a FROM Amizade a
            WHERE (a.solicitante.id = :usuarioId AND a.destinatario.id = :outroId)
               OR (a.solicitante.id = :outroId AND a.destinatario.id = :usuarioId)
            """)
    Optional<Amizade> buscarEntre(@Param("usuarioId") Long usuarioId, @Param("outroId") Long outroId);

    void deleteBySolicitanteIdOrDestinatarioId(Long solicitanteId, Long destinatarioId);
}
