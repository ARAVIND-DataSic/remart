package com.remart.service;

import com.remart.exception.InvalidImageException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@Service
public class ImageStorageService {
    private final Path uploadDir;

    public ImageStorageService(@Value("${app.upload-dir:/app/uploads}") String uploadDir) throws IOException {
        this.uploadDir = Path.of(uploadDir).toAbsolutePath().normalize();
        Files.createDirectories(this.uploadDir);
    }

    public String store(MultipartFile file) {
        validate(file);
        String extension = switch (detectFormat(file)) {
            case "jpeg" -> ".jpg";
            case "png" -> ".png";
            default -> ".webp";
        };
        String filename = UUID.randomUUID() + extension;
        Path target = uploadDir.resolve(filename).normalize();
        if (!target.startsWith(uploadDir)) {
            throw new InvalidImageException("Unsafe image path");
        }
        try {
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
            return "/uploads/" + filename;
        } catch (IOException ex) {
            throw new InvalidImageException("Could not store uploaded image");
        }
    }

    public void delete(String relativeUrl) {
        if (relativeUrl == null || !relativeUrl.startsWith("/uploads/")) return;
        String filename = Path.of(relativeUrl.substring("/uploads/".length())).getFileName().toString();
        if (filename.isBlank()) return;
        Path target = uploadDir.resolve(filename).normalize();
        if (target.startsWith(uploadDir)) {
            try { Files.deleteIfExists(target); } catch (IOException ignored) { }
        }
    }

    public void validateCount(List<MultipartFile> images, int min, int max) {
        int count = images == null ? 0 : (int) images.stream().filter(f -> f != null && !f.isEmpty()).count();
        if (count < min || count > max) {
            throw new InvalidImageException("Image count must be between " + min + " and " + max);
        }
    }

    private void validate(MultipartFile file) {
        if (file == null || file.isEmpty()) throw new InvalidImageException("Image file is empty");
        if (file.getSize() > 5 * 1024 * 1024) throw new InvalidImageException("Each image must be at most 5 MB");
        String format = detectFormat(file);
        if (!List.of("jpeg", "png", "webp").contains(format)) {
            throw new InvalidImageException("Only JPEG, PNG and WebP images are supported");
        }
    }

    private String detectFormat(MultipartFile file) {
        try {
            byte[] bytes = file.getBytes();
            if (bytes.length >= 3 && (bytes[0] & 0xff) == 0xff && (bytes[1] & 0xff) == 0xd8 && (bytes[2] & 0xff) == 0xff) return "jpeg";
            if (bytes.length >= 8 && bytes[0] == -119 && bytes[1] == 80 && bytes[2] == 78 && bytes[3] == 71 && bytes[4] == 13 && bytes[5] == 10 && bytes[6] == 26 && bytes[7] == 10) return "png";
            if (bytes.length >= 12 && bytes[0] == 82 && bytes[1] == 73 && bytes[2] == 70 && bytes[3] == 70
                    && bytes[8] == 87 && bytes[9] == 69 && bytes[10] == 66 && bytes[11] == 80) return "webp";
        } catch (IOException ex) {
            throw new InvalidImageException("Could not read uploaded image");
        }
        return "unknown";
    }
}
