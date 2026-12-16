package br.com.konecta.controller;

import br.com.konecta.controller.request.AlterarPermissoesRequest;
import br.com.konecta.controller.response.UsuarioAdminResponse;
import br.com.konecta.service.admin.AlterarPermissoesUsuarioService;
import br.com.konecta.service.admin.ExcluirUsuarioService;
import br.com.konecta.service.admin.ListarUsuariosAdminService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AdminControllerTest {

    @InjectMocks
    private AdminController tested;

    @Mock
    private ListarUsuariosAdminService listarUsuariosAdminService;

    @Mock
    private AlterarPermissoesUsuarioService alterarPermissoesUsuarioService;

    @Mock
    private ExcluirUsuarioService excluirUsuarioService;

    @Test
    void deveListarUsuarios() {
        Pageable pageable = PageRequest.of(0, 10);
        Page<UsuarioAdminResponse> pagina = new PageImpl<>(List.of(new UsuarioAdminResponse()));
        when(listarUsuariosAdminService.listar("ana", pageable)).thenReturn(pagina);

        assertSame(pagina, tested.listar("ana", pageable));
    }

    @Test
    void deveAlterarPermissoes() {
        AlterarPermissoesRequest request = new AlterarPermissoesRequest();
        UsuarioAdminResponse response = new UsuarioAdminResponse();
        when(alterarPermissoesUsuarioService.alterar(2L, request)).thenReturn(response);

        assertSame(response, tested.alterarPermissoes(2L, request));
    }

    @Test
    void deveExcluirUsuario() {
        tested.excluir(2L);

        verify(excluirUsuarioService).excluir(2L);
    }
}
