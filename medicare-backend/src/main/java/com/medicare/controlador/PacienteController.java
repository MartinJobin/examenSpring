package com.medicare.controlador;

import com.medicare.entidad.Paciente;
import com.medicare.repositorio.PacienteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/pacientes")
@CrossOrigin(origins = {"http://127.0.0.1:5500", "http://localhost:5500"})
public class PacienteController {

  private final PacienteRepository pacienteRepository;

  public PacienteController(PacienteRepository pacienteRepository) {
    this.pacienteRepository = pacienteRepository;
  }

  // ✅ LISTAR TODOS - USER y ADMIN
  @GetMapping
  public ResponseEntity<List<Paciente>> listarTodos() {
    return ResponseEntity.ok(pacienteRepository.findAll());
  }

  // ✅ OBTENER POR ID - USER y ADMIN
  @GetMapping("/{id}")
  public ResponseEntity<Paciente> obtenerPorId(@PathVariable Long id) {
    return pacienteRepository.findById(id)
      .map(ResponseEntity::ok)
      .orElse(ResponseEntity.notFound().build());
  }

  // ✅ CREAR - solo ADMIN
  @PostMapping
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<Paciente> crear(@RequestBody Paciente paciente) {
    Paciente saved = pacienteRepository.save(paciente);
    return ResponseEntity.status(HttpStatus.CREATED).body(saved);
  }

  // ✅ ACTUALIZAR - solo ADMIN
  @PutMapping("/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<Paciente> actualizar(@PathVariable Long id, @RequestBody Paciente paciente) {
    if (!pacienteRepository.existsById(id)) {
      return ResponseEntity.notFound().build();
    }
    paciente.setId(id);
    return ResponseEntity.ok(pacienteRepository.save(paciente));
  }

  // ✅ ELIMINAR - solo ADMIN
  @DeleteMapping("/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<Void> eliminar(@PathVariable Long id) {
    if (!pacienteRepository.existsById(id)) {
      return ResponseEntity.notFound().build();
    }
    pacienteRepository.deleteById(id);
    return ResponseEntity.noContent().build();
  }

  // ✅ CONSULTA PERSONALIZADA b) - Por nombre (contiene texto)
  @GetMapping("/buscar")
  public ResponseEntity<List<Paciente>> buscarPorNombre(@RequestParam String texto) {
    List<Paciente> pacientes = pacienteRepository.findByNombreContainingIgnoreCase(texto);
    return ResponseEntity.ok(pacientes);
  }
}
