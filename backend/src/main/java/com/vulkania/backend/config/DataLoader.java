package com.vulkania.backend.config;

import com.vulkania.backend.model.Producto;
import com.vulkania.backend.model.Usuario;
import com.vulkania.backend.repository.ProductoRepository;
import com.vulkania.backend.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {
    private final UsuarioRepository usuarioRepo;
    private final ProductoRepository productoRepo;
    private final PasswordEncoder passwordEncoder;

    public DataLoader(UsuarioRepository usuarioRepo, ProductoRepository productoRepo, PasswordEncoder passwordEncoder) {
        this.usuarioRepo = usuarioRepo;
        this.productoRepo = productoRepo;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (usuarioRepo.count() == 0) {
            Usuario admin = new Usuario();
            admin.setNombre("Administrador Vulkania");
            admin.setRut("111111111");
            admin.setCorreo("admin@vulkania.cl");
            admin.setPassword(passwordEncoder.encode("123456"));
            admin.setRol("ADMIN");
            usuarioRepo.save(admin);

            Usuario cliente = new Usuario();
            cliente.setNombre("Cliente Prueba");
            cliente.setRut("222222222");
            cliente.setCorreo("cliente@vulkania.cl");
            cliente.setPassword(passwordEncoder.encode("123456"));
            cliente.setRol("USER");
            usuarioRepo.save(cliente);
        }

        if (productoRepo.count() == 0) {
            Producto p1 = new Producto();
            p1.setNombre("Cilindro Gas 5kg");
            p1.setPrecio(12500.0);
            p1.setStock(20);
            productoRepo.save(p1);

            Producto p2 = new Producto();
            p2.setNombre("Cilindro Gas 15kg");
            p2.setPrecio(24900.0);
            p2.setStock(15);
            productoRepo.save(p2);

            Producto p3 = new Producto();
            p3.setNombre("Cilindro Gas 45kg");
            p3.setPrecio(68000.0);
            p3.setStock(8);
            productoRepo.save(p3);
        }
    }
}