package com.findlove.admin;

import com.findlove.admin.dto.AdminMemberResponse;
import com.findlove.admin.dto.AdminMemberUpdateRequest;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

	private final AdminService adminService;

	public AdminController(AdminService adminService) {
		this.adminService = adminService;
	}

	@GetMapping("/members")
	@PreAuthorize("hasRole('ADMIN')")
	public List<AdminMemberResponse> listMembers() {
		return adminService.listMembers();
	}

	@PutMapping("/members/{memberId}")
	@PreAuthorize("hasRole('ADMIN')")
	public AdminMemberResponse updateMember(
			@PathVariable Long memberId,
			@Valid @RequestBody AdminMemberUpdateRequest request) {
		return adminService.updateMember(memberId, request);
	}
}
