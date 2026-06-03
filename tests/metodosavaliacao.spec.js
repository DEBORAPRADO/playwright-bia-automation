const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ context }) => {
  await context.clearCookies();
});

const LoginPage = require('../pages/LoginPage');
const BibliotecaMatrizPage = require('../pages/BibliotecaMatrizPage');
const creds = require('../fixtures/credentials');

test.describe('BIA - Métodos de Avaliação', () => {

  test.setTimeout(120000);

  const tituloOriginal = 'QA Metodo Automacao';
  const tituloEditado = 'QA Metodo Editado';
  const tituloSidebar = 'QA Metodo Sidebar';

  // =========================
  // LOGIN
  // =========================
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.acessar(creds.baseUrl);
    await login.login(creds.user, creds.password);
  });

  // =========================
  // SCENARIO 01
  // CADASTRO
  // =========================
  test('Scenario 01 - Cadastro sucesso', async ({ page }) => {
    const bia = new BibliotecaMatrizPage(page);

    await bia.navegarAteBIA();
    await bia.clicarNovoItem();
    await bia.preencherTitulo(tituloOriginal);
    await bia.preencherDescricao('Descrição do método de avaliação');
    await bia.salvar();

    // Valida que o método foi salvo com sucesso
    await bia.validarCadastroSucesso();
    await bia.voltarListagem();
  });

  // =========================
  // SCENARIO 02
  // DUPLICIDADE
  // =========================
  test('Scenario 02 - Duplicidade', async ({ page }) => {
    const bia = new BibliotecaMatrizPage(page);

    await bia.navegarAteBIA();
    await bia.clicarNovoItem();
    await bia.preencherTitulo(tituloOriginal);
    await bia.preencherDescricao('Descrição duplicada');
    await bia.salvar();

    await expect(bia.btnNovoItemCadastro).toBeDisabled();
    await bia.voltarListagem();
  });

  // =========================
  // SCENARIO 03
  // EDITAR
  // =========================
  test('Scenario 03 - Editar e exibir alterações', async ({ page }) => {
    const bia = new BibliotecaMatrizPage(page);

    await bia.navegarAteBIA();
    await bia.pesquisarMetodo(tituloOriginal);
    await bia.editarMetodo(tituloOriginal, tituloEditado);
    await bia.pesquisarMetodo(tituloEditado);

    const linhaEditada = bia.getLinhaMetodo(tituloEditado);
    await expect(linhaEditada).toBeVisible({ timeout: 30000 });
    const tituloExibido = (
      await linhaEditada
        .getByRole('cell')
        .nth(1)
        .innerText()
    ).trim();
    expect(tituloExibido).toBe(tituloEditado);
  });

  // =========================
  // SCENARIO 04
  // EXCLUIR
  // =========================
  test('Scenario 04 - Excluir item editado e validar sem resultados', async ({ page }) => {
    const bia = new BibliotecaMatrizPage(page);

    await bia.navegarAteBIA();
    await bia.pesquisarMetodo(tituloEditado);
    await bia.excluirMetodo(tituloEditado);
    await bia.pesquisarMetodoSemResultado(tituloEditado);
  });

  // =========================
  // SCENARIO 05
  // VALIDAÇÃO DE CAMPO OBRIGATÓRIO
  // =========================
  test('Scenario 05 - Validação de campo obrigatório', async ({ page }) => {
    const bia = new BibliotecaMatrizPage(page);

    await bia.navegarAteBIA();
    await bia.clicarNovoItem();
    await bia.inputTitulo.click();
    await bia.inputTitulo.fill('');
    await page.click('body', { position: { x: 0, y: 0 } });

    await bia.validarCampoObrigatorio();
  
  });

  // =========================
  // SCENARIO 06
  // SIDEBAR MÉTODOS DE AVALIAÇÃO
  // =========================
test(
  'Scenario 06 - Validar título obrigatório no sidebar de método',
  async ({ page }) => {

    const bia =
      new BibliotecaMatrizPage(page);

    await bia.navegarAteBIA();

    await bia.clicarNovoItem();

    await bia.preencherTitulo(
      tituloSidebar
    );

    await bia.preencherDescricao(
      'Descrição para validação de sidebar'
    );

    await bia.salvar();

    await bia.validarNovoItemMetodoAvaliacaoHabilitado();

    await bia.clicarNovoItemMetodoAvaliacao();

    // garante que o sidebar abriu
    await expect(
      bia.inputTituloMetodoSidebar
    ).toBeVisible({
      timeout: 30000
    });

    // dispara validação
    await bia.acionarValidacaoTituloObrigatorioSidebar();

    // valida mensagem
    await bia.validarTituloObrigatorioSidebar();

  
  }
);

});