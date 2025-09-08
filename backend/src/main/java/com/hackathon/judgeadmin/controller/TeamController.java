package com.hackathon.judgeadmin.controller;

import com.hackathon.judgeadmin.entity.Team;
import com.hackathon.judgeadmin.entity.User;
import com.hackathon.judgeadmin.service.TeamService;
import com.hackathon.judgeadmin.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/teams")
@CrossOrigin(origins = "*")
public class TeamController {

    @Autowired
    private TeamService teamService;

    @Autowired
    private UserService userService;

    @GetMapping
    public ResponseEntity<List<Team>> getAllTeams() {
        List<Team> teams = teamService.findAll();
        return ResponseEntity.ok(teams);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Team> getTeamById(@PathVariable Long id) {
        try {
            Team team = teamService.findById(id);
            return ResponseEntity.ok(team);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/team-id/{teamId}")
    public ResponseEntity<Team> getTeamByTeamId(@PathVariable String teamId) {
        return teamService.findByTeamId(teamId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Team>> getTeamsByStatus(@PathVariable Team.TeamStatus status) {
        List<Team> teams = teamService.findByStatus(status);
        return ResponseEntity.ok(teams);
    }

    @PostMapping
    public ResponseEntity<?> createTeam(@RequestBody Map<String, Object> request) {
        try {
            String teamId = (String) request.get("teamId");
            String teamName = (String) request.get("teamName");
            String theme = (String) request.get("theme");
            String slogan = (String) request.get("slogan");
            Long teamLeaderId = Long.valueOf(request.get("teamLeaderId").toString());

            User teamLeader = userService.findById(teamLeaderId);
            Team team = teamService.createTeam(teamId, teamName, theme, slogan, teamLeader);
            return ResponseEntity.ok(team);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateTeam(@PathVariable Long id, @RequestBody Team updatedTeam) {
        try {
            Team team = teamService.updateTeam(id, updatedTeam);
            return ResponseEntity.ok(team);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateTeamStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String status = request.get("status");
            Team team = teamService.findById(id);
            team.setStatus(Team.TeamStatus.valueOf(status));
            Team updatedTeam = teamService.updateTeam(id, team);
            return ResponseEntity.ok(updatedTeam);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTeam(@PathVariable Long id) {
        try {
            teamService.deleteTeam(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/exists/team-id/{teamId}")
    public ResponseEntity<Boolean> checkTeamIdExists(@PathVariable String teamId) {
        boolean exists = teamService.existsByTeamId(teamId);
        return ResponseEntity.ok(exists);
    }

    @GetMapping("/exists/team-name/{teamName}")
    public ResponseEntity<Boolean> checkTeamNameExists(@PathVariable String teamName) {
        boolean exists = teamService.existsByTeamName(teamName);
        return ResponseEntity.ok(exists);
    }
}