package com.hackathon.judgeadmin.dto;

import com.hackathon.judgeadmin.entity.Team;

import java.time.LocalDateTime;

public class TeamDTO {
    private Long id;
    private String teamId;
    private String teamName;
    private String theme;
    private String slogan;
    private String meetingUrl;
    private String meetingCode;
    private Team.TeamStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Long teamLeaderId;
    private String teamLeaderUsername;

    public TeamDTO() {}

    public TeamDTO(Team team) {
        this.id = team.getId();
        this.teamId = team.getTeamId();
        this.teamName = team.getTeamName();
        this.theme = team.getTheme();
        this.slogan = team.getSlogan();
        this.meetingUrl = team.getMeetingUrl();
        this.meetingCode = team.getMeetingCode();
        this.status = team.getStatus();
        this.createdAt = team.getCreatedAt();
        this.updatedAt = team.getUpdatedAt();
        if (team.getTeamLeader() != null) {
            this.teamLeaderId = team.getTeamLeader().getId();
            this.teamLeaderUsername = team.getTeamLeader().getUsername();
        }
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

    public Team.TeamStatus getStatus() { return status; }
    public void setStatus(Team.TeamStatus status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public Long getTeamLeaderId() { return teamLeaderId; }
    public void setTeamLeaderId(Long teamLeaderId) { this.teamLeaderId = teamLeaderId; }

    public String getTeamLeaderUsername() { return teamLeaderUsername; }
    public void setTeamLeaderUsername(String teamLeaderUsername) { this.teamLeaderUsername = teamLeaderUsername; }
}