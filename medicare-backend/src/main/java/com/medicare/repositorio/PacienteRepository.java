package com.medicare.repositorio;

import com.medicare.entidad.Paciente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PacienteRepository extends JpaRepository<Paciente, Long> {
  // Consulta personalizada b) - Listar pacientes por nombre (contiene texto)
  List<Paciente> findByNombreContainingIgnoreCase(String texto);
}
