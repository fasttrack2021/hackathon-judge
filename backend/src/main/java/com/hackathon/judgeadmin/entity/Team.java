package com.hackathon.judgeadmin.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.Set;

@Entity
@Table(name = "teams")
public class Team {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "team_id", unique = true, nullable = false)
    private String teamId; // T001, T002, etc.

    @Column(name = "team_name", unique = true, nullable = false)
    private String teamName;

    @Column(name = "theme")
    private String theme;

    @Column(name = "slogan")
    private String slogan;

    @Column(name = "meeting_url")
    private String meetingUrl;

    @Column(name = "meeting_code")
    private String meetingCode;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TeamStatus status = TeamStatus.READY_FOR_MATCH;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Relationship to team leader
    @OneToOne
    @JoinColumn(name = "team_lead_id", nullable = false)
    private User teamLeader;

    // Relationship to scores
    @OneToMany(mappedBy = "team", cascade = CascadeType.ALL)
    private Set<Score> scores;

    public enum TeamStatus {
        READY_FOR_MATCH("Ready for Match"),
        CHECKED_IN("Checked In"),
        SCORE_PUBLISHED("Score Published"),
        FINALIZED("Finalized");

        private final String displayName;

        TeamStatus(String displayName) {
            this.displayName = displayName;
        }

        public String getDisplayName() {
            return displayName;
        }
    }

    // Constructors
    public Team() {}

    public Team(String teamId, String teamName, String theme, String slogan, User teamLeader) {
        this.teamId = teamId;
        this.teamName = teamName;
        this.theme = theme;
        this.slogan = slogan;
        this.teamLeader = teamLeader;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTeamId() { return teamId; }
    public void setTeamId(String teamId) { this.teamId = teamId; }

    public String getTeamName() { return teamName; }
    public void setTeamName(String teamName) { this.teamName = teamName; }

    public String getTheme() { return theme; }
    public void setTheme(String theme) { this.theme = theme; }

    public String getSlogan() { return slogan; }
    public void setSlogan(String slogan) { this.slogan = slogan; }

    public String getMeetingUrl() { return meetingUrl; }
    public void setMeetingUrl(String meetingUrl) { this.meetingUrl = meetingUrl; }

    public String getMeetingCode() { return meetingCode; }
    public void setMeetingCode(String meetingCode) { this.meetingCode = meetingCode; }

    public TeamStatus getStatus() { return status; }
    public void setStatus(TeamStatus status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public User getTeamLeader() { return teamLeader; }
    public void setTeamLeader(User teamLeader) { this.teamLeader = teamLeader; }

    public Set<Score> getScores() { return scores; }
    public void setScores(Set<Score> scores) { this.scores = scores; }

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