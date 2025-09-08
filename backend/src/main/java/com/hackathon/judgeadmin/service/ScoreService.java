package com.hackathon.judgeadmin.service;

import com.hackathon.judgeadmin.entity.Score;
import com.hackathon.judgeadmin.entity.Team;
import com.hackathon.judgeadmin.entity.User;
import com.hackathon.judgeadmin.repository.ScoreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ScoreService {

    @Autowired
    private ScoreRepository scoreRepository;

    public List<Score> findAll() {
        return scoreRepository.findAll();
    }

    public Score findById(Long id) {
        return scoreRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Score not found with id: " + id));
    }

    public List<Score> findByTeam(Team team) {
        return scoreRepository.findByTeam(team);
    }

    public List<Score> findByJudge(User judge) {
        return scoreRepository.findByJudge(judge);
    }

    public List<Score> findByTeamAndJudge(Team team, User judge) {
        return scoreRepository.findByTeamAndJudge(team, judge);
    }

    public List<Score> findPublishedScores() {
        return scoreRepository.findByIsPublishedTrue();
    }

    public List<Score> findByTeamAndPublished(Team team) {
        return scoreRepository.findByTeamAndIsPublishedTrue(team);
    }

    public Score createScore(Team team, User judge, String sectionScores, Double bonusScore) {
        // Check if score already exists for this team-judge combination
        List<Score> existingScores = scoreRepository.findByTeamAndJudge(team, judge);
        if (!existingScores.isEmpty()) {
            throw new RuntimeException("Score already exists for team " + team.getTeamName() + " and judge " + judge.getUsername());
        }

        Score score = new Score(team, judge, sectionScores, bonusScore, null);
        return scoreRepository.save(score);
    }

    public Score updateScore(Long id, Score updatedScore) {
        Score existingScore = findById(id);
        
        if (updatedScore.getSectionScores() != null) {
            existingScore.setSectionScores(updatedScore.getSectionScores());
        }
        
        if (updatedScore.getBonusScore() != null) {
            existingScore.setBonusScore(updatedScore.getBonusScore());
        }
        
        if (updatedScore.getComments() != null) {
            existingScore.setComments(updatedScore.getComments());
        }
        
        if (updatedScore.getIsPublished() != null) {
            existingScore.setIsPublished(updatedScore.getIsPublished());
        }

        return scoreRepository.save(existingScore);
    }

    public Score publishScore(Long id) {
        Score score = findById(id);
        score.setIsPublished(true);
        return scoreRepository.save(score);
    }

    public Score unpublishScore(Long id) {
        Score score = findById(id);
        score.setIsPublished(false);
        return scoreRepository.save(score);
    }

    public void deleteScore(Long id) {
        if (!scoreRepository.existsById(id)) {
            throw new RuntimeException("Score not found with id: " + id);
        }
        scoreRepository.deleteById(id);
    }

    public boolean existsByTeamAndJudge(Team team, User judge) {
        List<Score> scores = scoreRepository.findByTeamAndJudge(team, judge);
        return !scores.isEmpty();
    }

    public List<Score> findScoresByTeamStatus(Team.TeamStatus status) {
        // This method needs to be implemented based on actual requirements
        // For now, return empty list
        return new ArrayList<>();
    }
}