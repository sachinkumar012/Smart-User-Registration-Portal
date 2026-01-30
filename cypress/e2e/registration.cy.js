// Cypress E2E Test: Smart User Registration Portal

describe('Smart Registration Form', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should show validation errors for empty required fields', () => {
    cy.get('button[type="submit"]').click();
    cy.get('.error-message').should('contain', 'required');
    cy.get('#errorSummary').should('be.visible');
  });

  it('should block disposable email domains', () => {
    cy.get('#email').type('user@tempmail.com');
    cy.get('#firstName').click(); // trigger blur
    cy.get('.error-message').should('contain', 'Disposable email');
    cy.get('button[type="submit"]').should('be.disabled');
  });

  it('should validate phone number based on country', () => {
    cy.get('#country').select('United States');
    cy.get('#phone').type('123');
    cy.get('#firstName').click();
    cy.get('.error-message').should('contain', 'valid phone');
    cy.get('button[type="submit"]').should('be.disabled');
  });

  it('should show password strength meter', () => {
    cy.get('#password').type('abc');
    cy.get('.strength-text').should('contain', 'Weak');
    cy.get('#password').clear().type('Abcdef12!');
    cy.get('.strength-text').should('contain', 'Strong');
  });

  it('should submit form with valid data and show success popup', () => {
    cy.get('#firstName').type('John');
    cy.get('#lastName').type('Doe');
    cy.get('#email').type('john.doe@example.com');
    cy.get('#country').select('United States');
    cy.get('#state').select('California');
    cy.get('#city').select('Los Angeles');
    cy.get('#countryCode').select('+1');
    cy.get('#phone').type('1234567890');
    cy.get('#age').type('25');
    cy.get('input[name="gender"][value="Male"]').check({force:true});
    cy.get('#address').type('123 Main St');
    cy.get('#password').type('Abcdef12!');
    cy.get('#confirmPassword').type('Abcdef12!');
    cy.get('#terms').check({force:true});
    cy.get('button[type="submit"]').should('not.be.disabled').click();
    cy.get('#successPopup').should('be.visible');
    cy.get('#closePopup').click();
    cy.get('#successPopup').should('not.be.visible');
  });
});
