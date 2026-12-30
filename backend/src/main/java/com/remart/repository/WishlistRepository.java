package com.remart.repository;

import com.remart.entity.Wishlist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface WishlistRepository extends JpaRepository<Wishlist, Long> {
    boolean existsByUserIdAndProductId(Long userId, Long productId);
    Optional<Wishlist> findByUserIdAndProductId(Long userId, Long productId);

    @Query("select w from Wishlist w join fetch w.product p join fetch p.category join fetch p.seller where w.user.id = :userId order by w.createdAt desc")
    List<Wishlist> findAllByUserIdWithProduct(@Param("userId") Long userId);
}
