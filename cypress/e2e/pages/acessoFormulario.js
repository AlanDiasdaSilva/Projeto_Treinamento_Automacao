/// <reference types="cypress" />

class formularioAcesso {

    acessarFormulario(){
        cy.visit('src/index.html');
    };

}

export default formularioAcesso;