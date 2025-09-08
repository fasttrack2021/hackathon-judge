package com.hackathon.judgeadmin.repository;

import com.hackathon.judgeadmin.entity.Team;
import com.hackathon.judgeadmin.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TeamRepository extends JpaRepository<Team, Long> {
    
    Optional<Team> findByTeamName(String teamName);
    
    Optional<Team> findByTeamId(String teamId);
    
    Optional<Team> findByTeamLeader(User teamLeader);
    
    List<Team> findByStatus(Team.TeamStatus status);
    
    boolean existsByTeamName(String teamName);
    
    boolean existsByTeamId(String teamId);
    
    // @Query("SELECT t FROM Team t JOIN t.judges j WHERE j.id = :judgeId")
    // List<Team> findTeamsByJudgeId(@Param("judgeId") Long judgeId);
    
    // Temporary implementation - returns empty list since judges relationship doesn't exist
    default List<Team> findTeamsByJudgeId(Long judgeId) {
        return new java.util.ArrayList<>();
    }
    
    @Query("SELECT t FROM Team t WHERE t.teamLeader.id = :teamLeaderId")
    Optional<Team> findByTeamLeaderId(@Param("teamLeaderId") Long teamLeaderId);
    
    @Query("SELECT COUNT(t) FROM Team t WHERE t.status != 'DISQUALIFIED'")
    Long countActiveTeams();
    
    @Query("SELECT t FROM Team t WHERE t.status IN ('SUBMITTED', 'UNDER_REVIEW', 'SCORED')")
    List<Team> findTeamsForJudging();
    
    @Query("SELECT t FROM Team t LEFT JOIN t.scores s GROUP BY t.id ORDER BY AVG(CAST(s.bonusScore AS double)) DESC")
    List<Team> findTeamsOrderedByAverageScore();
}