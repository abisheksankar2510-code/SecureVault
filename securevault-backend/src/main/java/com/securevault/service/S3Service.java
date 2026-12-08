package com.securevault.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.core.ResponseBytes;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.GetObjectRequest;
import software.amazon.awssdk.services.s3.model.GetObjectResponse;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@Service
public class S3Service {

    @Autowired
    private S3Client s3Client;

    @Value("${cloud.aws.credentials.access-key:}")
    private String accessKey;

    @Value("${cloud.aws.credentials.secret-key:}")
    private String secretKey;

    @Value("${cloud.aws.s3.bucket:}")
    private String bucketName;

    @Value("${app.storage.local-dir:uploads}")
    private String localStorageDir;

    /** Returns true when real (non-placeholder) AWS S3 credentials and bucket are configured. */
    private boolean isAwsConfigured() {
        return isRealValue(accessKey) && isRealValue(secretKey) && isRealValue(bucketName);
    }

    private boolean isRealValue(String value) {
        return value != null && !value.isBlank() && !value.startsWith("YOUR_");
    }

    public String getStorageProvider() {
        return isAwsConfigured() ? "AWS S3" : "LOCAL";
    }

    private Path resolveLocalPath(String keyName) {
        String safeName = Paths.get(keyName).getFileName().toString();
        Path root = Paths.get(localStorageDir).toAbsolutePath().normalize();
        Path target = root.resolve(safeName).normalize();
        if (!target.startsWith(root)) {
            throw new IllegalArgumentException("Invalid file key: " + keyName);
        }
        return target;
    }

    public String uploadFile(String keyName, byte[] content) {
        if (!isAwsConfigured()) {
            try {
                Path target = resolveLocalPath(keyName);
                Files.createDirectories(target.getParent());
                Files.write(target, content);
                return target.toUri().toString();
            } catch (IOException e) {
                throw new UncheckedIOException("Failed to write encrypted file to local storage", e);
            }
        }

        PutObjectRequest putObjectRequest = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(keyName)
                .build();

        s3Client.putObject(putObjectRequest, RequestBody.fromBytes(content));

        return "https://" + bucketName + ".s3.amazonaws.com/" + keyName;
    }

    public byte[] downloadFile(String keyName) {
        if (!isAwsConfigured()) {
            try {
                Path target = resolveLocalPath(keyName);
                if (!Files.exists(target)) {
                    throw new RuntimeException("Encrypted file not found in local storage: " + target.getFileName());
                }
                return Files.readAllBytes(target);
            } catch (IOException e) {
                throw new UncheckedIOException("Failed to read encrypted file from local storage", e);
            }
        }

        GetObjectRequest getObjectRequest = GetObjectRequest.builder()
                .bucket(bucketName)
                .key(keyName)
                .build();

        ResponseBytes<GetObjectResponse> objectBytes = s3Client.getObjectAsBytes(getObjectRequest);
        return objectBytes.asByteArray();
    }

    public void deleteFile(String keyName) {
        if (!isAwsConfigured()) {
            try {
                Files.deleteIfExists(resolveLocalPath(keyName));
                return;
            } catch (IOException e) {
                throw new UncheckedIOException("Failed to delete encrypted file from local storage", e);
            }
        }

        DeleteObjectRequest deleteObjectRequest = DeleteObjectRequest.builder()
                .bucket(bucketName)
                .key(keyName)
                .build();

        s3Client.deleteObject(deleteObjectRequest);
    }
}
