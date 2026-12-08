package com.securevault.repository;

import com.securevault.entity.SharedFile;
import com.securevault.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SharedFileRepository extends JpaRepository<SharedFile, Long> {
    List<SharedFile> findBySharedWith(User user);
    List<SharedFile> findBySharedBy(User user);
}
