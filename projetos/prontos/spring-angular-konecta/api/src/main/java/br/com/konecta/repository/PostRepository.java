package br.com.konecta.repository;

import br.com.konecta.controller.response.TagEmAltaResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.domain.Visibilidade;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface PostRepository extends JpaRepository<Post, Long> {

    /** Posts que aparecem no feed: os do próprio usuário e os dos amigos. */
    String DO_FEED = """
            (p.autor.id = :usuarioId
               OR p.autor.id IN (SELECT a.destinatario.id FROM Amizade a
                                 WHERE a.solicitante.id = :usuarioId AND a.status = :status)
               OR p.autor.id IN (SELECT a.solicitante.id FROM Amizade a
                                 WHERE a.destinatario.id = :usuarioId AND a.status = :status))
            """;

    @EntityGraph(attributePaths = {"autor", "comunidade"})
    @Query("SELECT p FROM Post p WHERE " + DO_FEED)
    Page<Post> buscarFeed(@Param("usuarioId") Long usuarioId,
                          @Param("status") StatusAmizade status,
                          Pageable pageable);

    @EntityGraph(attributePaths = {"autor", "comunidade"})
    @Query("SELECT p FROM Post p JOIN p.tags t WHERE t = :tag AND " + DO_FEED)
    Page<Post> buscarFeedPorTag(@Param("usuarioId") Long usuarioId,
                                @Param("status") StatusAmizade status,
                                @Param("tag") String tag,
                                Pageable pageable);

    @Query("""
            SELECT new br.com.konecta.controller.response.TagEmAltaResponse(t, COUNT(p))
            FROM Post p JOIN p.tags t
            WHERE """ + DO_FEED + """
            GROUP BY t
            ORDER BY COUNT(p) DESC, t ASC
            """)
    List<TagEmAltaResponse> buscarTagsEmAlta(@Param("usuarioId") Long usuarioId,
                                             @Param("status") StatusAmizade status,
                                             Pageable limite);

    @EntityGraph(attributePaths = {"autor", "comunidade"})
    Page<Post> findByAutorId(Long autorId, Pageable pageable);

    @EntityGraph(attributePaths = {"autor", "comunidade"})
    Page<Post> findByAutorIdAndVisibilidade(Long autorId, Visibilidade visibilidade, Pageable pageable);

    @EntityGraph(attributePaths = {"autor", "comunidade"})
    Page<Post> findByAutorIdAndImagemIsNotNull(Long autorId, Pageable pageable);

    @EntityGraph(attributePaths = {"autor", "comunidade"})
    Page<Post> findByAutorIdAndVisibilidadeAndImagemIsNotNull(Long autorId, Visibilidade visibilidade,
                                                              Pageable pageable);

    @EntityGraph(attributePaths = {"autor", "comunidade"})
    Page<Post> findByComunidadeId(Long comunidadeId, Pageable pageable);

    void deleteByAutorId(Long autorId);

    void deleteByComunidadeId(Long comunidadeId);
}
