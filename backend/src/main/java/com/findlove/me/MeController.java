package com.findlove.me;

import com.findlove.domain.account.Account;
import com.findlove.me.dto.MeResponse;
import com.findlove.me.dto.MeUpdateRequest;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/me")
public class MeController {

	private final MeService meService;

	public MeController(MeService meService) {
		this.meService = meService;
	}

	@GetMapping
	public MeResponse me(@AuthenticationPrincipal Account account) {
		return meService.getMe(account);
	}

	@PutMapping
	public MeResponse update(
			@AuthenticationPrincipal Account account,
			@Valid @RequestBody MeUpdateRequest request) {
		return meService.updateMe(account, request);
	}
}
