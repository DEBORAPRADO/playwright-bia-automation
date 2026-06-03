const elements =
  require('../elements/BibliotecaMatrizElements');

const { expect } =
  require('@playwright/test');

class BibliotecaMatrizPage {

  constructor(page) {
  this.page = page;
}

  // =========================
  // FRAME
  // =========================
  get frame() {

    return this.page
      .frameLocator(
        elements.frameContent
      )
      .frameLocator(
        elements.frameBIA
      );
  }

  // =========================
  // ELEMENTOS
  // =========================

  get menuGCN() {
    return this.page.locator(elements.menuGCN);
  }

  get menuBIA() {

    return this.page.locator(
      elements.avaliacaoBIA
    );
  }

  get btnNovoItem() {
    return this.frame.locator(elements.btnNovoItem);
  }

  get btnNovoItemCadastro() {
    return this.frame.locator(
      '[data-id="Bcp_MatrizAvaliacaoBia_Cadastro_MatrizAvaliacaoBiaMetodoNovo"]'
    );
  }

  get btnSalvar() {
    return this.frame.locator(elements.btnSalvar);
  }

  get btnVoltar() {

    return this.frame.locator(
      elements.btnVoltar
    );
  }

  get inputTitulo() {

    return this.frame
      .locator(elements.inputTitulo)
      .first();
  }

  get inputTituloPorLabel() {

    return this.frame.getByRole(
      'textbox',
      {
        name: /t[ií]tulo/i
      }
    ).first();
  }

  get labelTituloObrigatorio() {
    return this.frame.locator('label', {
      hasText: /t[ií]tulo\*/i
    }).first();
  }

  get inputPesquisa() {
    return this.frame
      .locator(elements.inputPesquisa)
      .first();
  }

  get inputTituloMetodoSidebar() {
  return this.frame.locator(
    '[data-id="Bcp_MatrizAvaliacaoBia_MetodoAside_MatrizAvaliacaoBiaMetodoTitulo"]'
  );
}

  get btnNovoItemMetodoAvaliacao() {
    return this.frame.locator(
      elements.btnNovoItemMetodoAvaliacao
    );
  }

  get mensagemTituloObrigatorioSidebar() {
    return this.page.locator(
      elements.mensagemTituloObrigatorioSidebar
    );
  }

  get btnAplicarAlteracoes() {
  return this.frame.locator(
    '[data-id="Bcp_MatrizAvaliacaoBia_MetodoAside_MatrizAvaliacaoBiaMetodoAsideAplicarAlteracoes"]'
  );
}

  get areaInformacoesSidebar() {
  return this.page.locator(
    'text=Faixas de avaliação Individual'
  ).first();
}

  get mensagemDuplicidade() {

    return this.page.locator(
      elements.mensagemDuplicidade
    );
  }

  get btnEditar() {

  return this.frame.locator(
    elements.btnEditar
  );
}

get btnExcluir() {
  return this.frame.locator(elements.btnExcluir);
}

 get btnConfirmarExclusaoModal() {
    return this.page.locator(elements.btnConfirmarExclusaoModal);
  }

 get mensagemTituloObrigatorioSidebar() {
  return this.page.locator('mat-error');
}

  get mensagemSemResultados() {

  return this.frame.locator(
    elements.mensagemSemResultados
  );
}


  // =========================
  // TINYMCE
  // =========================
  get tinyFrame() {

    return this.frame.frameLocator(
      elements.tinyFrame
    );
  }

  // =========================
  // LOG
  // =========================
  log(msg) {

    console.log(
      `👉 [BIA] ${msg}`
    );
  }

  getLinhaMetodo(titulo) {

    const tituloEscapado = titulo.replace(
      /[.*+?^${}()|[\]\\]/g,
      '\\$&'
    );

    return this.frame.getByRole(
      'row',
      {
        name: new RegExp(tituloEscapado, 'i')
      }
    ).first();
  }

