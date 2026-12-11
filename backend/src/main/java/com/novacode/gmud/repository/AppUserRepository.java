package com.novacode.gmud.repository;

import com.novacode.gmud.model.AppUser;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface AppUserRepository
        extends JpaRepository<AppUser, UUID>,
                JpaSpecificationExecutor<AppUser> {
}