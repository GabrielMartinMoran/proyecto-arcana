@statblock @npc-ability-uses
Feature: Statblock traits with uses
  Creature traits can declare uses without changing passive traits.

  @integration
  Scenario: The statblock labels explicit trait uses without changing passive prose
    Given a creature has traits with a recharge threshold, limited uses, and no uses
    When the web statblock renders the creature
    Then the traits display "Recarga 5+" and "2 usos" for the explicit declarations
    And traits without uses have no usage label and keep their inline rolls

  @contract
  Scenario: The web app sends explicit trait uses to Foundry
    Given a creature has a trait with recharge threshold 5 and a same-named action
    And another trait has limited uses and a passive trait has no uses declaration
    When the web app synchronizes the creature with Foundry
    Then the recharge trait is sent with source "traits", maximum 1, and threshold 5
    And the same-named action has its own unchanged identity
    And the limited trait is sent and the passive trait is not

  @integration
  Scenario: Foundry renders and recharges a trait with its native controls
    Given a Foundry creature sheet receives a spent trait with recharge threshold 5
    When the sheet displays the trait under "Rasgos" and the user recharges it
    Then its counter is restored on a roll of 5
    And the embedded statblock is not reloaded

  @unit
  Scenario: Markdown exports preserve explicit trait uses
    Given a creature has a recharge trait and a trait without uses
    When the web app serializes a statblock and the bestiary table to Markdown
    Then both formats include the recharge threshold under traits
    And neither annotates the trait without uses
