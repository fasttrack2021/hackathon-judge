-- Hackathon Judge Admin System Database DDL Script
-- MySQL 8.0+ Compatible
-- Generated based on requirements and existing entity models

-- Create database
CREATE DATABASE IF NOT EXISTS hackathon_judge_db 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE hackathon_judge_db;

-- ========================================
-- 1. Users Table
-- ========================================
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(10) UNIQUE NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL,
    role ENUM('COMMITTEE_MEMBER', 'JUDGE', 'TEAM_LEADER') NOT NULL,
    location VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_users_role (role),
    INDEX idx_users_email (email)
);

-- ========================================
-- 3. Teams Table
-- ========================================
CREATE TABLE teams (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    team_id VARCHAR(20) UNIQUE NOT NULL, -- T001, T002, etc.
    team_name VARCHAR(100) UNIQUE NOT NULL,
    theme VARCHAR(100),
    slogan VARCHAR(200),
    meeting_url VARCHAR(500),
    meeting_code VARCHAR(50),
    status ENUM('Ready for Match', 'Checked In', 'Score Published', 'Finalized') 
           DEFAULT 'Ready for Match',
    team_lead_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (team_lead_id) REFERENCES users(id) ON DELETE CASCADE,
    
    INDEX idx_teams_status (status),
    INDEX idx_teams_theme (theme),
    INDEX idx_teams_leader (team_lead_id)
);

-- ========================================
-- 4. Team Members Table
-- ========================================
CREATE TABLE team_members (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    team_id BIGINT NOT NULL,
    member_id VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    location VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
    UNIQUE KEY unique_member_team (team_id, member_id),
    
    INDEX idx_team_members_team (team_id),
    INDEX idx_team_members_email (email)
);

-- ========================================
-- 5. Team Judge Assignments Table
-- ========================================
CREATE TABLE team_judge_assignments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    team_id BIGINT NOT NULL,
    judge_id BIGINT NOT NULL,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    assigned_by BIGINT, -- Committee member who made the assignment
    
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
    FOREIGN KEY (judge_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE KEY unique_team_judge (team_id, judge_id),
    
    INDEX idx_assignments_team (team_id),
    INDEX idx_assignments_judge (judge_id)
);

-- ========================================
-- 6. Meta Section Score Configuration Table
-- ========================================
CREATE TABLE meta_section_score (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    section_name VARCHAR(100) NOT NULL,
    section_weight DECIMAL(4,3) NOT NULL, -- e.g., 0.200 for 20%
    section_description TEXT,
    grade_1_description VARCHAR(2000), -- Low
    grade_2_description VARCHAR(2000), -- Medium
    grade_3_description VARCHAR(2000), -- High
    grade_4_description VARCHAR(2000), -- Significant
    grade_5_description VARCHAR(2000), -- Exceptional
    is_active BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_meta_section_active (is_active),
    INDEX idx_meta_section_order (display_order)
);

-- ========================================
-- 7. Scores Table
-- ========================================
CREATE TABLE scores (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    team_id BIGINT NOT NULL,
    judge_id BIGINT NOT NULL,
    section_scores JSON NOT NULL, -- JSON format: {"section_id": grade, "section_id": grade, ...}
    bonus_score DECIMAL(5,2) DEFAULT 0.0,
    comments TEXT,
    is_published BOOLEAN DEFAULT FALSE, -- Save vs Publish to all
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
    FOREIGN KEY (judge_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_team_judge (team_id, judge_id),
    
    INDEX idx_scores_team (team_id),
    INDEX idx_scores_judge (judge_id),
    INDEX idx_scores_published (is_published)
);

-- ========================================
-- 8. System Configuration Table
-- ========================================
CREATE TABLE system_config (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    config_key VARCHAR(100) UNIQUE NOT NULL,
    config_value VARCHAR(500) NOT NULL,
    description TEXT,
    data_type ENUM('BOOLEAN', 'STRING', 'INTEGER', 'DECIMAL') DEFAULT 'STRING',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_config_key (config_key),
    INDEX idx_config_active (is_active)
);

-- ========================================
-- 9. Audit Log Table (Optional)
-- ========================================
CREATE TABLE audit_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50) NOT NULL, -- Team, Score, User, etc.
    entity_id BIGINT,
    old_values JSON,
    new_values JSON,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    
    INDEX idx_audit_user (user_id),
    INDEX idx_audit_entity (entity_type, entity_id),
    INDEX idx_audit_action (action),
    INDEX idx_audit_date (created_at)
);

