package com.findlove.config;

import com.findlove.upload.ImageOptimizer;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class PhotoOptimizeConfig {

	private static final Logger log = LoggerFactory.getLogger(PhotoOptimizeConfig.class);
	private static final long MIN_BYTES_TO_OPTIMIZE = 280_000L;

	@Bean
	CommandLineRunner optimizeExistingPhotos(@Value("${findlove.upload-dir}") String uploadDir) {
		return args -> {
			Path photosDir = Paths.get(uploadDir).toAbsolutePath().normalize().resolve("photos");
			if (!Files.isDirectory(photosDir)) {
				return;
			}
			int count = 0;
			try (var stream = Files.list(photosDir)) {
				for (Path file : stream.filter(Files::isRegularFile).toList()) {
					String name = file.getFileName().toString().toLowerCase();
					if (!(name.endsWith(".jpg") || name.endsWith(".jpeg"))) {
						continue;
					}
					if (Files.size(file) < MIN_BYTES_TO_OPTIMIZE) {
						continue;
					}
					Path tmp = photosDir.resolve(file.getFileName() + ".opt.tmp");
					try (InputStream in = Files.newInputStream(file)) {
						ImageOptimizer.saveOptimized(in, tmp);
						Files.move(tmp, file, StandardCopyOption.REPLACE_EXISTING);
						count++;
					} catch (Exception e) {
						Files.deleteIfExists(tmp);
						log.warn("사진 최적화 실패 {}: {}", file.getFileName(), e.getMessage());
					}
				}
			}
			if (count > 0) {
				log.info("기존 사진 {}개 최적화 완료 (표시 속도 개선)", count);
			}
		};
	}
}
