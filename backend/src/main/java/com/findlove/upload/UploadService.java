package com.findlove.upload;

import com.findlove.common.ApiException;
import com.findlove.config.PhotoUrlResolver;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class UploadService {

	private static final Set<String> ALLOWED = Set.of("jpg", "jpeg", "png", "webp", "gif");
	/** 클라이언트가 이미 줄인 파일은 ImageIO 재인코딩 생략 */
	private static final long SKIP_REENCODE_BYTES = 420_000L;

	private final Path uploadDir;
	private final PhotoUrlResolver photoUrlResolver;

	public UploadService(
			@Value("${findlove.upload-dir}") String uploadDir,
			PhotoUrlResolver photoUrlResolver) {
		this.uploadDir = Paths.get(uploadDir).toAbsolutePath().normalize();
		this.photoUrlResolver = photoUrlResolver;
	}

	public UploadPhotoResponse store(MultipartFile file) {
		if (file == null || file.isEmpty()) {
			throw new ApiException(HttpStatus.BAD_REQUEST, "사진 파일이 필요합니다.");
		}

		String original = file.getOriginalFilename() != null ? file.getOriginalFilename() : "photo.jpg";
		String ext = extension(original);
		if (!ALLOWED.contains(ext)) {
			throw new ApiException(HttpStatus.BAD_REQUEST, "jpg, png, webp, gif 만 업로드할 수 있습니다.");
		}

		try {
			Path photosDir = uploadDir.resolve("photos");
			Files.createDirectories(photosDir);
			String fileName = UUID.randomUUID().toString().replace("-", "") + ".jpg";
			Path target = photosDir.resolve(fileName);

			boolean alreadySmallJpeg = file.getSize() > 0
					&& file.getSize() <= SKIP_REENCODE_BYTES
					&& (ext.equals("jpg") || ext.equals("jpeg"));

			if (alreadySmallJpeg) {
				try (InputStream in = file.getInputStream()) {
					Files.copy(in, target, StandardCopyOption.REPLACE_EXISTING);
				}
			} else {
				ImageOptimizer.saveOptimized(file.getInputStream(), target);
			}

			String relative = "photos/" + fileName;
			return new UploadPhotoResponse(relative, photoUrlResolver.toPublicUrl(relative));
		} catch (IOException e) {
			throw new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "사진 저장에 실패했습니다.");
		}
	}

	private String extension(String name) {
		int idx = name.lastIndexOf('.');
		if (idx < 0) {
			return "jpg";
		}
		return name.substring(idx + 1).toLowerCase(Locale.ROOT);
	}
}
