package com.hackathon.judgeadmin.repository;

import com.hackathon.judgeadmin.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByUsername(String username);
    
    Optional<User> findByEmail(String email);
    
    boolean existsByUsername(String username);
    
    boolean existsByEmail(String email);
    
    List<User> findByRole(User.UserRole role);
    
    @Query("SELECT u FROM User u WHERE u.role = :role")
    List<User> findActiveUsersByRole(@Param("role") User.UserRole role);
    
    @Query("SELECT u FROM User u WHERE u.role = 'JUDGE'")
    List<User> findAllActiveJudges();
    
    @Query("SELECT u FROM User u WHERE u.role = 'TEAM_LEADER'")
    List<User> findAllActiveTeamLeaders();
    
    @Query("SELECT u FROM User u WHERE u.role = 'COMMITTEE_MEMBER'")
    List<User> findAllActiveCommitteeMembers();
}