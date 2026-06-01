@myinfo
Feature: Collect My data from my info page

 Background:
    Given user open page "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    When I enter valid username "Admin" and password "admin123"
    And I click the login button
    Then I should be redirected to the dashboard

  Scenario: Collect my data from my info page
    Given I am on the My Info page
    When user fetch First name "ET" and Last name "G"