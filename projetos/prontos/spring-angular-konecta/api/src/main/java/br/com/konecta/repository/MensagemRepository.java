package br.com.konecta.repository;

import br.com.konecta.domain.Mensagem;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MensagemRepository extends JpaRepository<Mensagem, Long> {

    /** Mensagens enviadas ou recebidas pelo usuário. */
    @EntityGraph(attributePaths = {"remetente", "destinatario"})
    @Query("SELECT m FROM Mensagem m WHERE m.remetente.id = :usuarioId OR m.destinatario.id = :usuarioId")
    Page<Mensagem> buscarDoUsuario(@Param("usuarioId") Long usuarioId, Pageable pageable);

    /** Histórico entre os dois usuários, nos dois sentidos. */
    @EntityGraph(attributePaths = {"remetente", "destinatario"})
    @Query("""
            SELECT m FROM Mensagem m
            WHERE (m.remetente.id = :usuarioId AND m.destinatario.id = :outroId)
               OR (m.remetente.id = :outroId AND m.destinatario.id = :usuarioId)
            """)
    Page<Mensagem> buscarConversa(@Param("usuarioId") Long usuarioId,
                                  @Param("outroId") Long outroId,
                                  Pageable pageable);

    /** A última mensagem de cada conversa do usuário (uma por pessoa), na ordem de envio: a mais nova primeiro. */
    @EntityGraph(attributePaths = {"remetente", "destinatario"})
    @Query("""
            SELECT m FROM Mensagem m
            WHERE m.id IN (
                SELECT MAX(u.id) FROM Mensagem u
                WHERE u.remetente.id = :usuarioId OR u.destinatario.id = :usuarioId
                GROUP BY CASE WHEN u.remetente.id = :usuarioId THEN u.destinatario.id ELSE u.remetente.id END)
            ORDER BY m.id DESC
            """)
    List<Mensagem> buscarUltimasDasConversas(@Param("usuarioId") Long usuarioId);
}
