import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
import geradorCmc7Valido from '../../e2e/pages/Gerador_Cmc7';
const  gerador = new geradorCmc7Valido();


Given('que acesse o site de geracao de cmc7', () => {
	gerador.acessarSiteGeracaoCmc7();
});

When('preencho os campos obrigatórios para geracao de um cmc7 e dados bancarios', () => {
	gerador.preencherCamposObrigatorios();
});

Then('gerar um numero de cmc7 e dados bancarios validos', () => {
	gerador.geracaocmc7();

});
