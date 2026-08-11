package com.findlove.admin;

import com.findlove.admin.dto.AdminMemberResponse;
import com.findlove.admin.dto.AdminMemberUpdateRequest;
import com.findlove.common.ApiException;
import com.findlove.config.PhotoUrlResolver;
import com.findlove.domain.account.AccountRole;
import com.findlove.domain.member.Member;
import com.findlove.domain.member.MemberPhoto;
import com.findlove.domain.member.MemberPhotoRepository;
import com.findlove.domain.member.MemberRepository;
import java.time.LocalDate;
import java.time.Period;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminService {

	private final MemberRepository memberRepository;
	private final MemberPhotoRepository memberPhotoRepository;
	private final PhotoUrlResolver photoUrlResolver;

	public AdminService(
			MemberRepository memberRepository,
			MemberPhotoRepository memberPhotoRepository,
			PhotoUrlResolver photoUrlResolver) {
		this.memberRepository = memberRepository;
		this.memberPhotoRepository = memberPhotoRepository;
		this.photoUrlResolver = photoUrlResolver;
	}

	@Transactional(readOnly = true)
	public List<AdminMemberResponse> listMembers() {
		return memberRepository.findAllWithAccount().stream()
				.filter(m -> m.getAccount().getRole() != AccountRole.ADMIN)
				.map(this::toResponse)
				.toList();
	}

	@Transactional
	public AdminMemberResponse updateMember(Long memberId, AdminMemberUpdateRequest request) {
		Member member = memberRepository.findById(memberId)
				.orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다."));
		if (member.getAccount().getRole() == AccountRole.ADMIN) {
			throw new ApiException(HttpStatus.BAD_REQUEST, "관리자 계정은 수정할 수 없습니다.");
		}

		if (request.nickname() != null && !request.nickname().isBlank()) {
			member.setNickname(request.nickname().trim());
		}
		if (request.gender() != null) {
			member.setGender(request.gender());
		}
		if (request.grade() != null) {
			member.setGrade(request.grade());
		}
		if (request.bio() != null) {
			member.setBio(request.bio().isBlank() ? null : request.bio().trim());
		}
		if (request.mbti() != null) {
			member.setMbti(request.mbti().isBlank() ? null : request.mbti().trim().toUpperCase());
		}
		if (request.birthDate() != null) {
			member.setBirthDate(request.birthDate());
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

		return toResponse(member);
	}

	private AdminMemberResponse toResponse(Member member) {
		MemberPhoto photo = memberPhotoRepository
				.findFirstByMemberIdAndIsPrimaryTrueOrderBySortOrderAsc(member.getId())
				.or(() -> memberPhotoRepository.findFirstByMemberIdOrderBySortOrderAsc(member.getId()))
				.orElse(null);
		String path = photo != null ? photo.getFilePath() : null;
		int age = Period.between(member.getBirthDate(), LocalDate.now()).getYears();
		return new AdminMemberResponse(
				member.getId(),
				member.getAccount().getId(),
				member.getAccount().getLoginId(),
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
