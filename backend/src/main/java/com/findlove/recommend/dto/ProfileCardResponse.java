package com.findlove.recommend.dto;

import com.findlove.domain.member.Grade;

public record ProfileCardResponse(
		Long id,
		String nickname,
		int age,
		Grade grade,
		String photoUrl,
		String bio,
		String mbti
) {
}
