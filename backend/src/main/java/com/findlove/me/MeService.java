package com.findlove.me;

import com.findlove.common.ApiException;
import com.findlove.config.PhotoUrlResolver;
import com.findlove.domain.account.Account;
import com.findlove.domain.member.Member;
import com.findlove.domain.member.MemberPhoto;
import com.findlove.domain.member.MemberPhotoRepository;
import com.findlove.domain.member.MemberRepository;
import com.findlove.me.dto.MeResponse;
import com.findlove.me.dto.MeUpdateRequest;
import java.time.LocalDate;
import java.time.Period;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MeService {

	private final MemberRepository memberRepository;
	private final MemberPhotoRepository memberPhotoRepository;
	private final PhotoUrlResolver photoUrlResolver;

	public MeService(
			MemberRepository memberRepository,
			MemberPhotoRepository memberPhotoRepository,
			PhotoUrlResolver photoUrlResolver) {
		this.memberRepository = memberRepository;
		this.memberPhotoRepository = memberPhotoRepository;
		this.photoUrlResolver = photoUrlResolver;
	}

	@Transactional(readOnly = true)
	public MeResponse getMe(Account account) {
		return toResponse(requireMember(account), account);
	}

	@Transactional
	public MeResponse updateMe(Account account, MeUpdateRequest request) {
		Member member = requireMember(account);

		if (request.nickname() != null && !request.nickname().isBlank()) {
			member.setNickname(request.nickname().trim());
		}
		if (request.gender() != null) {
			member.setGender(request.gender());
		}
		if (request.birthDate() != null) {
			member.setBirthDate(request.birthDate());
		}
		if (request.bio() != null) {
			member.setBio(request.bio().isBlank() ? null : request.bio().trim());
		}
		if (request.mbti() != null) {
			member.setMbti(request.mbti().isBlank() ? null : request.mbti().trim().toUpperCase());
		}
		if (request.job() != null) {
			member.setJob(request.job().isBlank() ? null : request.job().trim());
		}
		if (request.residence() != null) {
			member.setResidence(request.residence().isBlank() ? null : request.residence().trim());
		}

		if (request.photoPath() != null && !request.photoPath().isBlank()) {
			MemberPhoto primary = memberPhotoRepository
					.findFirstByMemberIdAndIsPrimaryTrueOrderBySortOrderAsc(member.getId())
					.orElse(null);
			if (primary != null) {
				primary.setFilePath(request.photoPath().trim());
			} else {
				memberPhotoRepository.save(MemberPhoto.builder()
						.member(member)
						.filePath(request.photoPath().trim())
						.sortOrder(0)
						.isPrimary(true)
						.build());
			}
		}

		return toResponse(member, account);
	}

	private Member requireMember(Account account) {
		return memberRepository.findByAccountId(account.getId())
				.orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "회원 정보가 없습니다."));
	}

	private MeResponse toResponse(Member member, Account account) {
		MemberPhoto photo = memberPhotoRepository
				.findFirstByMemberIdAndIsPrimaryTrueOrderBySortOrderAsc(member.getId())
				.or(() -> memberPhotoRepository.findFirstByMemberIdOrderBySortOrderAsc(member.getId()))
				.orElse(null);
		String path = photo != null ? photo.getFilePath() : null;
		int age = Period.between(member.getBirthDate(), LocalDate.now()).getYears();
		return new MeResponse(
				member.getId(),
				account.getLoginId(),
				member.getNickname(),
				member.getGender(),
				age,
				member.getBirthDate(),
				member.getGrade(),
				member.getBio(),
				member.getMbti(),
				member.getJob(),
				member.getResidence(),
				photoUrlResolver.toPublicUrl(path),
				path);
	}
}
