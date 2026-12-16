package br.com.konecta.repository;

import br.com.konecta.domain.Role;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.domain.Usuario;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    boolean existsByEmailIgnoreCase(String email);

    Optional<Usuario> findByEmailIgnoreCase(String email);

    Optional<Usuario> findByIdAndRole(Long id, Role role);

    boolean existsByIdAndRole(Long id, Role role);

    @Query("""
            SELECT u FROM Usuario u
            WHERE u.id <> :usuarioId
              AND u.role = :role
              AND (LOWER(u.nomeCompleto) LIKE LOWER(CONCAT('%', :busca, '%'))
                   OR LOWER(u.email) LIKE LOWER(CONCAT('%', :busca, '%')))
            """)
    Page<Usuario> buscarPorNomeOuEmail(@Param("usuarioId") Long usuarioId, @Param("role") Role role,
                                       @Param("busca") String busca, Pageable pageable);

    @Query("""
            SELECT u FROM Usuario u
            WHERE (u.id IN (SELECT a.destinatario.id FROM Amizade a
                            WHERE a.solicitante.id = :usuarioId AND a.status = :status)
                   OR u.id IN (SELECT a.solicitante.id FROM Amizade a
                               WHERE a.destinatario.id = :usuarioId AND a.status = :status))
              AND (LOWER(u.nomeCompleto) LIKE LOWER(CONCAT('%', :busca, '%'))
                   OR LOWER(u.email) LIKE LOWER(CONCAT('%', :busca, '%')))
            """)
    Page<Usuario> buscarAmigos(@Param("usuarioId") Long usuarioId, @Param("status") StatusAmizade status,
                               @Param("busca") String busca, Pageable pageable);
}
