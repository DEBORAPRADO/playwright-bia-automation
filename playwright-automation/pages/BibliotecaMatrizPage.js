const elements = require('../elements/BibliotecaMatrizElements');
const { expect } = require('@playwright/test');

class BibliotecaMatrizPage {

  constructor(page) {
    this.page = page;
  }

  async navegarAteBIA() {
    await this.page.click(elements.menuGCN);
    await this.page.click(elements.menuBIA);
    await this.page.click(elements.avaliacaoBIA);
  }

  async clicarNovoItem() {
    await this.page.click(elements.btnNovoItem);
  }

  async preencherMetodo(titulo, descricao) {
    await this.page.fill(elements.inputTitulo, titulo);
    await this.page.fill(elements.inputDescricao, descricao);
  }

  async salvar() {
    await this.page.click(elements.btnSalvar);
  }

  async validarCadastroSucesso(titulo) {
    await this.page.locator(`text=${titulo}`).waitFor();
  }

  async validarCampoObrigatorio() {
    await this.page.locator(elements.mensagemErro).waitFor();
  }

  async validarDuplicidade() {
    await this.page.locator(elements.mensagemDuplicidade).waitFor();
  }

  async criarMetodo(titulo) {
    await this.clicarNovoItem();
    await this.preencherMetodo(titulo, 'Descrição teste');
    await this.salvar();
  }

  async editarMetodo(tituloAntigo, novoTitulo) {
    await this.page.click(`text=${tituloAntigo}`);

    await this.page.click(elements.btnEditar);

    await this.page.fill(elements.inputTitulo, novoTitulo);

    await this.salvar();
  }

  async removerMetodoPorTitulo(titulo) {
    await this.page.locator(`text=${titulo}`).click();

    await this.page.click(elements.btnRemover);
  }

  async validarNaoExiste(titulo) {
    await expect(
      this.page.locator(`text=${titulo}`)
    ).not.toBeVisible();
  }

  // ===== FAIXAS =====

  async abrirModalFaixa() {
    await this.page.click(elements.btnNovaFaixa);
  }

  async preencherFaixaCompleta() {
    await this.page.fill(
      elements.inputTituloFaixa,
      'Faixa Teste'
    );

    await this.page.fill(
      elements.inputValorInicial,
      '1'
    );

    await this.page.fill(
      elements.inputValorFinal,
      '10'
    );
  }

  async salvarFaixa() {
    await this.page.click(
      elements.btnAplicarAlteracoes
    );
  }

  async validarFaixaCriada() {
    await this.page
      .locator('text=Faixa Teste')
      .waitFor();
  }

  async tentarSalvarFaixaVazia() {
    await this.page.click(
      elements.btnAplicarAlteracoes
    );
  }

  async validarErroFaixa() {
    await this.page
      .locator('text=obrigatório')
      .waitFor();
  }

  async criarFaixaRapida() {
    await this.abrirModalFaixa();

    await this.preencherFaixaCompleta();

    await this.salvarFaixa();
  }

  async editarFaixa() {
    await this.page.click(elements.btnEditar);

    await this.page.fill(
      elements.inputTituloFaixa,
      'Faixa Editada'
    );

    await this.salvarFaixa();
  }

  async validarFaixaEditada() {
    await this.page
      .locator('text=Faixa Editada')
      .waitFor();
  }

  async removerFaixa() {
    await this.page.click(elements.btnRemover);
  }

  async validarFaixaRemovida() {
    await expect(
      this.page.locator('text=Faixa Teste')
    ).not.toBeVisible();
  }
}

module.exports = BibliotecaMatrizPage;