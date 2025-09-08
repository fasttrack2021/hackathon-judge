package com.hackathon.judgeadmin.repository;

import com.hackathon.judgeadmin.entity.Score;
import com.hackathon.judgeadmin.entity.Team;
import com.hackathon.judgeadmin.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ScoreRepository extends JpaRepository<Score, Long> {
    
    List<Score> findByTeam(Team team);
    
    List<Score> findByJudge(User judge);
    
    List<Score> findByTeamAndJudge(Team team, User judge);
    
    List<Score> findByIsPublishedTrue();
    
    List<Score> findByTeamAndIsPublishedTrue(Team team);
    
    @Query("SELECT AVG(CAST(s.bonusScore AS double)) FROM Score s WHERE s.team.id = :teamId")
    Double findAverageScoreByTeamId(@Param("teamId") Long teamId);
    
    @Query("SELECT s.team.id, AVG(CAST(s.bonusScore AS double)) FROM Score s GROUP BY s.team.id ORDER BY AVG(CAST(s.bonusScore AS double)) DESC")
    List<Object[]> findTeamAverageScores();
    
    @Query("SELECT COUNT(DISTINCT s.team.id) FROM Score s WHERE s.judge.id = :judgeId")
    Long countTeamsScoredByJudge(@Param("judgeId") Long judgeId);
    
    @Query("SELECT s FROM Score s WHERE s.judge.id = :judgeId ORDER BY s.updatedAt DESC")
    List<Score> findRecentScoresByJudge(@Param("judgeId") Long judgeId);
}