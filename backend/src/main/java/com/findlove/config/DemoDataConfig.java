package com.findlove.config;

import com.findlove.domain.account.Account;
import com.findlove.domain.account.AccountRepository;
import com.findlove.domain.account.AccountRole;
import com.findlove.domain.member.Gender;
import com.findlove.domain.member.Grade;
import com.findlove.domain.member.Member;
import com.findlove.domain.member.MemberPhoto;
import com.findlove.domain.member.MemberPhotoRepository;
import com.findlove.domain.member.MemberRepository;
import java.io.InputStream;
import java.net.URI;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DemoDataConfig {

	private static final Logger log = LoggerFactory.getLogger(DemoDataConfig.class);

	@Bean
	CommandLineRunner seedUsers(
			AccountRepository accountRepository,
			MemberRepository memberRepository,
			MemberPhotoRepository memberPhotoRepository,
			PasswordEncoder passwordEncoder,
			@Value("${findlove.upload-dir}") String uploadDir,
			@Value("${findlove.admin.password}") String adminPassword) {
		return args -> {
			Path photosDir = Paths.get(uploadDir).toAbsolutePath().normalize().resolve("photos");
			Files.createDirectories(photosDir);

			ensureAdmin(accountRepository, memberRepository, passwordEncoder, adminPassword);

			if (memberRepository.findAllWithAccount().stream()
					.anyMatch(m -> m.getAccount().getRole() != AccountRole.ADMIN)) {
				backfillJobResidence(memberRepository);
				return;
			}

			String encoded = passwordEncoder.encode("demo1234");
			List<DemoUser> demos = List.of(
					new DemoUser("harin", "하린", Gender.FEMALE, LocalDate.of(1998, 3, 12), Grade.GOLD,
							"harin.jpg",
							"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800",
							"주말에 카페 투어 좋아해요", "ENFP", "디자이너", "서울"),
					new DemoUser("mina", "미나", Gender.FEMALE, LocalDate.of(1999, 7, 21), Grade.GOLD,
							"mina.jpg",
							"https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800",
							"산책과 전시회", "INFJ", "마케터", "경기"),
					new DemoUser("soo", "수연", Gender.FEMALE, LocalDate.of(1997, 11, 5), Grade.SILVER,
							"soo.jpg",
							"https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800",
							"요리를 배워보는 중", "ISFP", "교사", "인천"),
					new DemoUser("yuna", "유나", Gender.FEMALE, LocalDate.of(2000, 1, 18), Grade.BRONZE,
							"yuna.jpg",
							"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800",
							"영화 보고 수다", "ESFJ", "간호사", "부산"),
					new DemoUser("jun", "준혁", Gender.MALE, LocalDate.of(1996, 5, 9), Grade.GOLD,
							"jun.jpg",
							"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800",
							"러닝과 브런치", "ENTP", "개발자", "서울"),
					new DemoUser("min", "민재", Gender.MALE, LocalDate.of(1998, 9, 30), Grade.GOLD,
							"min.jpg",
							"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800",
							"여행 계획 짜는 걸 좋아해요", "INTJ", "연구원", "대전"),
					new DemoUser("ho", "도현", Gender.MALE, LocalDate.of(1997, 2, 14), Grade.SILVER,
							"ho.jpg",
							"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
							"밴드 음악 듣는 중", "ISTP", "엔지니어", "경기"),
					new DemoUser("woo", "우진", Gender.MALE, LocalDate.of(1999, 12, 2), Grade.BRONZE,
							"woo.jpg",
							"https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800",
							"보드게임 메이트 구함", "ENFJ", "영업", "대구")
			);

			for (DemoUser demo : demos) {
				if (accountRepository.existsByLoginId(demo.loginId())) {
					continue;
				}
				ensurePhotoFile(photosDir, demo.fileName(), demo.sourceUrl());

				Account account = accountRepository.save(Account.builder()
						.loginId(demo.loginId())
						.password(encoded)
						.role(AccountRole.USER)
						.build());

				Member member = memberRepository.save(Member.builder()
						.account(account)
						.nickname(demo.nickname())
						.gender(demo.gender())
						.birthDate(demo.birthDate())
						.grade(demo.grade())
						.bio(demo.bio())
						.mbti(demo.mbti())
						.job(demo.job())
						.residence(demo.residence())
						.build());

				memberPhotoRepository.save(MemberPhoto.builder()
						.member(member)
						.filePath("photos/" + demo.fileName())
						.sortOrder(0)
						.isPrimary(true)
						.build());
			}

			log.info("Demo users seeded. Photos dir: {}", photosDir);
		};
	}

	/** 이미 시드된 회원에 직업/거주지 비어 있으면 채움 */
	private void backfillJobResidence(MemberRepository memberRepository) {
		for (Member m : memberRepository.findAllWithAccount()) {
			if (m.getAccount().getRole() == AccountRole.ADMIN) {
				continue;
			}
			boolean changed = false;
			if (m.getJob() == null || m.getJob().isBlank()) {
				m.setJob(defaultJob(m.getAccount().getLoginId()));
				changed = true;
			}
			if (m.getResidence() == null || m.getResidence().isBlank()) {
				m.setResidence(defaultResidence(m.getAccount().getLoginId()));
				changed = true;
			}
			if (changed) {
				memberRepository.save(m);
			}
		}
	}

	private static String defaultJob(String loginId) {
		return switch (loginId) {
			case "harin" -> "디자이너";
			case "mina" -> "마케터";
			case "soo" -> "교사";
			case "yuna" -> "간호사";
			case "jun" -> "개발자";
			case "min" -> "연구원";
			case "ho" -> "엔지니어";
			case "woo" -> "영업";
			default -> "직장인";
		};
	}

	private static String defaultResidence(String loginId) {
		return switch (loginId) {
			case "harin", "jun" -> "서울";
			case "mina", "ho" -> "경기";
			case "soo" -> "인천";
			case "yuna" -> "부산";
			case "min" -> "대전";
			case "woo" -> "대구";
			default -> "서울";
		};
	}

	private void ensureAdmin(
			AccountRepository accountRepository,
			MemberRepository memberRepository,
			PasswordEncoder passwordEncoder,
			String adminPassword) {
		Account existing = accountRepository.findByLoginId("admin").orElse(null);
		if (adminPassword.isBlank()) {
			if (existing != null && passwordEncoder.matches("admin", existing.getPassword())) {
				log.warn("관리자 비밀번호가 기본값입니다. ADMIN_PASSWORD 를 설정하면 실행할 때 바뀝니다.");
			}
			return;
		}
		if (existing != null) {
			// 예전에 만든 계정도 설정한 비밀번호로 맞춤
			if (!passwordEncoder.matches(adminPassword, existing.getPassword())) {
				existing.setPassword(passwordEncoder.encode(adminPassword));
				accountRepository.save(existing);
				log.info("Admin password updated");
			}
			return;
		}
		Account admin = accountRepository.save(Account.builder()
				.loginId("admin")
				.password(passwordEncoder.encode(adminPassword))
				.role(AccountRole.ADMIN)
				.build());
		memberRepository.save(Member.builder()
				.account(admin)
				.nickname("관리자")
				.gender(Gender.MALE)
				.birthDate(LocalDate.of(1990, 1, 1))
				.grade(Grade.GOLD)
				.bio("FindLove 관리자")
				.build());
		log.info("Admin account created: admin");
	}

	private void ensurePhotoFile(Path photosDir, String fileName, String sourceUrl) {
		Path target = photosDir.resolve(fileName);
		if (Files.exists(target)) {
			return;
		}
		try (InputStream in = URI.create(sourceUrl).toURL().openStream()) {
			Files.copy(in, target, StandardCopyOption.REPLACE_EXISTING);
		} catch (Exception e) {
			log.warn("데모 사진 다운로드 실패 ({}). uploads/photos/{} 를 직접 넣어주세요. ({})",
					sourceUrl, fileName, e.getMessage());
		}
	}

	private record DemoUser(
			String loginId,
			String nickname,
			Gender gender,
			LocalDate birthDate,
			Grade grade,
			String fileName,
			String sourceUrl,
			String bio,
			String mbti,
			String job,
			String residence) {
	}
}
