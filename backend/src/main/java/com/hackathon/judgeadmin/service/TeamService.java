package com.hackathon.judgeadmin.service;

import com.hackathon.judgeadmin.entity.Team;
import com.hackathon.judgeadmin.entity.User;
import com.hackathon.judgeadmin.repository.TeamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TeamService {

    @Autowired
    private TeamRepository teamRepository;

    public List<Team> findAll() {
        return teamRepository.findAll();
    }

    public Team findById(Long id) {
        return teamRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Team not found with id: " + id));
    }

    public Optional<Team> findByTeamId(String teamId) {
        return teamRepository.findByTeamId(teamId);
    }

    public Optional<Team> findByTeamName(String teamName) {
        return teamRepository.findByTeamName(teamName);
    }

    public List<Team> findByStatus(Team.TeamStatus status) {
        return teamRepository.findByStatus(status);
    }

    public Team createTeam(String teamId, String teamName, String theme, String slogan, User teamLeader) {
        if (teamRepository.existsByTeamId(teamId)) {
            throw new RuntimeException("Team ID already exists: " + teamId);
        }
        if (teamRepository.existsByTeamName(teamName)) {
            throw new RuntimeException("Team name already exists: " + teamName);
        }

        Team team = new Team(teamId, teamName, theme, slogan, teamLeader);
        return teamRepository.save(team);
    }

    public Team updateTeam(Long id, Team updatedTeam) {
        Team existingTeam = findById(id);
        
        if (updatedTeam.getTeamId() != null && !updatedTeam.getTeamId().equals(existingTeam.getTeamId())) {
            if (teamRepository.existsByTeamId(updatedTeam.getTeamId())) {
                throw new RuntimeException("Team ID already exists: " + updatedTeam.getTeamId());
            }
            existingTeam.setTeamId(updatedTeam.getTeamId());
        }
        
        if (updatedTeam.getTeamName() != null && !updatedTeam.getTeamName().equals(existingTeam.getTeamName())) {
            if (teamRepository.existsByTeamName(updatedTeam.getTeamName())) {
                throw new RuntimeException("Team name already exists: " + updatedTeam.getTeamName());
            }
            existingTeam.setTeamName(updatedTeam.getTeamName());
        }
        
        if (updatedTeam.getTheme() != null) {
            existingTeam.setTheme(updatedTeam.getTheme());
        }
        
        if (updatedTeam.getSlogan() != null) {
            existingTeam.setSlogan(updatedTeam.getSlogan());
        }
        
        if (updatedTeam.getMeetingUrl() != null) {
            existingTeam.setMeetingUrl(updatedTeam.getMeetingUrl());
        }
        
        if (updatedTeam.getMeetingCode() != null) {
            existingTeam.setMeetingCode(updatedTeam.getMeetingCode());
        }
        
        if (updatedTeam.getStatus() != null) {
            existingTeam.setStatus(updatedTeam.getStatus());
        }
        
        if (updatedTeam.getTeamLeader() != null) {
            existingTeam.setTeamLeader(updatedTeam.getTeamLeader());
        }

        return teamRepository.save(existingTeam);
    }

    public void deleteTeam(Long id) {
        if (!teamRepository.existsById(id)) {
            throw new RuntimeException("Team not found with id: " + id);
        }
        teamRepository.deleteById(id);
    }

    public boolean existsByTeamId(String teamId) {
        return teamRepository.existsByTeamId(teamId);
    }

    public boolean existsByTeamName(String teamName) {
        return teamRepository.existsByTeamName(teamName);
    }
}