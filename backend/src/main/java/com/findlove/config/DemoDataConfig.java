package com.findlove.config;

import com.findlove.domain.account.Account;
import com.findlove.domain.account.AccountRepository;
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
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DemoDataConfig {

	private static final Logger log = LoggerFactory.getLogger(DemoDataConfig.class);

	@Bean
	@Profile("local")
	CommandLineRunner seedDemoUsers(
			AccountRepository accountRepository,
			MemberRepository memberRepository,
			MemberPhotoRepository memberPhotoRepository,
			PasswordEncoder passwordEncoder,
			@Value("${findlove.upload-dir}") String uploadDir) {
		return args -> {
			Path photosDir = Paths.get(uploadDir).toAbsolutePath().normalize().resolve("photos");
			Files.createDirectories(photosDir);

			if (accountRepository.count() > 0) {
				return;
			}

			String encoded = passwordEncoder.encode("demo1234");
			List<DemoUser> demos = List.of(
					new DemoUser("demo@findlove.app", "하린", Gender.FEMALE, LocalDate.of(1998, 3, 12), Grade.GOLD,
							"harin.jpg",
							"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800",
							"주말에 카페 투어 좋아해요", "ENFP"),
					new DemoUser("mina@findlove.app", "미나", Gender.FEMALE, LocalDate.of(1999, 7, 21), Grade.GOLD,
							"mina.jpg",
							"https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800",
							"산책과 전시회", "INFJ"),
					new DemoUser("soo@findlove.app", "수연", Gender.FEMALE, LocalDate.of(1997, 11, 5), Grade.SILVER,
							"soo.jpg",
							"https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800",
							"요리를 배워보는 중", "ISFP"),
					new DemoUser("yuna@findlove.app", "유나", Gender.FEMALE, LocalDate.of(2000, 1, 18), Grade.BRONZE,
							"yuna.jpg",
							"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800",
							"영화 보고 수다", "ESFJ"),
					new DemoUser("jun@findlove.app", "준혁", Gender.MALE, LocalDate.of(1996, 5, 9), Grade.GOLD,
							"jun.jpg",
							"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800",
							"러닝과 브런치", "ENTP"),
					new DemoUser("min@findlove.app", "민재", Gender.MALE, LocalDate.of(1998, 9, 30), Grade.GOLD,
							"min.jpg",
							"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800",
							"여행 계획 짜는 걸 좋아해요", "INTJ"),
					new DemoUser("ho@findlove.app", "도현", Gender.MALE, LocalDate.of(1997, 2, 14), Grade.SILVER,
							"ho.jpg",
							"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
							"밴드 음악 듣는 중", "ISTP"),
					new DemoUser("woo@findlove.app", "우진", Gender.MALE, LocalDate.of(1999, 12, 2), Grade.BRONZE,
							"woo.jpg",
							"https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800",
							"보드게임 메이트 구함", "ENFJ")
			);

			for (DemoUser demo : demos) {
				ensurePhotoFile(photosDir, demo.fileName(), demo.sourceUrl());

				Account account = accountRepository.save(Account.builder()
						.email(demo.email())
						.password(encoded)
						.build());

				Member member = memberRepository.save(Member.builder()
						.account(account)
						.nickname(demo.nickname())
						.gender(demo.gender())
						.birthDate(demo.birthDate())
						.grade(demo.grade())
						.bio(demo.bio())
						.mbti(demo.mbti())
						.build());

				memberPhotoRepository.save(MemberPhoto.builder()
						.member(member)
						.filePath("photos/" + demo.fileName())
						.sortOrder(0)
						.isPrimary(true)
						.build());
			}

			log.info("Demo accounts seeded. Photos dir: {}", photosDir);
		};
	}

	private void ensurePhotoFile(Path photosDir, String fileName, String sourceUrl) {
		Path target = photosDir.resolve(fileName);
		if (Files.exists(target)) {
			return;
		}
		try (InputStream in = URI.create(sourceUrl).toURL().openStream()) {
			Files.copy(in, target, StandardCopyOption.REPLACE_EXISTING);
		} catch (Exception e) {
			log.warn("데모 사진 다운로드 실패 ({}). 나중에 uploads/photos/{} 를 직접 넣어주세요. ({})",
					sourceUrl, fileName, e.getMessage());
		}
	}

	private record DemoUser(
			String email,
			String nickname,
			Gender gender,
			LocalDate birthDate,
			Grade grade,
			String fileName,
			String sourceUrl,
			String bio,
			String mbti) {
	}
}
