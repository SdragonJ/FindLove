package com.findlove.domain.member;

import com.findlove.domain.account.AccountRole;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MemberRepository extends JpaRepository<Member, Long> {

	Optional<Member> findByAccountId(Long accountId);

	@Query("SELECT m FROM Member m JOIN FETCH m.account")
	List<Member> findAllWithAccount();

	@Query("""
			SELECT m FROM Member m
			JOIN m.account a
			WHERE m.id <> :id
			  AND m.gender = :gender
			  AND a.role = :role
			""")
	List<Member> findRecommendCandidates(
			@Param("id") Long id,
			@Param("gender") Gender gender,
			@Param("role") AccountRole role);
}
