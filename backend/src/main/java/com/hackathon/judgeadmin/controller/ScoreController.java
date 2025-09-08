package com.hackathon.judgeadmin.controller;

import com.hackathon.judgeadmin.entity.Score;
import com.hackathon.judgeadmin.entity.Team;
import com.hackathon.judgeadmin.entity.User;
import com.hackathon.judgeadmin.service.ScoreService;
import com.hackathon.judgeadmin.service.TeamService;
import com.hackathon.judgeadmin.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/scores")
@CrossOrigin(origins = "*")
public class ScoreController {

    @Autowired
    private ScoreService scoreService;

    @Autowired
    private TeamService teamService;

    @Autowired
    private UserService userService;

    @GetMapping
    public ResponseEntity<List<Score>> getAllScores() {
        List<Score> scores = scoreService.findAll();
        return ResponseEntity.ok(scores);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Score> getScoreById(@PathVariable Long id) {
        try {
            Score score = scoreService.findById(id);
            return ResponseEntity.ok(score);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/team/{teamId}")
    public ResponseEntity<List<Score>> getScoresByTeam(@PathVariable Long teamId) {
        try {
            Team team = teamService.findById(teamId);
            List<Score> scores = scoreService.findByTeam(team);
            return ResponseEntity.ok(scores);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/judge/{judgeId}")
    public ResponseEntity<List<Score>> getScoresByJudge(@PathVariable Long judgeId) {
        try {
            User judge = userService.findById(judgeId);
            List<Score> scores = scoreService.findByJudge(judge);
            return ResponseEntity.ok(scores);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/team/{teamId}/judge/{judgeId}")
    public ResponseEntity<Score> getScoreByTeamAndJudge(@PathVariable Long teamId, @PathVariable Long judgeId) {
        try {
            Team team = teamService.findById(teamId);
            User judge = userService.findById(judgeId);
            List<Score> scores = scoreService.findByTeamAndJudge(team, judge);
            if (scores.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.ok(scores.get(0));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/published")
    public ResponseEntity<List<Score>> getPublishedScores() {
        List<Score> scores = scoreService.findPublishedScores();
        return ResponseEntity.ok(scores);
    }

    @GetMapping("/team/{teamId}/published")
    public ResponseEntity<List<Score>> getPublishedScoresByTeam(@PathVariable Long teamId) {
        try {
            Team team = teamService.findById(teamId);
            List<Score> scores = scoreService.findByTeamAndPublished(team);
            return ResponseEntity.ok(scores);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public ResponseEntity<?> createScore(@RequestBody Map<String, Object> request) {
        try {
            Long teamId = Long.valueOf(request.get("teamId").toString());
            Long judgeId = Long.valueOf(request.get("judgeId").toString());
            String sectionScores = (String) request.get("sectionScores");
            Double bonusScore = request.get("bonusScore") != null ? 
                    Double.valueOf(request.get("bonusScore").toString()) : 0.0;

            Team team = teamService.findById(teamId);
            User judge = userService.findById(judgeId);
            
            Score score = scoreService.createScore(team, judge, sectionScores, bonusScore);
            return ResponseEntity.ok(score);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateScore(@PathVariable Long id, @RequestBody Score updatedScore) {
        try {
            Score score = scoreService.updateScore(id, updatedScore);
            return ResponseEntity.ok(score);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/publish")
    public ResponseEntity<?> publishScore(@PathVariable Long id) {
        try {
            Score score = scoreService.publishScore(id);
            return ResponseEntity.ok(score);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/unpublish")
    public ResponseEntity<?> unpublishScore(@PathVariable Long id) {
        try {
            Score score = scoreService.unpublishScore(id);
            return ResponseEntity.ok(score);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteScore(@PathVariable Long id) {
        try {
            scoreService.deleteScore(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/team-status/{status}")
    public ResponseEntity<List<Score>> getScoresByTeamStatus(@PathVariable Team.TeamStatus status) {
        List<Score> scores = scoreService.findScoresByTeamStatus(status);
        return ResponseEntity.ok(scores);
    }
}