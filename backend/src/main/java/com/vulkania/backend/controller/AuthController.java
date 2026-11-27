package com.vulkania.backend.controller;

import com.vulkania.backend.model.Usuario;
import com.vulkania.backend.repository.UsuarioRepository;
import com.vulkania.backend.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UsuarioRepository usuarioRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UsuarioRepository usuarioRepo, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.usuarioRepo = usuarioRepo;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/registro")
    public ResponseEntity<?> registrar(@RequestBody Map<String, String> body) {
        String correo = body.getOrDefault("correo", body.get("email"));
        if (correo == null || usuarioRepo.findByCorreo(correo).isPresent()) {
            return ResponseEntity.badRequest().body("El correo ya está registrado.");
        }

        Usuario u = new Usuario();
        u.setNombre(body.get("nombre"));
        u.setRut(body.get("rut"));
        u.setCorreo(correo);
        u.setPassword(passwordEncoder.encode(body.get("password")));
        u.setRol("USER");
        usuarioRepo.save(u);

        return ResponseEntity.ok(Map.of("mensaje", "Usuario registrado correctamente"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String correo = body.get("correo");
        String password = body.get("password");

        return usuarioRepo.findByCorreo(correo)
                .filter(u -> passwordEncoder.matches(password, u.getPassword()))
                .map(u -> {
                    String token = jwtUtil.generarToken(u.getCorreo(), u.getRol());
                    return ResponseEntity.ok(Map.of(
                            "token", token,
                            "rol", u.getRol(),
                            "correo", u.getCorreo(),
                            "nombre", u.getNombre()
                    ));
                })
                .orElse(ResponseEntity.status(401).build());
    }
}