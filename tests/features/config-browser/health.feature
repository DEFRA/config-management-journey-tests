@api @config-browser @health @dev
Feature: Config Browser - Health Checks

  Background: Ensure the back office application is running
    Given the Config Browser application is running

  Scenario: Check the health of the Config Browser application
    When I check the health endpoint
    Then I should receive a healthy response
