@api @config-browser @e2e @dev
Feature: Config Browser - Journey Test

  Scenario: Basic journey test
    Given create a new config version "0.0.1" for the "water-management" grant via the config broker
    And I see a notification for the new config version "0.0.1" for the "water-management" grant
    Then I should be able to browse the new config version "0.0.1" for the "water-management" grant
    And I should see all configuration files for the new config version "0.0.1" for the "water-management" grant
