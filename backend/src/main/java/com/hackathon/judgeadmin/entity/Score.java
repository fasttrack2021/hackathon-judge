package com.hackathon.judgeadmin.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.Map;

@Entity
@Table(name = "scores", uniqueConstraints = {
    @UniqueConstraint(name = "unique_team_judge", columnNames = {"team_id", "judge_id"})
})
public class Score {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "team_id", nullable = false)
    private Team team;

    @ManyToOne
    @JoinColumn(name = "judge_id", nullable = false)
    private User judge;

    @Column(name = "section_scores", columnDefinition = "JSON")
    private String sectionScores; // JSON string storing section scores

    @Column(name = "bonus_score")
    private Double bonusScore = 0.0;

    @Column(columnDefinition = "TEXT")
    private String comments;

    @Column(name = "is_published")
    private Boolean isPublished = false;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Constructors
    public Score() {}

    public Score(Team team, User judge, String sectionScores, Double bonusScore, String comments) {
        this.team = team;
        this.judge = judge;
        this.sectionScores = sectionScores;
        this.bonusScore = bonusScore;
        this.comments = comments;
        this.isPublished = false;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Team getTeam() { return team; }
    public void setTeam(Team team) { this.team = team; }

    public User getJudge() { return judge; }
    public void setJudge(User judge) { this.judge = judge; }

    public String getSectionScores() { return sectionScores; }
    public void setSectionScores(String sectionScores) { this.sectionScores = sectionScores; }

    public Double getBonusScore() { return bonusScore; }
    public void setBonusScore(Double bonusScore) { this.bonusScore = bonusScore; }

    public Boolean getIsPublished() { return isPublished; }
    public void setIsPublished(Boolean isPublished) { this.isPublished = isPublished; }

    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}