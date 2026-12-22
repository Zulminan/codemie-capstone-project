Feature: Non-fiction Bookstore Filtering

  Scenario: Filter books by format
    Given the user is on the Non-fiction Bookstore page
    When the user selects "Paperback" from Format and clicks "Apply Filters"
    Then only Paperback Non-fiction books are displayed

  Scenario: Combine format and minimum rating filters
    Given the user is on the Non-fiction Bookstore page
    When the user selects "Paperback" and "4.8+" and clicks "Apply Filters"
    Then "Atomic Habits" is displayed

  Scenario: Clear applied filters
    Given filters are applied on the Non-fiction Bookstore page
    When the user clicks "Clear Filters"
    Then all 6 Non-fiction books are displayed