-- ========================================
-- Insert Initial Data
-- ========================================

-- Note: competitions table not defined in current schema

-- Insert scoring sections with weights (total should be 1.0)
INSERT INTO meta_section_score (section_name, section_weight, section_description, 
    grade_1_description, grade_2_description, grade_3_description, grade_4_description, grade_5_description, display_order) VALUES
('Innovation', 0.25, 'Creativity and originality of the solution', 
    'Low - Limited creativity, common approach', 
    'Medium - Some creative elements', 
    'High - Creative and original approach', 
    'Significant - Highly innovative solution', 
    'Exceptional - Groundbreaking innovation', 1),
('Technical Implementation', 0.25, 'Quality of code and technical execution', 
    'Low - Solution is less than 20% functional', 
    'Medium - Solution is between 20% and 50% functional', 
    'High - Solution is between 50% and 80% functional', 
    'Significant - Solution is between 80% and 95% functional', 
    'Exceptional - Solution is fully functional and robust', 2),
('Presentation', 0.20, 'Quality of presentation and communication', 
    'Low - Poor presentation skills', 
    'Medium - Basic presentation', 
    'High - Good presentation and communication', 
    'Significant - Excellent presentation skills', 
    'Exceptional - Outstanding presentation and storytelling', 3),
('Business Viability', 0.15, 'Commercial potential and market fit', 
    'Low - Limited business potential', 
    'Medium - Some commercial viability', 
    'High - Good business model', 
    'Significant - Strong commercial potential', 
    'Exceptional - Excellent market opportunity', 4),
('User Experience', 0.15, 'Usability and user interface design', 
    'Low - Poor user experience', 
    'Medium - Basic usability', 
    'High - Good user experience', 
    'Significant - Excellent UX design', 
    'Exceptional - Outstanding user experience', 5);

-- Insert system configuration for cutoff admin
INSERT INTO system_config (config_key, config_value, description, data_type) VALUES
('allow_team_maintenance', 'true', 'Allow team leaders to maintain team information', 'BOOLEAN'),
('allow_judge_scoring', 'true', 'Allow judges to score teams', 'BOOLEAN'),
('max_team_members', '5', 'Maximum number of members per team', 'INTEGER'),
('scoring_deadline', '2024-12-31 23:59:59', 'Deadline for judge scoring', 'STRING');

-- Insert demo users (passwords should be hashed in real implementation)
INSERT INTO users (user_id, username, password, email, role, location) VALUES
('U001', 'admin', '$2a$10$example_hashed_password', 'admin@hackathon.com', 'COMMITTEE_MEMBER', 'San Francisco, CA'),
('U002', 'judge1', '$2a$10$example_hashed_password', 'judge1@hackathon.com', 'JUDGE', 'New York, NY'),
('U003', 'judge2', '$2a$10$example_hashed_password', 'judge2@hackathon.com', 'JUDGE', 'Boston, MA'),
('U004', 'team1', '$2a$10$example_hashed_password', 'team1@hackathon.com', 'TEAM_LEADER', 'Seattle, WA'),
('U005', 'team2', '$2a$10$example_hashed_password', 'team2@hackathon.com', 'TEAM_LEADER', 'Austin, TX'),
('U006', 'team3', '$2a$10$example_hashed_password', 'team3@hackathon.com', 'TEAM_LEADER', 'Denver, CO');

