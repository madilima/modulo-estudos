package br.com.konecta.controller;

import br.com.konecta.controller.request.LoginRequest;
import br.com.konecta.controller.response.LoginResponse;
import br.com.konecta.service.auth.LoginService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class LoginControllerTest {

    @InjectMocks
    private LoginController tested;

    @Mock
    private LoginService loginService;

    @Test
    void deveFazerLogin() {
        LoginRequest request = new LoginRequest();
        LoginResponse response = new LoginResponse("token", 600L, "USER");
        when(loginService.login(request)).thenReturn(response);

        assertSame(response, tested.login(request));
    }
}