  // =========================
  // FECHAR COOKIES
  // =========================
  async fecharCookies() {

    try {

      const botao =
        this.page.getByRole(
          'button',
          {
            name: /concordo|aceitar|ok/i
          }
        ).first();

      await botao.click({
        timeout: 10000
      });

    } catch {

      this.log(
        'Cookies não exibido'
      );
    }
  }

  async fecharModalAlteracoesNaoSalvas() {

    try {
      const modal = this.page.locator('text=Existem alterações não salvas!').first();

      if (await modal.isVisible({ timeout: 1500 }).catch(() => false)) {
        const botoesFechar = this.page.locator([
          'button:has-text("Não")',
          'button:has-text("Nao")',
          'button:has-text("Cancelar")',
          'button:has-text("Fechar")',
          'button:has-text("OK")'
        ].join(', '));

        if (await botoesFechar.first().isVisible().catch(() => false)) {
          await botoesFechar.first().click({ timeout: 5000 });
          this.log('Modal de alterações não salvas fechado');
        }
      }
    } catch {
      this.log('Modal de alterações não salvas não exibido');
    }
  }

  // =========================
  // CLICK SAFE
  // =========================
  async clickSafe(locator, nome) {

  await this.fecharCookies();
  await this.fecharModalAlteracoesNaoSalvas();

  this.log(`Click -> ${nome}`);

  let alvo = locator.first();
  const total = await locator.count();

  for (let i = 0; i < total; i += 1) {

    const candidato = locator.nth(i);

    if (await candidato.isVisible().catch(() => false)) {

      alvo = candidato;
      break;
    }
  }

  await alvo.waitFor({
  state: 'visible',
  timeout: 30000
})

  await alvo.scrollIntoViewIfNeeded();

  try {

    await alvo.click({
      timeout: 15000
    });

  } catch (e) {

    this.log(
      'Click normal falhou, tentando force click'
    );

    await alvo.click({
      force: true
    });
  }

  await this.fecharModalAlteracoesNaoSalvas();
}

  // =========================
  // NAVEGAR
  // =========================
  async navegarAteBIA() {

    await this.fecharCookies();
    await this.fecharModalAlteracoesNaoSalvas();
    await this.page.waitForLoadState('domcontentloaded');

    const menuGCN = this.page.getByText('GCN', { exact: true }).first();
    await menuGCN.waitFor({ state: 'visible', timeout: 20000 });
    await menuGCN.hover();

    const menuAnalise = this.page.getByText('Análise de Impacto de negócio', { exact: true }).first();
    await menuAnalise.waitFor({ state: 'visible', timeout: 20000 });
    await menuAnalise.hover();
    await menuAnalise.click({ timeout: 10000 });

    const menuBIA = this.page.getByText('Avaliação BIA', { exact: true }).first();
    await menuBIA.waitFor({ state: 'visible', timeout: 20000 });
    await menuBIA.click({ timeout: 10000 });

    await expect(this.btnNovoItem).toBeVisible({ timeout: 30000 });
  }

  // =========================
  // NOVO ITEM
  // =========================
  async clicarNovoItem() {

    await this.clickSafe(
      this.btnNovoItem,
      'Novo Item'
    );

    await expect(
      this.inputTitulo
    ).toBeVisible({
      timeout: 30000
    });
  }

  // =========================
  // PREENCHER TITULO
  // =========================
  async preencherTitulo(titulo) {

  this.log(`Título -> ${titulo}`);

  const campoLabel = this.inputTituloPorLabel;
  const campoDataId = this.inputTitulo;

  const campo = await campoLabel
    .isVisible()
    .catch(() => false)
    ? campoLabel
    : campoDataId;

  await expect(campo).toBeVisible({
    timeout: 30000
  });

  await campo.click();

  await campo.press('Control+a');

  await campo.fill(titulo);

  await expect(campo).toHaveValue(
    titulo,
    {
      timeout: 15000
    }
  );

  console.log(
    'Título após edição:',
    await campo.inputValue()
  );

  await campo.press('Tab');
}

  // =========================
  // PREENCHER DESCRIÇÃO
  // =========================
  async preencherDescricao(texto) {

    const body =
      this.tinyFrame.locator(
        'body#tinymce'
      );

    await expect(body).toBeVisible({
      timeout: 30000
    });

    await body.click();

    await body.fill(texto);
  }

