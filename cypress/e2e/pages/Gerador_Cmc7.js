import { gerarNumeroAleatorio } from '../../support/utils';

class geradorCmc7Valido {


    acessarSiteGeracaoCmc7() {
        cy.visit('https://www.veloso.adm.br/CMC7/CMC7DEMO.php');
    };

    preencherCamposObrigatorios() {

        const numeroComplementoGerado = gerarNumeroAleatorio(3);
        const numeroBancoGerado = gerarNumeroAleatorio(3);
        const numeroAgenciaGerado = gerarNumeroAleatorio(4);
        const numeroContaGerado = gerarNumeroAleatorio(6);
        const numeroChequeGerado = gerarNumeroAleatorio(6);

        cy.get('[name="Comp"]').type(numeroComplementoGerado);
        cy.get('[name="Banco"]').type(numeroBancoGerado);
        cy.get('[name="Agencia"]').type(numeroAgenciaGerado);
        cy.get('[name="Conta"]').type(numeroContaGerado);
        cy.get('[name="Cheque"]').type(numeroChequeGerado);

    }

    geracaocmc7() {

        //Clique no botão de geração do CMC7
        cy.get('form > :nth-child(7) > input').click();

       //Salvando no json o numero do cmc7 e os dados bancários. 

        let dados = {}; 

        cy.get('[border="1"] > tbody > :nth-child(2) > :nth-child(1)') 
            .invoke('text') 
            .then((text) => {
                const complemento = text.trim();
                dados.complemento = complemento;
            });
        cy.get('[border="1"] > tbody > :nth-child(2) > :nth-child(2)') 
            .invoke('text') 
            .then((text) => {
                const banco = text.trim();
                dados.banco = banco;
            });
        cy.get('tbody > :nth-child(2) > :nth-child(3)') 
            .invoke('text') 
            .then((text) => {
                const agencia = text.trim();
                dados.agencia = agencia;
            });
        cy.get('tbody > :nth-child(2) > :nth-child(4)') 
            .invoke('text') 
            .then((text) => {
                const c1 = text.trim();
                dados.c1 = c1;
            });
        cy.get('tbody > :nth-child(2) > :nth-child(5)') 
            .invoke('text') 
            .then((text) => {
                const conta = text.trim();
                dados.conta = conta;
            });

        cy.get('tbody > :nth-child(2) > :nth-child(6)')
            .invoke('text') 
            .then((text) => {
                const c2 = text.trim();
                dados.c2 = c2;
            });   
       cy.get('tbody > :nth-child(2) > :nth-child(7)') 
            .invoke('text') 
            .then((text) => {
                const numeroDocumento = text.trim();
                dados.numeroDocumento = numeroDocumento;
            });
        cy.get('tbody > :nth-child(2) > :nth-child(8)') 
            .invoke('text') 
            .then((text) => {
                const c3 = text.trim();
                dados.c3 = c3;
            });
        cy.get('font > i') 
            .invoke('text') 
            .then((text) => {
                const numeroCmc7 = text.trim();
                dados.numeroCmc7 = numeroCmc7;
                cy.writeFile('cypress/fixtures/GeradorCmc7/Cmc7.json', dados);
                console.log(dados);
            });            
    }


};
export default geradorCmc7Valido;