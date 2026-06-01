import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
// Ajustando os pontos (..) para chegar na pasta correta
import ServeRestPage from "../pages/ServeRestPage"; 
import { ELEMENTS } from "../../support/elements/elements";

Given("estou logado no serverest", () => {
    ServeRestPage.acessar();
});

When("acesso menu cadastrar usuários", () => {
    ServeRestPage.menuCadastrarUsuarios();
});
When("preencho os dados obrigatorios:", (tabela) => {
    const dados = tabela.rowsHash();
    ServeRestPage.preencherCadastroUsuarios(dados);

});
When("clico em cadastrar", () => {
    ServeRestPage.ClicarCadastrar();
});
Then("Usuario é cadastrado com sucesso!", () => {
    //ServeRestPage.PageListarUsuarios();
    cy.contains(ELEMENTS.pageListarUsuarios).should('be.visible').contains('Lista dos usuários');
}); 
When("visualizo a mensagem de erro {string}", (msg) => {
    cy.contains(ELEMENTS.emailJaCadastradoMsg).should('be.visible').and('contain', msg);
});

When("acesso menu listar usuários", () => {
    ServeRestPage.listarUsuarios();
});

When("localizo {string} e excluo o email do usuário cadastrado", (nome) => {
    cy.contains(ELEMENTS.pageListarUsuarios).should('be.visible');
    ServeRestPage.excluirUsuarioPorNome(nome);
});

Then("Usuario é excluido com sucesso!", () => {
    //ServeRestPage.validarUsuarioExcluido(nome);
    cy.contains(ELEMENTS.pageListarUsuarios).should('be.visible');
});
