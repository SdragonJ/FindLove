package com.findlove.domain.member;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MemberPhotoRepository extends JpaRepository<MemberPhoto, Long> {

	Optional<MemberPhoto> findFirstByMemberIdAndIsPrimaryTrueOrderBySortOrderAsc(Long memberId);

	Optional<MemberPhoto> findFirstByMemberIdOrderBySortOrderAsc(Long memberId);
}
