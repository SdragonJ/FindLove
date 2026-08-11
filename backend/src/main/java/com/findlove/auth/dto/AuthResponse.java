package com.findlove.auth.dto;

import com.findlove.domain.account.AccountRole;
import com.findlove.domain.member.Gender;
import com.findlove.domain.member.Grade;

public record AuthResponse(
		String token,
		Long userId,
		String loginId,
		String nickname,
		Gender gender,
		Grade grade,
		String photoUrl,
		String bio,
		AccountRole role
) {
}
