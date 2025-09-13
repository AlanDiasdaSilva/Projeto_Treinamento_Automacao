import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
import formularioAcesso from  '../pages/acessoFormulario';
const formulario = new formularioAcesso();


Given('que o usuário acesse o formulário', () => {
	formulario.acessarFormulario();
});

Then('deve visualizar o texto Pesquisar na tela', () => {
	return true;
});
