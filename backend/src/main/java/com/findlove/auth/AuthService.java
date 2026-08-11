package com.findlove.auth;

import com.findlove.auth.dto.AuthResponse;
import com.findlove.auth.dto.LoginRequest;
import com.findlove.auth.dto.SignupRequest;
import com.findlove.common.ApiException;
import com.findlove.config.PhotoUrlResolver;
import com.findlove.domain.account.Account;
import com.findlove.domain.account.AccountRepository;
import com.findlove.domain.account.AccountRole;
import com.findlove.domain.member.Grade;
import com.findlove.domain.member.Member;
import com.findlove.domain.member.MemberPhoto;
import com.findlove.domain.member.MemberPhotoRepository;
import com.findlove.domain.member.MemberRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

	private final AccountRepository accountRepository;
	private final MemberRepository memberRepository;
	private final MemberPhotoRepository memberPhotoRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtService jwtService;
	private final PhotoUrlResolver photoUrlResolver;

	public AuthService(
			AccountRepository accountRepository,
			MemberRepository memberRepository,
			MemberPhotoRepository memberPhotoRepository,
			PasswordEncoder passwordEncoder,
			JwtService jwtService,
			PhotoUrlResolver photoUrlResolver) {
		this.accountRepository = accountRepository;
		this.memberRepository = memberRepository;
		this.memberPhotoRepository = memberPhotoRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtService = jwtService;
		this.photoUrlResolver = photoUrlResolver;
	}

	@Transactional
	public AuthResponse signup(SignupRequest request) {
		String loginId = request.loginId().trim();
		if ("admin".equalsIgnoreCase(loginId)) {
			throw new ApiException(HttpStatus.BAD_REQUEST, "사용할 수 없는 아이디입니다.");
		}
		if (accountRepository.existsByLoginId(loginId)) {
			throw new ApiException(HttpStatus.CONFLICT, "이미 사용 중인 아이디입니다.");
		}

		Account account = accountRepository.save(Account.builder()
				.loginId(loginId)
				.password(passwordEncoder.encode(request.password()))
				.role(AccountRole.USER)
				.build());

		Member member = memberRepository.save(Member.builder()
				.account(account)
				.nickname(request.nickname().trim())
				.gender(request.gender())
				.birthDate(request.birthDate())
				.grade(Grade.BRONZE)
				.job(request.job().trim())
				.residence(request.residence().trim())
				.bio(blankToNull(request.bio()))
				.build());

		String photoPath = blankToNull(request.photoPath());
		if (photoPath != null) {
			memberPhotoRepository.save(MemberPhoto.builder()
					.member(member)
					.filePath(photoPath)
					.sortOrder(0)
					.isPrimary(true)
					.build());
		}

		return toAuthResponse(account, member);
	}

	@Transactional(readOnly = true)
	public AuthResponse login(LoginRequest request) {
		Account account = accountRepository.findByLoginId(request.loginId().trim())
				.orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "아이디 또는 비밀번호가 올바르지 않습니다."));

		if (!passwordEncoder.matches(request.password(), account.getPassword())) {
			throw new ApiException(HttpStatus.UNAUTHORIZED, "아이디 또는 비밀번호가 올바르지 않습니다.");
		}

		Member member = memberRepository.findByAccountId(account.getId())
				.orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "회원 정보가 없습니다."));

		return toAuthResponse(account, member);
	}

	private AuthResponse toAuthResponse(Account account, Member member) {
		String token = jwtService.createToken(
				account.getId(),
				account.getLoginId(),
				account.getRole().name());
		String photoUrl = memberPhotoRepository
				.findFirstByMemberIdAndIsPrimaryTrueOrderBySortOrderAsc(member.getId())
				.or(() -> memberPhotoRepository.findFirstByMemberIdOrderBySortOrderAsc(member.getId()))
				.map(MemberPhoto::getFilePath)
				.map(photoUrlResolver::toPublicUrl)
				.orElse(null);

		return new AuthResponse(
				token,
				account.getId(),
				account.getLoginId(),
				member.getNickname(),
				member.getGender(),
				member.getGrade(),
				photoUrl,
				member.getBio(),
				account.getRole());
	}

	private String blankToNull(String value) {
		if (value == null || value.isBlank()) {
			return null;
		}
		return value.trim();
	}
}
