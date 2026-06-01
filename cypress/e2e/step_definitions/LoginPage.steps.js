import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../pages/LoginPage";
import { LOGIN } from "../../support/elements/login";

Given("acesso serverest", () => {
    LoginPage.acessar();
});
When("preencho email", () => {
    LoginPage.preencher(LOGIN.emailLogin,Cypress.env('USERNAME'));
});
When("preencho senha", () => {
    LoginPage.preencher(LOGIN.senhaLogin,Cypress.env('PASSWORD'));
});
When("clico em entrar", () => {
    LoginPage.clicar(LOGIN.EntrarBtn);
});
Then("login é realizado com sucesso!", () => {
    LoginPage.title(LOGIN.menuHome, 'be.visible');
});
Then("apresenta a mensagem de erro {string}", (msg) => {
    LoginPage.validarMensagemErro(msg);
});
