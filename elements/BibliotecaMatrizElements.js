module.exports = {

  // =========================
  // MENUS
  // =========================
  // Menu GCN: barra superior (td/div) com fallback para classe RichFaces
  menuGCN: [
    'td:has-text("GCN")',
    'div.rich-label-text-decor[id^="formMenu:BCP_Menu"][id$="_span"]:has-text("GCN")',
    '.rich-ddmenu-label.rich-ddmenu-label-unselect:has-text("GCN")'
  ].join(', '),

  // Submenu em cascata dentro do menu GCN
  menuAnaliseImpacto: [
    '.rich-menu-item-label:visible:has-text("Análise de Impacto de negócio")',
    '.rich-menu-item-label:visible:has-text("Análise De Impacto De Negócio")'
  ].join(', '),

  avaliacaoBIA: '.rich-menu-item-label:visible:has-text("Avaliação BIA")',

  // =========================
  // FRAMES
  // =========================
  frameContent: '#frameContent',

  frameBIA: '#frameBiaMetodosAvaliacaoLista',

  // =========================
  // BOTÕES
  // =========================
  btnNovoItem: '[data-id="matriz-bia-novo"]',

  btnNovoItemMetodoAvaliacao: '[data-id="Bcp_MatrizAvaliacaoBia_Cadastro_MatrizAvaliacaoBiaMetodoNovo"]',

  btnSalvar: 'button:has-text("Salvar")',

  btnVoltar: '[data-id="Bcp_MatrizAvaliacaoBia_Cadastro_MatrizAvaliacaoBiaVoltar"]',

  btnEditar: '[data-id="matriz-bia-editar"], button:has(mat-icon[fonticon="fa-edit"])',

  btnExcluir: '[data-id="matriz-bia-excluir"], button:has(mat-icon[fonticon="fa-trash-alt"])',

  btnConfirmarExclusaoModal:
  'button[data-id="___NotificacaoContinuar"]',
  
  btnNovoItemLista:
  '[data-id="matriz-bia-novo"]',

  btnNovoItemCadastro:
  '[data-id="Bcp_MatrizAvaliacaoBia_Cadastro_MatrizAvaliacaoBiaMetodoNovo"]',


  // =========================
  // CAMPOS
  // =========================
  inputTitulo: '[data-id="Bcp_MatrizAvaliacaoBia_Cadastro_MatrizAvaliacaoBiaTitulo"]',

  inputPesquisa: '[data-id="matriz-bia-search"]',

  inputTituloMetodoSidebar: '[data-id="Bcp_MatrizAvaliacaoBia_MetodoAside_MatrizAvaliacaoBiaMetodoTitulo"]',
  btnAplicarAlteracoes: '[data-id="Bcp_MatrizAvaliacaoBia_MetodoAside_MatrizAvaliacaoBiaMetodoAsideAplicarAlteracoes"]',
  mensagemTituloObrigatorioSidebar: 'text=O título é obrigatório.',

  // =========================
  // TINYMCE
  // =========================
  tinyFrame: 'iframe#Matriz_Avaliacao_Bia_Descricao_ifr',

  // =========================
  // MENSAGENS
  // =========================
  mensagemSucesso: '.ui-growl-message, .mat-mdc-snack-bar-label, .toast-message, .ui-toast-detail',

  mensagemDuplicidade: 'text=Já existe uma matriz de avaliação cadastrada com este título.',

 mensagemSemResultados:
  'text=A pesquisa realizada não retornou resultados.',

 mensagemTituloObrigatorioSidebar:
  'mat-error'

};