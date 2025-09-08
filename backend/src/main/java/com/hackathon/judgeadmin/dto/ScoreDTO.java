package com.hackathon.judgeadmin.dto;

import com.hackathon.judgeadmin.entity.Score;

import java.time.LocalDateTime;

public class ScoreDTO {
    private Long id;
    private Long teamId;
    private String teamName;
    private Long judgeId;
    private String judgeUsername;
    private String sectionScores; // JSON string
    private Double bonusScore;
    private String comments;
    private Boolean isPublished;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public ScoreDTO() {}

    public ScoreDTO(Score score) {
        this.id = score.getId();
        if (score.getTeam() != null) {
            this.teamId = score.getTeam().getId();
            this.teamName = score.getTeam().getTeamName();
        }
        if (score.getJudge() != null) {
            this.judgeId = score.getJudge().getId();
            this.judgeUsername = score.getJudge().getUsername();
        }
        this.sectionScores = score.getSectionScores();
        this.bonusScore = score.getBonusScore();
        this.comments = score.getComments();
        this.isPublished = score.getIsPublished();
        this.createdAt = score.getCreatedAt();
        this.updatedAt = score.getUpdatedAt();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getTeamId() { return teamId; }
    public void setTeamId(Long teamId) { this.teamId = teamId; }

    public String getTeamName() { return teamName; }
    public void setTeamName(String teamName) { this.teamName = teamName; }

    public Long getJudgeId() { return judgeId; }
    public void setJudgeId(Long judgeId) { this.judgeId = judgeId; }

    public String getJudgeUsername() { return judgeUsername; }
    public void setJudgeUsername(String judgeUsername) { this.judgeUsername = judgeUsername; }

    public String getSectionScores() { return sectionScores; }
    public void setSectionScores(String sectionScores) { this.sectionScores = sectionScores; }

    public Double getBonusScore() { return bonusScore; }
    public void setBonusScore(Double bonusScore) { this.bonusScore = bonusScore; }

    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }

    public Boolean getIsPublished() { return isPublished; }
    public void setIsPublished(Boolean isPublished) { this.isPublished = isPublished; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}