package com.vulkania.backend.controller;

import com.vulkania.backend.model.DetallePedido;
import com.vulkania.backend.model.Pedido;
import com.vulkania.backend.model.Producto;
import com.vulkania.backend.repository.PedidoRepository;
import com.vulkania.backend.repository.ProductoRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {

    private final PedidoRepository pedidoRepo;
    private final ProductoRepository productoRepo;

    public PedidoController(PedidoRepository pedidoRepo, ProductoRepository productoRepo) {
        this.pedidoRepo = pedidoRepo;
        this.productoRepo = productoRepo;
    }

    // Clases DTO para recibir el JSON limpio desde React y Swagger
    public static class ItemRequest {
        public Long productoId;
        public Integer cantidad;
    }

    public static class PedidoRequest {
        public List<ItemRequest> items;
    }

    @PostMapping
    @Transactional
    public ResponseEntity<?> crearPedido(@RequestBody PedidoRequest body, Authentication auth) {
        if (body == null || body.items == null || body.items.isEmpty()) {
            return ResponseEntity.badRequest().body("El pedido no contiene productos.");
        }

        Pedido pedido = new Pedido();
        pedido.setCorreoCliente(auth != null ? auth.getName() : "invitado");
        double total = 0;

        for (ItemRequest item : body.items) {
            Producto producto = productoRepo.findById(item.productoId)
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado: " + item.productoId));

            if (producto.getStock() < item.cantidad) {
                return ResponseEntity.badRequest().body("Stock insuficiente para: " + producto.getNombre());
            }

            // Descontar stock en la BD
            producto.setStock(producto.getStock() - item.cantidad);
            productoRepo.save(producto);

            DetallePedido detalle = new DetallePedido();
            detalle.setPedido(pedido);
            detalle.setProducto(producto);
            detalle.setCantidad(item.cantidad);
            detalle.setSubtotal(producto.getPrecio() * item.cantidad);
            pedido.getDetalles().add(detalle);

            total += detalle.getSubtotal();
        }

        pedido.setTotal(total);
        return ResponseEntity.ok(pedidoRepo.save(pedido));
    }
}