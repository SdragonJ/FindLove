package com.findlove.auth.dto;

import com.findlove.domain.member.Gender;
import com.findlove.domain.member.Grade;

public record AuthResponse(
		String token,
		Long userId,
		String email,
		String nickname,
		Gender gender,
		Grade grade,
		String photoUrl
) {
}
