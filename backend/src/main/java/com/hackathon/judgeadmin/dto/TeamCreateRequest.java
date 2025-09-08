package com.hackathon.judgeadmin.dto;

import com.hackathon.judgeadmin.entity.Team;

public class TeamCreateRequest {
    private String teamId;
    private String teamName;
    private String theme;
    private String slogan;
    private String meetingUrl;
    private String meetingCode;
    private Team.TeamStatus status;
    private Long teamLeaderId;

    public TeamCreateRequest() {}

    // Getters and Setters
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

    public Long getTeamLeaderId() { return teamLeaderId; }
    public void setTeamLeaderId(Long teamLeaderId) { this.teamLeaderId = teamLeaderId; }
}