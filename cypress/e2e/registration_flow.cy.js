// Cypress Automation for Smart User Registration Portal
// Covers Negative, Positive, and Logic Validation Scenarios

describe('Smart Registration Portal - Automation Flows', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('A. Negative Scenario: Missing Last Name', () => {
    cy.log('Page URL:', Cypress.config('baseUrl'));
    cy.title().then(title => cy.log('Page Title:', title));
    // Fill all except Last Name
    cy.get('#firstName').type('Alice');
    cy.get('#email').type('alice@example.com');
    cy.get('#country').select('United States');
    cy.get('#state').select('California');
    cy.get('#city').select('Los Angeles');
    cy.get('#countryCode').select('+1');
    cy.get('#phone').type('1234567890');
    cy.get('#age').type('30');
    cy.get('input[name="gender"][value="Female"]').check({force:true});
    cy.get('#address').type('123 Main St');
    cy.get('#password').type('Abcdef12!');
    cy.get('#confirmPassword').type('Abcdef12!');
    cy.get('#terms').check({force:true});
    cy.get('button[type="submit"]').click({force:true});
    // Validate error for Last Name
    cy.get('.form-group').eq(1).find('.error-message').should('contain', 'required');
    cy.get('#lastName').should('have.class', 'invalid');
    cy.screenshot('error-state');
  });

  it('B. Positive Scenario: Successful Registration', () => {
    // Fill all fields correctly
    cy.get('#firstName').type('John');
    cy.get('#lastName').type('Smith');
    cy.get('#email').type('john.smith@example.com');
    cy.get('#country').select('United States');
    cy.get('#state').select('California');
    cy.get('#city').select('Los Angeles');
    cy.get('#countryCode').select('+1');
    cy.get('#phone').type('9876543210');
    cy.get('#age').type('28');
    cy.get('input[name="gender"][value="Male"]').check({force:true});
    cy.get('#address').type('456 Main St');
    cy.get('#password').type('Abcdef12!');
    cy.get('#confirmPassword').type('Abcdef12!');
    cy.get('#terms').check({force:true});
    cy.get('button[type="submit"]').should('not.be.disabled').click();
    cy.get('#successPopup').should('be.visible');
    // Form fields reset
    cy.get('#registrationForm').within(() => {
      cy.get('input[type="text"], input[type="email"], input[type="number"], input[type="tel"], input[type="password"]').each($el => {
        cy.wrap($el).should('have.value', '');
      });
    });
    cy.screenshot('success-state');
    cy.get('#closePopup').click();
    cy.get('#successPopup').should('not.be.visible');
  });

  it('C. Form Logic Validation', () => {
    // Country/State/City dynamic
    cy.get('#country').select('India');
    cy.get('#state').find('option').should('contain', 'Maharashtra');
    cy.get('#state').select('Maharashtra');
    cy.get('#city').find('option').should('contain', 'Mumbai');
    // Password strength
    cy.get('#password').type('abc');
    cy.get('.strength-text').should('contain', 'Weak');
    cy.get('#password').clear().type('Abcdef12!');
    cy.get('.strength-text').should('contain', 'Strong');
    // Confirm password mismatch
    cy.get('#confirmPassword').type('wrongpass');
    cy.get('.form-group').eq(12).find('.error-message').should('contain', 'match');
    // Submit button disabled
    cy.get('button[type="submit"]').should('be.disabled');
  });
});
