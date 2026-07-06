package com.medicare.repositorio;

import com.medicare.entidad.Medico;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MedicoRepository extends JpaRepository<Medico, Long> {
  // Consulta personalizada a) - Listar médicos por especialidad
  List<Medico> findByPerfilEspecialidadIgnoreCase(String especialidad);
}
