package com.hackathon.judgeadmin.config;

import com.hackathon.judgeadmin.entity.User;
import com.hackathon.judgeadmin.entity.User.UserRole;
import com.hackathon.judgeadmin.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Check if users already exist to avoid duplicates
        if (userRepository.count() == 0) {
            createDemoUsers();
        }
    }

    private void createDemoUsers() {
        // Create Committee Member
        User admin = new User();
        admin.setUsername("admin");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setEmail("admin@hackathon.com");
        admin.setRole(UserRole.COMMITTEE_MEMBER);
        userRepository.save(admin);

        // Create Judge 1
        User judge1 = new User();
        judge1.setUsername("judge1");
        judge1.setPassword(passwordEncoder.encode("judge123"));
        judge1.setEmail("judge1@hackathon.com");
        judge1.setRole(UserRole.JUDGE);
        userRepository.save(judge1);

        // Create Judge 2
        User judge2 = new User();
        judge2.setUsername("judge2");
        judge2.setPassword(passwordEncoder.encode("judge123"));
        judge2.setEmail("judge2@hackathon.com");
        judge2.setRole(UserRole.JUDGE);
        userRepository.save(judge2);

        // Create Team Leader 1
        User teamLeader1 = new User();
        teamLeader1.setUsername("team1");
        teamLeader1.setPassword(passwordEncoder.encode("team123"));
        teamLeader1.setEmail("team1@hackathon.com");
        teamLeader1.setRole(UserRole.TEAM_LEADER);
        userRepository.save(teamLeader1);

        // Create Team Leader 2
        User teamLeader2 = new User();
        teamLeader2.setUsername("team2");
        teamLeader2.setPassword(passwordEncoder.encode("team123"));
        teamLeader2.setEmail("team2@hackathon.com");
        teamLeader2.setRole(UserRole.TEAM_LEADER);
        userRepository.save(teamLeader2);

        // Create Team Leader 3
        User teamLeader3 = new User();
        teamLeader3.setUsername("team3");
        teamLeader3.setPassword(passwordEncoder.encode("team123"));
        teamLeader3.setEmail("team3@hackathon.com");
        teamLeader3.setRole(UserRole.TEAM_LEADER);
        userRepository.save(teamLeader3);

        System.out.println("Demo users created successfully!");
        System.out.println("Committee Member: admin/admin123");
        System.out.println("Judge: judge1/judge123, judge2/judge123");
        System.out.println("Team Leaders: team1/team123, team2/team123, team3/team123");
    }
}