package com.findlove.auth;

import com.findlove.domain.account.Account;
import com.findlove.domain.account.AccountRepository;
import com.findlove.domain.account.AccountRole;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.List;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

	private final JwtService jwtService;
	private final AccountRepository accountRepository;

	public JwtAuthFilter(JwtService jwtService, AccountRepository accountRepository) {
		this.jwtService = jwtService;
		this.accountRepository = accountRepository;
	}

	@Override
	protected void doFilterInternal(
			HttpServletRequest request,
			HttpServletResponse response,
			FilterChain filterChain) throws ServletException, IOException {
		String header = request.getHeader(HttpHeaders.AUTHORIZATION);
		if (header != null && header.startsWith("Bearer ")) {
			String token = header.substring(7);
			try {
				Long accountId = jwtService.parseUserId(token);
				Account account = accountRepository.findById(accountId).orElse(null);
				if (account != null) {
					String roleName = account.getRole() == AccountRole.ADMIN ? "ROLE_ADMIN" : "ROLE_USER";
					UsernamePasswordAuthenticationToken auth = new UsernamePasswordAuthenticationToken(
							account,
							null,
							List.of(new SimpleGrantedAuthority(roleName)));
					SecurityContextHolder.getContext().setAuthentication(auth);
				}
			} catch (Exception ignored) {
				SecurityContextHolder.clearContext();
			}
		}
		filterChain.doFilter(request, response);
	}
}