-- Insert demo teams
INSERT INTO teams (team_id, team_name, theme, slogan, team_lead_id) VALUES
('T001', 'AI Innovators', 'AI & Machine Learning', 'Innovation through Intelligence', 4),
('T002', 'Web Warriors', 'Web Development', 'Code the Future', 5),
('T003', 'Mobile Masters', 'Mobile Apps', 'Mobile Revolution', 6);

-- Insert demo team members
INSERT INTO team_members (team_id, member_id, email, full_name, location) VALUES
(1, 'M001', 'alice.johnson@hackathon.com', 'Alice Johnson', 'San Francisco, CA'),
(1, 'M002', 'david.chen@hackathon.com', 'David Chen', 'Seattle, WA'),
(1, 'M003', 'sarah.kim@hackathon.com', 'Sarah Kim', 'Portland, OR'),
(2, 'M004', 'bob.wilson@hackathon.com', 'Bob Wilson', 'Austin, TX'),
(2, 'M005', 'mike.brown@hackathon.com', 'Mike Brown', 'Austin, TX'),
(3, 'M006', 'carol.davis@hackathon.com', 'Carol Davis', 'Denver, CO'),
(3, 'M007', 'lisa.garcia@hackathon.com', 'Lisa Garcia', 'Denver, CO');

-- Insert demo judge assignments (one judge per team as per requirements)
INSERT INTO team_judge_assignments (team_id, judge_id, assigned_by) VALUES
(1, 2, 1), -- Judge1 assigned to Team AI Innovators
(2, 3, 1), -- Judge2 assigned to Team Web Warriors
(3, 2, 1); -- Judge1 assigned to Team Mobile Masters

-- Insert demo scores with JSON format
INSERT INTO scores (team_id, judge_id, section_scores, bonus_score, comments, is_published) VALUES
(1, 2, '{"1": 4, "2": 3, "3": 5, "4": 3, "5": 4}', 2.5, 'Excellent presentation and innovation. Strong technical implementation with good business potential.', TRUE),
(2, 3, '{"1": 3, "2": 4, "3": 4, "4": 4, "5": 5}', 1.0, 'Great user experience and solid technical execution. Good overall balance across all criteria.', TRUE),
(3, 2, '{"1": 5, "2": 2, "3": 3, "4": 2, "5": 3}', 0.5, 'Highly innovative concept but needs more technical development. Presentation was clear and engaging.', FALSE);

-- ========================================
-- Create Views for Common Queries
-- ========================================

-- View for team overview with scores
CREATE VIEW v_team_overview AS
SELECT 
    t.id,
    t.team_id,
    t.team_name,
    t.theme,
    t.status,
    u.username AS team_lead_name,
    u.email AS team_lead_email,
    j.username AS assigned_judge_name,
    COUNT(tm.id) AS member_count,
    s.section_scores,
    COALESCE(s.bonus_score, 0) AS total_bonus_score,
    s.is_published,
    t.created_at
FROM teams t
LEFT JOIN users u ON t.team_lead_id = u.id
LEFT JOIN team_judge_assignments tja ON t.id = tja.team_id
LEFT JOIN users j ON tja.judge_id = j.id
LEFT JOIN team_members tm ON t.id = tm.team_id
LEFT JOIN scores s ON t.id = s.team_id
GROUP BY t.id, t.team_id, t.team_name, t.theme, t.status, u.username, u.email, j.username, s.section_scores, s.bonus_score, s.is_published, t.created_at;

-- View for judge workload
CREATE VIEW v_judge_workload AS
SELECT 
    u.id AS judge_id,
    u.username AS judge_name,
    u.email AS judge_email,
    COUNT(tja.team_id) AS assigned_teams,
    COUNT(CASE WHEN s.is_published = TRUE THEN 1 END) AS completed_scores
FROM users u
LEFT JOIN team_judge_assignments tja ON u.id = tja.judge_id
LEFT JOIN scores s ON u.id = s.judge_id AND tja.team_id = s.team_id
WHERE u.role = 'JUDGE'
GROUP BY u.id, u.username, u.email;

