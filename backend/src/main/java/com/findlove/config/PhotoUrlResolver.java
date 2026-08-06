package com.findlove.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@Component
public class PhotoUrlResolver {

	private final String uploadUrlPrefix;

	public PhotoUrlResolver(@Value("${findlove.upload-url-prefix:/uploads}") String uploadUrlPrefix) {
		this.uploadUrlPrefix = uploadUrlPrefix.endsWith("/")
				? uploadUrlPrefix.substring(0, uploadUrlPrefix.length() - 1)
				: uploadUrlPrefix;
	}

	/**
	 * DB에 저장된 상대 경로(photos/xxx.jpg)를 클라이언트가 열 수 있는 URL로 변환.
	 * http(s)로 시작하면 그대로 반환 (외부 URL 호환).
	 */
	public String toPublicUrl(String filePath) {
		if (filePath == null || filePath.isBlank()) {
			return null;
		}
		String path = filePath.trim();
		if (path.startsWith("http://") || path.startsWith("https://")) {
			return path;
		}
		String normalized = path.startsWith("/") ? path.substring(1) : path;
		return ServletUriComponentsBuilder.fromCurrentContextPath()
				.path(uploadUrlPrefix)
				.path("/")
				.path(normalized)
				.toUriString();
	}
}
