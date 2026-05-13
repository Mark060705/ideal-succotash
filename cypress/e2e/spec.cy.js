const VEGPONT = "https://fakestoreapi.com/products";
const OLDAL = "https://fruhuszar.github.io/js_fakestore/";
describe("passes", () => {
  it("passes", () => {
    cy.visit(OLDAL);
  });
});

describe("termékek lekérése végpontról", () => {
  it("hálózati válasz", () => {
    cy.intercept("GET", VEGPONT).as("getProducts");
    cy.visit(OLDAL);
    cy.get("#termekek").click();
    cy.wait("@getProducts").its("response.statusCode").should("eq", 304);
  });

  it("megjeleníti a termékeket", () => {
    cy.intercept("GET", VEGPONT).as("getProducts");
    cy.visit(OLDAL);
    cy.get("#termekek").click();

    cy.wait("@getProducts");
    cy.get(".card").should("have.length.greaterThan", 0);
  });
});


