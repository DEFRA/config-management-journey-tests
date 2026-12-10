@api @config-broker @health @dev
Feature: Config Broker - Health Checks

  Background: Ensure the Config Broker application is running
    Given the Config Broker application is running

  Scenario: Check the health of the Config Broker application
    When I check the health endpoint
    Then I should receive a healthy response
