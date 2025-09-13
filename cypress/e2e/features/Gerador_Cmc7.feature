Feature: Gerador de CMC7 valido

Scenario: Acessar o site de geração de cmc7 e gerar o Número do Cmc7/Dados bancários
    Given que acesse o site de geracao de cmc7
    When  preencho os campos obrigatórios para geracao de um cmc7 e dados bancarios
    Then  gerar um numero de cmc7 e dados bancarios validos