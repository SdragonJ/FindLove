package com.findlove.auth.dto;

import com.findlove.domain.member.Gender;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record SignupRequest(
		@NotBlank(message = "아이디는 필수입니다.")
		@Size(min = 3, max = 50, message = "아이디는 3~50자여야 합니다.")
		@Pattern(regexp = "^[a-zA-Z0-9_]+$", message = "아이디는 영문, 숫자, _ 만 가능합니다.")
		String loginId,

		@NotBlank(message = "비밀번호는 필수입니다.")
		@Size(min = 4, message = "비밀번호는 4자 이상이어야 합니다.")
		String password,

		@NotBlank(message = "이름은 필수입니다.")
		@Size(min = 1, max = 30, message = "이름은 1~30자여야 합니다.")
		String nickname,

		@NotNull(message = "성별은 필수입니다.")
		Gender gender,

		@NotNull(message = "생년월일은 필수입니다.")
		@Past(message = "생년월일은 과거 날짜여야 합니다.")
		LocalDate birthDate,

		@NotBlank(message = "직업은 필수입니다.")
		@Size(max = 60, message = "직업은 60자 이하여야 합니다.")
		String job,

		@NotBlank(message = "거주지는 필수입니다.")
		@Size(max = 80, message = "거주지는 80자 이하여야 합니다.")
		String residence,

		@Size(max = 300, message = "자기소개는 300자 이하여야 합니다.")
		String bio,

		/** 업로드 후 받은 상대경로. 예: photos/xxx.jpg */
		String photoPath
) {
}
