package com.securevault.service;

import com.securevault.entity.DownloadHistory;
import com.securevault.entity.FileMetadata;
import com.securevault.entity.User;
import com.securevault.repository.DownloadHistoryRepository;
import com.securevault.repository.FileRepository;
import com.securevault.repository.UserRepository;
import com.securevault.utility.AesUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@Service
public class FileService {

    @Autowired
    private FileRepository fileRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DownloadHistoryRepository downloadHistoryRepository;

    @Autowired
    private S3Service s3Service;

    @Autowired
    private AesUtils aesUtils;

    @Transactional
    public FileMetadata uploadFile(MultipartFile file, String username) throws Exception {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        // Upload Size Validation
        if (file.getSize() > user.getStorageLimit()) {
            throw new RuntimeException(
                    "Maximum upload size is "
                            + (user.getStorageLimit() / 1024 / 1024)
                            + " MB");
        }

        // Total Storage Validation
        if (user.getUsedStorage() + file.getSize() > user.getStorageLimit()) {
            throw new RuntimeException(
                    "Storage Full. Upgrade your plan.");
        }

        // Encrypt file
        byte[] encryptedData = aesUtils.encrypt(file.getBytes());
        String originalFilename = file.getOriginalFilename();
        String encryptedFilename = UUID.randomUUID().toString() + "_" + originalFilename;

        // Upload to S3
        String s3Url = s3Service.uploadFile(encryptedFilename, encryptedData);

        // Save metadata
        FileMetadata metadata = new FileMetadata();
        metadata.setOriginalName(originalFilename);
        metadata.setEncryptedName(encryptedFilename);
        metadata.setS3Url(s3Url);
        metadata.setSize(file.getSize());
        metadata.setUser(user);
        // metadata.setFileType(file.getContentType());
        // metadata.setStorageProvider("AWS S3");
        metadata.setFileType(file.getContentType());
        metadata.setStorageProvider(s3Service.getStorageProvider());

        // user.setUsedStorage(user.getUsedStorage() + file.getSize());
        // userRepository.save(user);

        user.setUsedStorage(user.getUsedStorage() + file.getSize());
        userRepository.save(user);

        return fileRepository.save(metadata);
    }

    @Transactional
    public byte[] downloadFile(Long fileId, String username) throws Exception {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Check storage plan limit
        // long maxUploadSize = user.getStorageLimit();

        // if (file.getSize() > maxUploadSize) {
        // throw new RuntimeException(
        // "File size exceeds your plan limit (" + (maxUploadSize / 1024 / 1024) + "
        // MB)"
        // );
        // }

        // // Check total storage usage
        // if (user.getUsedStorage() + file.getSize() > user.getStorageLimit()) {
        // throw new RuntimeException("Storage limit exceeded. Please upgrade your
        // plan.");
        // }

        FileMetadata metadata = fileRepository.findById(fileId)
                .orElseThrow(() -> new RuntimeException("File not found"));

        // Check if user has access (either owner or shared)
        // Simplified: assuming owner for now. In full implementation, check SharedFile
        // table as well.
        if (!metadata.getUser().getId().equals(user.getId()) && !user.getRole().equals("ROLE_ADMIN")) {
            throw new RuntimeException("Unauthorized to download this file");
        }

        // Record download history
        DownloadHistory history = new DownloadHistory();
        history.setFile(metadata);
        history.setUser(user);
        downloadHistoryRepository.save(history);

        // Fetch encrypted from S3 and decrypt
        byte[] encryptedData = s3Service.downloadFile(metadata.getEncryptedName());
        return aesUtils.decrypt(encryptedData);
    }

    public List<FileMetadata> getUserFiles(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return fileRepository.findByUser(user);
    }

    public List<FileMetadata> getAllFiles() {
        return fileRepository.findAll();
    }

    @Transactional
    public void deleteFile(Long fileId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Upload Size Validation
        // if (file.getSize() > user.getStorageLimit()) {
        // throw new RuntimeException(
        // "Your current plan allows only "
        // + (user.getStorageLimit() / 1024 / 1024)
        // + " MB upload.");
        // }

        // // Total Storage Validation
        // if (user.getUsedStorage() + file.getSize() > user.getStorageLimit()) {
        // throw new RuntimeException(
        // "Storage Full. Please upgrade your subscription.");
        // }

        FileMetadata metadata = fileRepository.findById(fileId)
                .orElseThrow(() -> new RuntimeException("File not found"));

        if (!metadata.getUser().getId().equals(user.getId()) && !user.getRole().equals("ROLE_ADMIN")) {
            throw new RuntimeException("Unauthorized to delete this file");
        }

        user.setUsedStorage(user.getUsedStorage() - metadata.getSize());

        if (user.getUsedStorage() < 0) {
            user.setUsedStorage(0L);
        }

        userRepository.save(user);

        s3Service.deleteFile(metadata.getEncryptedName());
        fileRepository.delete(metadata);
    }
}
