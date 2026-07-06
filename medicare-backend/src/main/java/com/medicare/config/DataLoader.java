package com.medicare.config;

import com.medicare.entidad.Usuario;
import com.medicare.repositorio.UsuarioRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.util.Set;

@Component
public class DataLoader {

  @Autowired
  private UsuarioRepository usuarioRepository;

  @Autowired
  private PasswordEncoder passwordEncoder;

  @PostConstruct
  public void init() {
    // Crear ADMIN
    if (usuarioRepository.findByUsername("admin").isEmpty()) {
      Usuario admin = new Usuario();
      admin.setUsername("admin");
      admin.setPassword(passwordEncoder.encode("admin123"));
      admin.setRoles(Set.of("ADMIN", "USER"));
      usuarioRepository.save(admin);
      System.out.println("✅ Usuario ADMIN creado: admin / admin123");
    }

    // Crear USER
    if (usuarioRepository.findByUsername("user").isEmpty()) {
      Usuario user = new Usuario();
      user.setUsername("user");
      user.setPassword(passwordEncoder.encode("user123"));
      user.setRoles(Set.of("USER"));
      usuarioRepository.save(user);
      System.out.println("✅ Usuario USER creado: user / user123");
    }
  }
}
