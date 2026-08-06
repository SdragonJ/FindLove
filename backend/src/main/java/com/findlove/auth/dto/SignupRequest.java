package com.findlove.auth.dto;

import com.findlove.domain.member.Gender;
import com.findlove.domain.member.Grade;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record SignupRequest(
		@NotBlank(message = "이메일은 필수입니다.")
		@Email(message = "이메일 형식이 올바르지 않습니다.")
		String email,

		@NotBlank(message = "비밀번호는 필수입니다.")
		@Size(min = 6, message = "비밀번호는 6자 이상이어야 합니다.")
		String password,

		@NotBlank(message = "닉네임은 필수입니다.")
		@Size(max = 40, message = "닉네임은 40자 이하여야 합니다.")
		String nickname,

		@NotNull(message = "성별은 필수입니다.")
		Gender gender,

		@NotNull(message = "생년월일은 필수입니다.")
		@Past(message = "생년월일은 과거여야 합니다.")
		LocalDate birthDate,

		Grade grade,

		/** 로컬 상대 경로(photos/xxx.jpg) 또는 http(s) URL */
		String photoPath,

		String bio
) {
}