  // =========================
  // SALVAR
  // =========================
  async salvar() {

    await this.clickSafe(
      this.btnSalvar,
      'Salvar'
    );

    await this.fecharCookies();
  }

  // =========================
  // VOLTAR
  // =========================
  async voltarListagem() {

    await this.clickSafe(
      this.btnVoltar,
      'Voltar'
    );

    await expect(
      this.btnNovoItem
    ).toBeVisible({
      timeout: 30000
    });
  }

  // =========================
  // CRIAR MÉTODO
  // =========================
  async criarMetodo(titulo, descricao) {

    this.log(`Criar método -> ${titulo}`);

    await this.clicarNovoItem();
    await this.preencherTitulo(titulo);
    await this.preencherDescricao(descricao);
    await this.salvar();
  }

  async validarNovoItemMetodoAvaliacaoHabilitado() {
    await expect(
      this.btnNovoItemMetodoAvaliacao
    ).toBeEnabled({ timeout: 30000 });
  }

  async clicarNovoItemMetodoAvaliacao() {
    await this.clickSafe(
      this.btnNovoItemMetodoAvaliacao,
      'Novo item método de avaliação'
    );
  }

  async blurTituloSidebar() {
    await this.inputTituloMetodoSidebar.click();
    await this.areaInformacoesSidebar.click();
  }

  async selecionarMetodoAvaliacaoPorTitulo(titulo) {
    const linha = this.getLinhaMetodo(titulo);

    await expect(linha).toBeVisible({ timeout: 30000 });
    await this.clickSafe(
      linha,
      `Selecionar método de avaliação ${titulo}`
    );
  }

  async validarTituloObrigatorioSidebar() {
    await expect(
      this.inputTituloMetodoSidebar
    ).toBeVisible({ timeout: 15000 });

    await expect(
      this.inputTituloMetodoSidebar
    ).toHaveValue('');

    await expect(
      this.inputTituloMetodoSidebar
    ).toHaveAttribute('aria-required', 'true');

    await expect(
      this.mensagemTituloObrigatorioSidebar
    ).toBeVisible({ timeout: 15000 });

    await expect(
      this.btnAplicarAlteracoes
    ).toBeDisabled();
  }

  // =========================
  // PESQUISAR
  // =========================
 async pesquisarMetodo(titulo) {

  await this.fecharCookies();

  this.log(`Pesquisar -> ${titulo}`);

  await expect(this.inputPesquisa)
    .toBeVisible({
      timeout: 30000
    });

  await this.inputPesquisa.clear();

  await this.inputPesquisa.fill(titulo);

  await this.inputPesquisa.press('Enter');

   const linha = this.getLinhaMetodo(titulo);

  await expect(linha)
    .toBeVisible({
      timeout: 30000
    });
}

async pesquisarMetodoSemResultado(titulo) {

    await this.fecharCookies();

    this.log(`Pesquisar sem resultado -> ${titulo}`);

    await expect(this.inputPesquisa)
      .toBeVisible({
        timeout: 30000
      });

    await this.inputPesquisa.clear();

    await this.inputPesquisa.fill(titulo);

    await this.inputPesquisa.press('Enter');

    await this.validarSemResultados();
  }