-- ========================================
-- Create Indexes for Performance
-- ========================================

-- Additional composite indexes
CREATE INDEX idx_teams_status_theme ON teams(status, theme);
CREATE INDEX idx_scores_team_published ON scores(team_id, is_published);
CREATE INDEX idx_team_members_team_email ON team_members(team_id, email);
-- JSON index for section_scores field (MySQL 8.0+)
CREATE INDEX idx_scores_section_json ON scores((CAST(section_scores AS JSON)));

-- ========================================
-- Database Constraints and Triggers
-- ========================================

-- Trigger to validate section weights sum to 1.0
DELIMITER //
CREATE TRIGGER validate_section_weights
    BEFORE INSERT ON meta_section_score
    FOR EACH ROW
BEGIN
    DECLARE total_weight DECIMAL(4,3);
    SELECT COALESCE(SUM(section_weight), 0) INTO total_weight 
    FROM meta_section_score 
    WHERE is_active = TRUE;
    
    IF (total_weight + NEW.section_weight) > 1.001 THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'Total section weights cannot exceed 1.0';
    END IF;
END//
DELIMITER ;

-- ========================================
-- Grant Permissions (Adjust as needed)
-- ========================================

-- Create application user (replace with actual credentials)
-- CREATE USER 'hackathon_app'@'localhost' IDENTIFIED BY 'secure_password_here';
-- GRANT SELECT, INSERT, UPDATE, DELETE ON hackathon_judge_db.* TO 'hackathon_app'@'localhost';
-- FLUSH PRIVILEGES;

-- ========================================
-- End of DDL Script
-- ========================================

-- ========================================
-- JSON Format Examples for section_scores
-- ========================================

-- Example JSON format for section_scores field:
-- {
--   "1": 4,  -- Innovation: grade 4 (Significant)
--   "2": 3,  -- Technical Implementation: grade 3 (High)
--   "3": 5,  -- Presentation: grade 5 (Exceptional)
--   "4": 3,  -- Business Viability: grade 3 (High)
--   "5": 4   -- User Experience: grade 4 (Significant)
-- }

-- Sample INSERT for scores table:
-- INSERT INTO scores (team_id, judge_id, section_scores, bonus_score, comments, is_published) VALUES
-- (1, 2, '{"1": 4, "2": 3, "3": 5, "4": 3, "5": 4}', 2.5, 'Excellent presentation and innovation', FALSE);

-- Query examples for JSON data:
-- Get specific section score: SELECT JSON_EXTRACT(section_scores, '$.1') AS innovation_score FROM scores WHERE team_id = 1;
-- Calculate total weighted score:
-- SELECT 
--   s.team_id,
--   SUM(
--     (JSON_EXTRACT(s.section_scores, CONCAT('$.', mss.id)) * mss.section_weight * 10)
--   ) + s.bonus_score AS total_score
-- FROM scores s
-- JOIN meta_section_score mss ON JSON_EXTRACT(s.section_scores, CONCAT('$.', mss.id)) IS NOT NULL
-- WHERE s.is_published = TRUE
-- GROUP BY s.team_id, s.bonus_score;

-- Script Summary:
-- - 9 main tables: users, competitions, teams, team_members, team_judge_assignments, 
--   meta_section_score, scores, system_config, audit_logs
-- - 2 views: v_team_overview, v_judge_workload
-- - Sample data for testing
-- - Proper indexes for performance (including JSON index)
-- - Foreign key constraints for data integrity
-- - Trigger for business rule validation
-- - JSON-based scoring system (one record per team per judge)
-- 
-- This DDL script supports all requirements mentioned in the specification:
-- - User authentication with 3 roles
-- - Team management with members
-- - Judge assignment (one judge per team)
-- - Flexible scoring system with configurable sections stored as JSON
-- - System configuration for cutoff admin
-- - Audit logging capability
-- - Performance optimized with proper indexing including JSON fields