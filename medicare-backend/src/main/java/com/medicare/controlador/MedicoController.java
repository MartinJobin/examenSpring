package com.medicare.controlador;

import com.medicare.entidad.Medico;
import com.medicare.repositorio.MedicoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/medicos")
@CrossOrigin(origins = {"http://127.0.0.1:5500", "http://localhost:5500"})
public class MedicoController {

  private final MedicoRepository medicoRepository;

  public MedicoController(MedicoRepository medicoRepository) {
    this.medicoRepository = medicoRepository;
  }

  // ✅ LISTAR TODOS - USER y ADMIN
  @GetMapping
  public ResponseEntity<List<Medico>> listarTodos() {
    return ResponseEntity.ok(medicoRepository.findAll());
  }

  // ✅ OBTENER POR ID - USER y ADMIN
  @GetMapping("/{id}")
  public ResponseEntity<Medico> obtenerPorId(@PathVariable Long id) {
    return medicoRepository.findById(id)
      .map(ResponseEntity::ok)
      .orElse(ResponseEntity.notFound().build());
  }

  // ✅ CREAR - solo ADMIN
  @PostMapping
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<Medico> crear(@RequestBody Medico medico) {
    Medico saved = medicoRepository.save(medico);
    return ResponseEntity.status(HttpStatus.CREATED).body(saved);
  }

  // ✅ ACTUALIZAR - solo ADMIN
  @PutMapping("/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<Medico> actualizar(@PathVariable Long id, @RequestBody Medico medico) {
    if (!medicoRepository.existsById(id)) {
      return ResponseEntity.notFound().build();
    }
    medico.setId(id);
    return ResponseEntity.ok(medicoRepository.save(medico));
  }

  // ✅ ELIMINAR - solo ADMIN
  @DeleteMapping("/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<Void> eliminar(@PathVariable Long id) {
    if (!medicoRepository.existsById(id)) {
      return ResponseEntity.notFound().build();
    }
    medicoRepository.deleteById(id);
    return ResponseEntity.noContent().build();
  }

  // ✅ CONSULTA PERSONALIZADA a) - Por especialidad
  @GetMapping("/especialidad/{especialidad}")
  public ResponseEntity<List<Medico>> listarPorEspecialidad(@PathVariable String especialidad) {
    List<Medico> medicos = medicoRepository.findByPerfilEspecialidadIgnoreCase(especialidad);
    return ResponseEntity.ok(medicos);
  }
}
