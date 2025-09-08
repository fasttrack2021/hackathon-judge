package com.hackathon.judgeadmin.dto;

public class ScoreCreateRequest {
    private Long teamId;
    private Long judgeId;
    private String sectionScores; // JSON string
    private Double bonusScore;
    private String comments;
    private Boolean isPublished;

    public ScoreCreateRequest() {}

    // Getters and Setters
    public Long getTeamId() { return teamId; }
    public void setTeamId(Long teamId) { this.teamId = teamId; }

    public Long getJudgeId() { return judgeId; }
    public void setJudgeId(Long judgeId) { this.judgeId = judgeId; }

    public String getSectionScores() { return sectionScores; }
    public void setSectionScores(String sectionScores) { this.sectionScores = sectionScores; }

    public Double getBonusScore() { return bonusScore; }
    public void setBonusScore(Double bonusScore) { this.bonusScore = bonusScore; }

    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }

    public Boolean getIsPublished() { return isPublished; }
    public void setIsPublished(Boolean isPublished) { this.isPublished = isPublished; }
}