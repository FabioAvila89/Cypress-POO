
import { ELEMENTS } from '../../support/elements/elements'

class ServeRestPage {
    acessar() {
        cy.visit(Cypress.env('baseUrlServeRest'));
        cy.title().should('be.equal', 'Front - ServeRest');
        cy.get(ELEMENTS.email).type(Cypress.env('USERNAME'));
        cy.get(ELEMENTS.senha).type(Cypress.env('PASSWORD'));
        cy.get(ELEMENTS.entrarBtn).click();
    }

    menuCadastrarUsuarios() {
        cy.get(ELEMENTS.cadastrarUsuariosMenu).click();

    }

    preencherCadastroUsuarios(dados){
        cy.get(ELEMENTS.nomeCadastrarUsuario).should('be.visible').type(dados.nome);
        cy.get(ELEMENTS.emailCadastrarUsuario).should('be.visible').type(dados.email);
        cy.get(ELEMENTS.senhaCadastrarUsuario).should('be.visible').type(dados.senha);             
    
    }
    ClicarCadastrar(){
        cy.get(ELEMENTS.cadastrarBtn).click();
    }
    PageListarUsuarios(){
        cy.contains(ELEMENTS.pageListarUsuarios).should('be.visible').contains('Lista dos usuários');
    }
    excluirUsuarioPorNome(nome) {
        cy.contains('tr', nome, { timeout: 10000 })
          .should('be.visible')
          .find(ELEMENTS.excluirBtn)
          .click();
    }

    validarUsuarioExcluido(nome) {
        cy.contains('td', nome).should('not.exist');
    }

    listarUsuarios() {
        cy.get(ELEMENTS.listarUsuariosMenu).should('be.visible').click();
        cy.contains(ELEMENTS.pageListarUsuarios).should('be.visible');
    }   
}
export default new ServeRestPage();