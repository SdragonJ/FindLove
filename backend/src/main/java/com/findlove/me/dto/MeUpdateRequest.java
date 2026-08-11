package com.findlove.me.dto;

import com.findlove.domain.member.Gender;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record MeUpdateRequest(
		@Size(max = 40) String nickname,
		Gender gender,
		@Past(message = "생년월일은 과거 날짜여야 합니다.")
		LocalDate birthDate,
		@Size(max = 300) String bio,
		@Size(max = 4) String mbti,
		@Size(max = 60) String job,
		@Size(max = 80) String residence,
		String photoPath
) {
}
