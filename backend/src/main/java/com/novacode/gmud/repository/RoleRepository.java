package com.novacode.gmud.repository;

import com.novacode.gmud.model.Role;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface RoleRepository
        extends JpaRepository<Role, UUID>,
                JpaSpecificationExecutor<Role> {
}