 @login
Feature: Login

  Background:
    Given user open page "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"

  Scenario Outline: User can login with valid credentials
    When I enter valid username "<username>" and password "<password>"
    And I click the login button
    Then I should be redirected to the dashboard
  Examples:
    | username | password |
    | Admin    | admin123    |


  
  Scenario Outline: User can login with invalid credentials
    When I enter valid username "<username>" and password "<password>"
    And I click the login button
    Then I should not be redirected to the dashboard
  Examples:
    | username | password |
    | Admin    | admin    |  

