# 📁 Estrutura do Frontend - FinnFood

## 🎯 Organização das Telas

### 📂 src/telas/

#### 🔐 autenticacao/
- **Login.jsx** - Tela de login para usuários e escolas
- **EsqueceuSenha.jsx** - Recuperação de senha
- **CadastroAluno.jsx** - Cadastro de novos alunos
- **CadastroEscola.jsx** - Cadastro de novas escolas

#### 👨‍🎓 aluno/
- **Menu.jsx** - Cardápio e menu de produtos
- **Carrinho.jsx** - Carrinho de compras
- **PagamentoCartao.jsx** - Pagamento com cartão
- **EditarPerfil.jsx** - Edição do perfil do aluno

#### 🏫 escola/
- **CadastrarProduto.jsx** - Cadastro de novos produtos
- **EditarPerfil.jsx** - Edição do perfil da escola
- **Funcionarios.jsx** - Gerenciamento de funcionários
- **Historico.jsx** - Histórico de pedidos
- **HistoricoDetalhado.jsx** - Detalhes do histórico

#### 🏠 inicio/
- **PaginaInicial.jsx** - Landing page principal
- **Pedidos.jsx** - Visualização de pedidos
- **TelaInicial.jsx** - Tela inicial do sistema
- **Dashboard.jsx** - Dashboard principal

## 🛠️ Services Reorganizados

### 📂 src/services/
- **AuthService.js** - Autenticação e autorização
- **UsuarioService.js** - Gerenciamento de usuários
- **EscolaService.js** - Gerenciamento de escolas
- **ProdutoService.js** - Gerenciamento de produtos
- **CategoriaService.js** - Gerenciamento de categorias
- **CarrinhoService.js** - Operações do carrinho
- **PedidoService.js** - Gerenciamento de pedidos
- **PromocaoService.js** - Gerenciamento de promoções
- **MensagemService.js** - Sistema de mensagens
- **PagamentoService.js** - Processamento de pagamentos
- **RelatorioService.js** - Geração de relatórios
- **CepService.js** - Consulta de CEP
- **index.js** - Exportação centralizada

## 📦 Como Importar

### Telas:
```javascript
// Importação específica
import { Login, CadastroAluno } from '../telas/autenticacao';
import { Menu, Carrinho } from '../telas/aluno';

// Ou importação direta
import Login from '../telas/autenticacao/Login';
```

### Services:
```javascript
// Importação centralizada
import { AuthService, UsuarioService } from '../services';

// Ou importação direta
import AuthService from '../services/AuthService';
```

## 🎨 Padrões de Nomenclatura

- **Arquivos**: PascalCase (ex: `EditarPerfil.jsx`)
- **Pastas**: camelCase (ex: `autenticacao/`)
- **Componentes**: PascalCase
- **Services**: PascalCase + "Service"

## 🔄 Migração

Para atualizar as importações existentes:

1. Substitua caminhos antigos pelos novos
2. Use os arquivos de índice para importações mais limpas
3. Mantenha a consistência nos nomes em português