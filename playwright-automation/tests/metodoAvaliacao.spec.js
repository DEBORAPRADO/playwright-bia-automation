const { test, expect } = require('@playwright/test');

const LoginPage =
  require('../pages/LoginPage');

const BibliotecaMatrizPage =
  require('../pages/BibliotecaMatrizPage');

const creds =
  require('../fixtures/credentials');

test.describe(
  'BIA - Métodos de Avaliação',
  () => {

    test.beforeEach(async ({ page }) => {

      const login = new LoginPage(page);

      await login.acessar(creds.baseUrl);

      await login.login(
        creds.user,
        creds.password
      );
    });

    test(
      'Scenario 00 - Login',
      async ({ page }) => {

        await expect(
          page.locator('text=GCN')
        ).toBeVisible();
      }
    );

    test(
      'Scenario 01 - Acesso Biblioteca',
      async ({ page }) => {

        const bia =
          new BibliotecaMatrizPage(page);

        await bia.navegarAteBIA();

        await expect(
          page.locator('text=Novo Item')
        ).toBeVisible();
      }
    );

    test(
      'Scenario 02 - Cadastro sucesso',
      async ({ page }) => {

        const bia =
          new BibliotecaMatrizPage(page);

        const titulo =
          `Teste ${Date.now()}`;

        await bia.navegarAteBIA();

        await bia.criarMetodo(titulo);

        await bia.validarCadastroSucesso(
          titulo
        );
      }
    );

    test(
      'Scenario 03 - Campo obrigatório',
      async ({ page }) => {

        const bia =
          new BibliotecaMatrizPage(page);

        await bia.navegarAteBIA();

        await bia.clicarNovoItem();

        await bia.salvar();

        await bia.validarCampoObrigatorio();
      }
    );

    test(
      'Scenario 04 - Duplicidade',
      async ({ page }) => {

        const bia =
          new BibliotecaMatrizPage(page);

        const titulo =
          `Duplicado ${Date.now()}`;

        await bia.navegarAteBIA();

        await bia.criarMetodo(titulo);

        await bia.clicarNovoItem();

        await bia.preencherMetodo(
          titulo,
          'Teste'
        );

        await bia.salvar();

        await bia.validarDuplicidade();
      }
    );

    test(
      'Scenario 05 - Editar método',
      async ({ page }) => {

        const bia =
          new BibliotecaMatrizPage(page);

        const titulo =
          `Editar ${Date.now()}`;

        const novoTitulo =
          `Editado ${Date.now()}`;

        await bia.navegarAteBIA();

        await bia.criarMetodo(titulo);

        await bia.editarMetodo(
          titulo,
          novoTitulo
        );

        await bia.validarCadastroSucesso(
          novoTitulo
        );
      }
    );

    test(
      'Scenario 06 - Remover método',
      async ({ page }) => {

        const bia =
          new BibliotecaMatrizPage(page);

        const titulo =
          `Remover ${Date.now()}`;

        await bia.navegarAteBIA();

        await bia.criarMetodo(titulo);

        await bia.removerMetodoPorTitulo(
          titulo
        );

        await bia.validarNaoExiste(titulo);
      }
    );

  }
);