Feature: Battle Card Game
  As a card game player
  I want to start
  so that

  Scenario: Starting the app
    When I start the app
    Then I can start a new game

  Scenario: Starting a new game
    When I start a new game
    And I get to play first
    Then I can play my card

  Scenario: Playing a round
    Given I have started
    When I start a new game
    And I get to play first
    Then I can play my card

