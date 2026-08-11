package com.findlove.admin.dto;

import com.findlove.domain.member.Gender;
import com.findlove.domain.member.Grade;
import java.time.LocalDate;

public record AdminMemberResponse(
		Long memberId,
		Long accountId,
		String loginId,
		String nickname,
		Gender gender,
		int age,
		LocalDate birthDate,
		Grade grade,
		String bio,
		String mbti,
		String job,
		String residence,
		String photoUrl,
		String photoPath
) {
}
