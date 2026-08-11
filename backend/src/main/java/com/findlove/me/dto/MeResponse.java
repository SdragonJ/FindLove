package com.findlove.me.dto;

import com.findlove.domain.member.Gender;
import com.findlove.domain.member.Grade;
import java.time.LocalDate;

public record MeResponse(
		Long memberId,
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
