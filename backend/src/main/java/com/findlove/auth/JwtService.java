package com.findlove.auth;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import javax.crypto.SecretKey;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class JwtService {

	private static final Logger log = LoggerFactory.getLogger(JwtService.class);

	private final SecretKey key;
	private final long expirationMs;

	public JwtService(
			@Value("${findlove.jwt.secret}") String secret,
			@Value("${findlove.jwt.expiration-ms}") long expirationMs) {
		if (secret.isBlank()) {
			this.key = Jwts.SIG.HS256.key().build();
			log.warn("JWT_SECRET 이 없어 임시 키를 사용합니다. 재시작하면 기존 토큰은 만료됩니다.");
		} else {
			this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
		}
		this.expirationMs = expirationMs;
	}

	public String createToken(Long accountId, String loginId, String role) {
		Date now = new Date();
		Date expiry = new Date(now.getTime() + expirationMs);
		return Jwts.builder()
				.subject(String.valueOf(accountId))
				.claim("loginId", loginId)
				.claim("role", role)
				.issuedAt(now)
				.expiration(expiry)
				.signWith(key)
				.compact();
	}

	public Long parseUserId(String token) {
		Claims claims = Jwts.parser()
				.verifyWith(key)
				.build()
				.parseSignedClaims(token)
				.getPayload();
		return Long.valueOf(claims.getSubject());
	}
}
