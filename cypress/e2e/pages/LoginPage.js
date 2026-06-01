import { LOGIN } from "../../support/elements/login";

class LoginPage {
    acessar() {
        cy.visit(Cypress.env('baseUrlServeRest'));
        cy.title().should('be.equal', 'Front - ServeRest');
    }
    preencher(campo, valor) {
        cy.get(campo).should('be.visible').type(valor);
    }
    clicar(elemento) {
    cy.get(elemento)
        .should('be.visible')
        .click();
    }
    title(elemento, condicao) {
    cy.get(elemento)
        .should(condicao);
    }
    validarMensagemErro(msg) {
        cy.contains(msg).should('be.visible');
    }
}
export default new LoginPage();