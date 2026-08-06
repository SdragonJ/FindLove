package com.findlove.recommend;

import com.findlove.common.ApiException;
import com.findlove.config.PhotoUrlResolver;
import com.findlove.domain.account.Account;
import com.findlove.domain.member.Gender;
import com.findlove.domain.member.Member;
import com.findlove.domain.member.MemberPhoto;
import com.findlove.domain.member.MemberPhotoRepository;
import com.findlove.domain.member.MemberRepository;
import com.findlove.recommend.dto.ProfileCardResponse;
import java.time.LocalDate;
import java.time.Period;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RecommendService {

	private final MemberRepository memberRepository;
	private final MemberPhotoRepository memberPhotoRepository;
	private final PhotoUrlResolver photoUrlResolver;

	public RecommendService(
			MemberRepository memberRepository,
			MemberPhotoRepository memberPhotoRepository,
			PhotoUrlResolver photoUrlResolver) {
		this.memberRepository = memberRepository;
		this.memberPhotoRepository = memberPhotoRepository;
		this.photoUrlResolver = photoUrlResolver;
	}

	@Transactional(readOnly = true)
	public List<ProfileCardResponse> getRandomByGrade(Account meAccount, int limit) {
		Member me = memberRepository.findByAccountId(meAccount.getId())
				.orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "회원 정보가 없습니다."));

		Gender targetGender = me.getGender() == Gender.MALE ? Gender.FEMALE : Gender.MALE;
		List<Member> candidates = new ArrayList<>(
				memberRepository.findByIdNotAndGenderAndGrade(me.getId(), targetGender, me.getGrade()));

		if (candidates.isEmpty()) {
			throw new ApiException(HttpStatus.NOT_FOUND, "같은 등급에서 소개할 상대가 아직 없습니다.");
		}

		Collections.shuffle(candidates);
		int size = Math.min(Math.max(limit, 1), candidates.size());
		return candidates.subList(0, size).stream().map(this::toCard).toList();
	}

	private ProfileCardResponse toCard(Member member) {
		int age = Period.between(member.getBirthDate(), LocalDate.now()).getYears();
		String photoUrl = memberPhotoRepository
				.findFirstByMemberIdAndIsPrimaryTrueOrderBySortOrderAsc(member.getId())
				.or(() -> memberPhotoRepository.findFirstByMemberIdOrderBySortOrderAsc(member.getId()))
				.map(MemberPhoto::getFilePath)
				.map(photoUrlResolver::toPublicUrl)
				.orElse(null);

		return new ProfileCardResponse(
				member.getId(),
				member.getNickname(),
				age,
				member.getGrade(),
				photoUrl,
				member.getBio(),
				member.getMbti());
	}
}