  // =========================
  // EDITAR
  // =========================
  async editarMetodo(
  tituloOriginal,
  tituloEditado
) {

  this.log(
    `Editar método -> ${tituloOriginal}`
  );

  const linha =
    this.getLinhaMetodo(
      tituloOriginal
    );

  await expect(linha).toBeVisible({
    timeout: 30000
  });

  const btnEditar =
    linha.locator(
      elements.btnEditar
    );

  await expect(btnEditar).toBeVisible({
    timeout: 30000
  });

  await btnEditar.click();

  await expect(
    this.inputTitulo
  ).toBeVisible({
    timeout: 30000
  });

  await expect(
    this.inputTitulo
  ).toBeEditable();

  // limpa o valor atual
  await this.inputTitulo.click();

  await this.inputTitulo.press(
    'Control+A'
  );

  await this.inputTitulo.press(
    'Backspace'
  );

  // novo valor
  await this.inputTitulo.fill(
    tituloEditado
  );

  await expect(
    this.inputTitulo
  ).toHaveValue(
    tituloEditado,
    {
      timeout: 15000
    }
  );

  const body =
    this.tinyFrame.locator(
      'body#tinymce'
    );

  await expect(body).toBeVisible({
    timeout: 30000
  });

  const descricaoAtual =
    await body.innerText();

  await this.preencherDescricao(
    `${descricaoAtual} - editado`
  );

  await expect(
    this.btnSalvar
  ).toBeEnabled({
    timeout: 30000
  });

  await this.salvar();

  await this.voltarListagem();
}

  // =========================
  // VALIDAR CADASTRO
  // =========================
  async validarCadastroSucesso() {

    await expect(this.btnNovoItemCadastro)
      .toBeEnabled({ timeout: 30000 });
  }

  // =========================
  // VALIDAR DUPLICIDADE
  // =========================
   async validarDuplicidade() {

  const msgDuplicidade = this.page.locator(
    'text=/já existe|duplicad[oa]|título já utilizado|cadastrad[oa].*título/i'
  ).first();

  await expect(msgDuplicidade).toBeVisible({ timeout: 30000 });
}

// =========================
// VALIDAR SEM RESULTADOS
// =========================
async validarSemResultados() {

  await expect(
    this.mensagemSemResultados
  ).toContainText(
    'A pesquisa realizada não retornou resultados.'
  );
}


// =========================
 // =========================
// VALIDAR OBRIGATÓRIO
// =========================
async validarCampoObrigatorio() {

  await expect(
    this.btnSalvar
  ).toBeDisabled();

  await expect(
    this.inputTitulo
  ).toHaveClass(
    /ng-invalid/,
    {
      timeout: 15000
    }
  );

}

// =========================
// EXCLUIR
// =========================
async excluirMetodo(titulo) {

  const linha = this.getLinhaMetodo(titulo);

  await expect(linha).toBeVisible({
    timeout: 30000
  });

  const btnExcluir = linha.locator(
    elements.btnExcluir
  );

  await this.clickSafe(btnExcluir, 'Excluir');

  const confirmSelectors = [
    '[data-id="___NotificacaoContinuar"]',
    'button:has-text("Continuar")',
    'button:has-text("Sim")',
    'button:has-text("OK")',
    'button:has-text("Ok")'
  ].join(', ');

  const btnConfirmar = this.page.locator(confirmSelectors).first();

  if (await btnConfirmar.isVisible({ timeout: 5000 }).catch(() => false)) {
    await btnConfirmar.click();
    return;
  }

  for (const frame of this.page.frames()) {
    const frameConfirm = frame.locator(confirmSelectors).first();
    if (await frameConfirm.isVisible({ timeout: 1000 }).catch(() => false)) {
      await frameConfirm.click();
      return;
    }
  }

  throw new Error('Botão de confirmação de exclusão não foi encontrado');
}


// =========================
// Sidebar
// =========================

async acionarValidacaoTituloObrigatorioSidebar() {

  await this.inputTituloMetodoSidebar.click();

  await this.inputTituloMetodoSidebar.fill(
    'Teste temporário'
  );

  await this.inputTituloMetodoSidebar.clear();

  // TAB para o próximo campo
  await this.page.keyboard.press('Tab');

  await this.page.waitForTimeout(1000);
}

async validarTituloObrigatorioSidebar() {

  const mensagem = this.frame.locator(
    'mat-error:has-text("O título é obrigatório.")'
  ).first();

  await expect(
    mensagem
  ).toBeVisible({
    timeout: 15000
  });

  await expect(
    mensagem
  ).toContainText(
    'O título é obrigatório.'
  );

   await expect(
    this.btnAplicarAlteracoes
  ).toBeDisabled({
    timeout: 15000
  });
}


} // fecha a classe


module.exports = BibliotecaMatrizPage;