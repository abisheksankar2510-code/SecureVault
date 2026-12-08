// package com.securevault.entity;

// import jakarta.persistence.*;
// import lombok.Data;
// import lombok.NoArgsConstructor;
// import java.time.LocalDateTime;

// @Data
// @NoArgsConstructor
// @Entity
// @Table(name = "files")
// public class FileMetadata {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @Column(name = "original_name", nullable = false)
//     private String originalName;

//     @Column(name = "encrypted_name", nullable = false)
//     private String encryptedName;

//     @Column(name = "s3_url", columnDefinition = "TEXT")
//     private String s3Url;

//     @Column(nullable = false)
//     private Long size;

//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "user_id", nullable = false)
//     private User user;

//     @Column(name = "uploaded_at", updatable = false)
//     private LocalDateTime uploadedAt = LocalDateTime.now();

//     // AES Encryption Key ID
// @Column(name = "encryption_key")
// private String encryptionKey;

// // Public Share Link
// @Column(name = "share_link", length = 255)
// private String shareLink;

// // QR Code URL
// @Column(name = "qr_code_url", length = 500)
// private String qrCodeUrl;

// // Expiry Time
// private LocalDateTime expiryDate;

// // Deleted (Recycle Bin)
// private boolean deleted = false;

// // File Type
// @Column(length = 100)
// private String fileType;

// // Cloud Provider
// @Column(length = 50)
// private String storageProvider = "LOCAL";

// }


package com.securevault.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@Entity
@Table(name = "files")
public class FileMetadata {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "original_name", nullable = false)
    private String originalName;

    @Column(name = "encrypted_name", nullable = false)
    private String encryptedName;

    @Column(name = "s3_url", columnDefinition = "TEXT")
    private String s3Url;

    @Column(nullable = false)
    private Long size;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "uploaded_at", updatable = false)
    private LocalDateTime uploadedAt = LocalDateTime.now();

    // ===========================
    // File Information
    // ===========================

    @Column(length = 100)
    private String fileType;

    @Column(length = 50)
    private String storageProvider = "AWS S3";

    // ===========================
    // Encryption
    // ===========================

    @Column(name = "encryption_key")
    private String encryptionKey;

    // ===========================
    // Sharing
    // ===========================

    @Column(name = "share_link", length = 255)
    private String shareLink;

    @Column(name = "qr_code_url", length = 500)
    private String qrCodeUrl;

    // ===========================
    // Expiry
    // ===========================

    private LocalDateTime expiryDate;

    // ===========================
    // Recycle Bin
    // ===========================

    private boolean deleted = false;
}
