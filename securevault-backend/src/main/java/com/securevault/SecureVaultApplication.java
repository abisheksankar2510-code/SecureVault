package com.securevault;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SecureVaultApplication {

    public static void main(String[] args) {
        SpringApplication.run(SecureVaultApplication.class, args);
        System.out.println("=========================================================");
        System.out.println(" SecureVault Backend Application Started Successfully! ");
        System.out.println("=========================================================");
    }
}
