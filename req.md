Help me to design a hackathon judge admin application. 

The frontend should be implemented in ReactJS and backend in Java, and database in MySQL

The application should have the following features:
1. User authentication and authorization. There are three type of users: committee member, judge and team leader.
2. There is a global header with logo which contains elements like Hackathon, AI, and user name and type, global header will be visible in every page top, and user click button logout from global header to logout.
3. There are peronal based homepage for each user.
   a. Team Lead can see two cards: one is "My Team Status", another is "Maintain My Team".
   b. Judge can see "Score Team" and "View My Teams" cards
   c. Committee member can see these cards: "Competition Dashboard", "Manage Teams", "Assign Judges", "Cutoff Admin"

4. In Cutoff Admin page, committee member can toggle below flag:
   a. Allow team leader to maitain team information, default Y
   b. Allow judge to score the team, default Y

5. In "Maintain My Team" page, team leader can maintain team information
   a. it will show team ID, team name, match theme
   b. team lead can change the Meeting URL, the meeting URL is used to join the meeting, can be either zoom or teams meeting
   c. team lead can change the Meeting code, the meeting code is used to join the meeting, if it is zoom meeting, the code is zoom meeting code, if it is teams meeting, the code is teams meeting code
   d. team lead can view the team status (Ready for Match, Checked In, Score Published, Finalized), if the status is Ready for Match, there is a button next to the status to change the status to Checked In
   e. team lead can change team slogon, slogon is a short sentence to describe the team
   

6. in "My Team Status" page, team lead can view the team name, match theme, team status, team lead can view the section scores, bonus score, and the total score once the judge publishes the score. 

7. The score is calculated by the following formula:
   a. Section score = (whole score of all * section weight) * (section grade/ total count of grades)
   b. Total score = (section score 1 + section score 2 + ... + section score n) + bonus score
   c. Bonus score is the extra score that team leader can add, it is optional.

   we can get section score information from table by sql "select section_name, section_weight, section_description, grade_1_description, grade_2_description, grade_3_description, grade_4_description, grade_5_description from meta_section_score"

   section_weight is a float number, it is the weight of the section, the sum of all section weight should be 1

7. in "Score Team" page, judge can select one team from his assigned teams, and then judge can score the team
   a. judge can select the team from a dropdown list
   b. judge can input the bonus score
   c. judge can select the section grade for each section, the grade is shown in dropdown along with short name and the desription. E.g.
      1 - Low (Solution is less than 20% functional)
      2 - Medium (Solution is between 20% and 50% functional)
      
      the short name mapping would be 
      1 - Low
      2 - Medium
      3 - High
      4 - Significant
      5 - Exceptional

   d. there will be "Save", "Publish to all" and Cancel button. 
   e. Save means the data is stored but only visible to the judge, judge can view the score in "View My Teams" page
   f. Publish to all means the data is stored and visible to the team lead

8. in "View My Teams" page, judge can view the status of his assigned teams in a data grid
   a. the columns include the team ID, Team name, team lead, total score,  team status, grade for each section, bonus score, and actions (there are two buttons shownin in each row, Call and Score)
   b. if judge click the call button, it will show a popup which display the meeting URL and meeting code, the url is showing as hyperlink, and the code is showing as plain text.
   c. if judge click the score button, it will take the judge to the "Score Team" page, and the team ID will be prefilled in the dropdown list.

9. in "Competition Dashboard" page, committee member can view the competition status
   a. there will be filter for Theme, Status, each with All option, and it's selected by default. there will be a clear icon within the filter to reset the option to all
   b. there will be two pie charts, one for count team by theme, another for count team for status. if user click the section of the theme pip chart, the selected item will assigned to the filter, and the data grid will be filtered by the selected theme. if user click the section of the status pip chart, the selected item will assigned to the filter, and the data grid will be filtered by the selected status.
   c. there will be a data grid below the pie charts, the columns include the team ID, team name, team lead, theme, status, total score, section grades and the bonus score.

10. in "Manage Teams" page, committee members can view all teams, and can filter by theme, team name.
   a. a data grid is shown below the filter, the columns include the team ID, team name, team lead, assigned judge and action column (including edit button)
   b. user can click edit button to edit the team information, including team name, team lead, assigned judge, team members (including member id, email, location)
   c. committee member can download the data into a spreadsheet, the spreadsheet will include two sheets, teams and team members. 
      i. teams sheet will include team id, team name, team lead, assigned judge
      ii. team members sheet will include team id, member id, email, location
   d. committee member can upload data from a spreadsheet. 
      i. the spreadsheet should include two sheets, teams and team members
      ii. teams sheet should include team id, team name, team lead, assigned judge
      iii. team members sheet should include team id, member id, email, location
      iv. the data in the spreadsheet should be validated, if the data is invalid, the user should be notified. the invalid data should be highlighted.
      v. if the data is valid, the user can click the upload button to upload the data.
      vii. if the upload is successful, the user can view the updated data in the data grid.
      viii. if the upload is failed, the user should be notified.
