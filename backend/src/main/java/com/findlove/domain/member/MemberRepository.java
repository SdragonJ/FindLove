package com.findlove.domain.member;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MemberRepository extends JpaRepository<Member, Long> {

	Optional<Member> findByAccountId(Long accountId);

	List<Member> findByIdNotAndGenderAndGrade(Long id, Gender gender, Grade grade);
}
