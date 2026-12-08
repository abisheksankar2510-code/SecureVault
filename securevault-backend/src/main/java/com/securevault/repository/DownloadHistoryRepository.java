package com.securevault.repository;

import com.securevault.entity.DownloadHistory;
import com.securevault.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DownloadHistoryRepository extends JpaRepository<DownloadHistory, Long> {
    List<DownloadHistory> findByUser(User user);
    List<DownloadHistory> findAllByOrderByDownloadedAtDesc();
}
