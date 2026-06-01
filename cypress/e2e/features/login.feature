Feature: Realizar Login
    Como um usuário quero  
    Quero realizar login na platafoma serverest
    Para que possa acessar a plataforma

    Background: 
        Given acesso serverest

    @web @sucesso
    Scenario: Realizar login com usuário cadastrado
        When  preencho email
        And   preencho senha
        And   clico em entrar
        Then  login é realizado com sucesso!

    @web @erro
    Scenario: Realizar login sem email
        When preencho senha
        And  clico em entrar
        Then apresenta a mensagem de erro "Email é obrigatório"

    @web @erro
    Scenario: Realizar login sem senha
        When preencho email
        And  clico em entrar
        Then apresenta a mensagem de erro "Password é obrigatório"