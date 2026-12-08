// package com.securevault.entity;

// import jakarta.persistence.*;
// import lombok.Data;
// import lombok.NoArgsConstructor;
// import java.time.LocalDateTime;

// @Data
// @NoArgsConstructor
// @Entity
// @Table(name = "users")
// public class User {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @Column(nullable = false, unique = true, length = 50)
//     private String username;

//     @Column(name = "full_name", nullable = false, length = 100)
//     private String fullName = "";

//     @Column(nullable = false, length = 255)
//     private String password;

//     @Column(nullable = false, unique = true, length = 100)
//     private String email;

//     @Column(nullable = false, length = 20)
//     private String role = "ROLE_USER";

//     @Column(name = "created_at", updatable = false)
//     private LocalDateTime createdAt = LocalDateTime.now();

//     // Email Verification
// @Column(name = "email_verified")
// private boolean emailVerified = false;

// // OTP
// @Column(length = 10)
// private String otp;

// private LocalDateTime otpExpiry;

// // Profile Picture
// @Column(length = 500)
// private String profileImage;

// // Subscription Plan
// @Column(length = 20)
// private String subscriptionPlan = "FREE";

// // Storage Limit (Bytes)
// private Long storageLimit = 104857600L; // 100 MB

// // Used Storage (Bytes)
// private Long usedStorage = 0L;
// }


package com.securevault.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @Column(name = "full_name", nullable = false, length = 100)
    private String fullName = "";

    @Column(nullable = false, length = 255)
    private String password;

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @Column(nullable = false, length = 20)
    private String role = "ROLE_USER";

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    // ===========================
    // Email Verification
    // ===========================

    
    @Column(name = "email_verified")
    private boolean emailVerified = false;

    @Column(length = 10)
    private String otp;

    private LocalDateTime otpExpiry;

    // ===========================
    // Profile
    // ===========================
    @Column(length = 500)
    private String profileImage;

    // ===========================
    // Subscription
    // ===========================
    @Column(length = 20)
    private String subscriptionPlan = "FREE";

    // Maximum Storage (Default 100 MB)
    private Long storageLimit = 104857600L;

    // Used Storage
    private Long usedStorage = 0L;

    // ===========================
    // Status
    // ===========================
    private boolean enabled = true;

    private boolean accountNonLocked = true;

    private boolean accountNonExpired = true;

    private boolean credentialsNonExpired = true;
}