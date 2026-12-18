describe("Omar Archer Portfolio E2E Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/");
  });

  it("displays the homepage", () => {
    cy.get("h1").should("contain", "Omar Archer");
  });

  it("navigates to About", () => {
    cy.get('nav a[href="#about"]').click();
    cy.hash().should("eq", "#about");
    cy.get("#about h2").should("contain", "About Me");
  });

  it("navigates to Skills", () => {
    cy.get('nav a[href="#skills"]').click();
    cy.hash().should("eq", "#skills");
    cy.get("#skills h2").should("contain", "Technical Skills");
  });

  it("displays Student Task Manager", () => {
    cy.get('nav a[href="#projects"]').click();
    cy.hash().should("eq", "#projects");
    cy.get("#projects").should("contain", "Student Task Manager");
  });

  it("navigates to Contact", () => {
    cy.get('nav a[href="#contact"]').click();
    cy.hash().should("eq", "#contact");
    cy.get("#contact h2").should("contain", "Contact Me");
  });
});
