Feature: Cadastrar usurio serverest
    Como um usuário da platafoma serverest
    Quero cadastrar outro usuário
    Para que ele tenha acesso a plataforma

    Background: 
        Given estou logado no serverest

    @web @sucesso
    Scenario: Realizar cadastro de usuário com sucesso
        When acesso menu cadastrar usuários
        And preencho os dados obrigatorios:

            | nome  | QA |
            | email | testeqaxx_sucesso@gmail.com |
            | senha | Wasafa@874 |

        And clico em cadastrar
        Then Usuario é cadastrado com sucesso!

    @web @erro
    Scenario: Cadastrar usuario com email ja cadastrdo
        When acesso menu cadastrar usuários
        And preencho os dados obrigatorios:

            | nome  | QA |
            | email | testeqaxx_sucesso@gmail.com |
            | senha | Wasafa@874 | 
        And clico em cadastrar
        Then visualizo a mensagem de erro "Este email já está sendo usado"
    
    @web @sucesso
    Scenario: Excluir usuario cadastrado
        When acesso menu listar usuários
        And localizo "testeqaxx_sucesso@gmail.com" e excluo o email do usuário cadastrado
        Then Usuario é excluido com sucesso!

    




