
Feature: Login

  # ==================================================
  # RULE 01 - LOGIN PAGE AND ACCESS
  # ==================================================

  Rule: Login page accessibility and protected resources

    @LOGIN-TC-001 @T1 @ui
    Scenario: LOGIN-TC-001 The login page displays the login form
      Given I am a "customer" who is not signed in
      When open the login page
      Then the login form shows the email field, the password field and the submit button
      And the "Sign in with Google" button is displayed

    @LOGIN-TC-025 @T1 @ui
    Scenario: LOGIN-TC-025 A protected page cannot be accessed without logging in
      Given I am a "customer" who is not signed in
      When I try to access the "account" page
      Then no session is opened
      And the visitor is redirected to the login page


  # ==================================================
  # RULE 02 - SUCCESSFUL AUTHENTICATION AND AUTHORIZATION
  # ==================================================

  Rule: Successful authentication and role-based access

    @LOGIN-TC-002 @T1 @ui @customer
    Scenario: LOGIN-TC-002 A customer can sign in with valid credentials
      Given a registered customer
      When open the login page
      And the customer signs in with the correct credentials
      Then the account page is displayed
      And an authenticated session is opened

    @LOGIN-TC-003 @T1 @ui @admin
    Scenario: LOGIN-TC-003 The admin can access the admin dashboard
      Given I am a "admin" who is not signed in
      When open the login page
      And I sign in using admin's credentials
      Then I "can" see the admin's dashboard
      And sign out without any modification

    @LOGIN-TC-026 @T1 @ui @customer
    Scenario: LOGIN-TC-026 A customer cannot access the administrator page
      Given a registered customer
      When open the login page
      And the customer signs in with the correct credentials
      And I try to access the "admin/dashboard" page
      Then I "cannot" see the admin's dashboard


  # ==================================================
  # RULE 03 - INVALID CREDENTIALS AND INPUT VALIDATION
  # ==================================================

  Rule: Invalid credentials and login field validation

    @LOGIN-TC-005 @T1 @ui @customer
    Scenario: LOGIN-TC-005 A wrong password is rejected
      Given a registered customer
      When open the login page
      And the customer signs in with a wrong password
      Then the default login error message is displayed
      And no session is opened

    @LOGIN-TC-006 @T1 @ui
    Scenario: LOGIN-TC-006 An unknown customer is rejected
      Given I am a "customer" who is not signed in
      When open the login page
      And the customer signs in with any mail and password
      Then the default login error message is displayed
      And no session is opened

    @LOGIN-TC-007 @T1 @ui @customer
    Scenario Outline: LOGIN-TC-007 Login with empty or invalid credentials
      Given a registered customer
      When open the login page
      And I try to log in with "<mail>" as email and "<password>" as password
      Then the email error message should be "<emailMessage>"
      And the password error message should be "<passwordMessage>"
      And no session is opened

      Examples:
        | mail            | password | emailMessage            | passwordMessage      |
        |                 | TU_PWD   | Email is required       |                      |
        | GENERATED_EMAIL |          |                         | Password is required |
        |                 |          | Email is required       | Password is required |
        | abc             | TU_PWD   | Email format is invalid |                      |

    @LOGIN-TC-008 @T1 @ui @customer
    Scenario: LOGIN-TC-008 A correct password with inverted casing is rejected
      Given a registered customer
      When open the login page
      And the customer signs in with a correct password with inverted casing
      Then the default login error message is displayed
      And no session is opened

    @LOGIN-TC-009 @T1 @ui @customer
    Scenario Outline: LOGIN-TC-009 Special characters are handled safely in login fields
      Given a registered customer
      When open the login page
      And I try to log in with "<mail>" as email and "<password>" as password
      Then the email error message should be "<emailMessage>"
      And the message "<errorMessage>" is displayed
      And no session is opened

      Examples:
        | mail            | password                  | emailMessage            | errorMessage              |
        | ' OR '1'='1     | TU_PWD                    | Email format is invalid |                           |
        | GENERATED_EMAIL | <script>alert(1)</script> |                         | Invalid email or password |


  # ==================================================
  # RULE 04 - ACCOUNT LOCKOUT
  # ==================================================

  Rule: Failed login attempts and account lockout policy

    @LOGIN-TC-012 @T1 @ui @customer
    Scenario: LOGIN-TC-012 Two failed attempts do not trigger a lockout
      Given a registered customer
      When open the login page
      And the customer submits an incorrect password 2 times
      And the customer signs in with the correct credentials
      Then the account page is displayed
      And an authenticated session is opened

    @LOGIN-TC-013 @T1 @ui @customer
    Scenario: LOGIN-TC-013 Three consecutive failed attempts lock the account
      Given a registered customer
      When open the login page
      And the customer submits an incorrect password 3 times
      And the customer signs in with the correct credentials
      Then the message "Account locked, too many failed attempts. Please contact the administrator." is displayed
      And no session is opened

    @LOGIN-TC-015 @T1 @ui @customer
    Scenario: LOGIN-TC-015 The failure counter resets after a successful login
      Given a registered customer
      When open the login page
      And the customer submits an incorrect password 2 times
      And the customer signs in with the correct credentials
      Then the account page is displayed
      And an authenticated session is opened
      And sign out without any modification
      When the customer submits an incorrect password 2 times
      And the customer signs in with the correct credentials
      Then the account page is displayed
      And an authenticated session is opened
      And sign out without any modification


  # ==================================================
  # RULE 05 - SESSION MANAGEMENT
  # ==================================================

  Rule: User logout and session invalidation

    @LOGIN-TC-029 @T1 @ui @customer
    Scenario: LOGIN-TC-029 Logging out terminates the authenticated session
      Given a registered customer
      When open the login page
      And the customer signs in with the correct credentials
      And sign out without any modification
      And I try to access the "account" page
      And I go back to the previous page
      Then no session is opened
      And the visitor is redirected to the login page
