package com.findlove.recommend;

import com.findlove.domain.account.Account;
import com.findlove.recommend.dto.ProfileCardResponse;
import java.util.List;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendController {

	private final RecommendService recommendService;

	public RecommendController(RecommendService recommendService) {
		this.recommendService = recommendService;
	}

	@GetMapping
	public List<ProfileCardResponse> recommend(
			@AuthenticationPrincipal Account me,
			@RequestParam(defaultValue = "1") int limit) {
		return recommendService.getRandomByGrade(me, limit);
	}
}
