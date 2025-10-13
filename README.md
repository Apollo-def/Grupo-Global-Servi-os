# Grupo Global Serviços

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat&logo=sqlite&logoColor=white)](https://www.sqlite.org/)

Um site institucional full-stack responsivo e profissional para o Grupo Global Serviços, empresa especializada em terceirização com mais de 20 anos de experiência. O site apresenta informações sobre a empresa, seus valores, serviços oferecidos, galeria de imagens e formas de contato, com layout moderno e interativo. Inclui um painel administrativo para gerenciamento de conteúdo dinâmico via backend Node.js/Express com banco SQLite.

## 🚀 Tecnologias Utilizadas

- **Node.js**: Runtime backend para execução do servidor
- **Express.js**: Framework web para criação de APIs RESTful
- **SQLite**: Banco de dados leve e embarcado para persistência de dados do site
- **HTML5**: Estrutura semântica e acessível com comentários detalhados
- **CSS3**: Estilos responsivos e modernos com variáveis CSS e animações sutis
- **JavaScript**: Funcionalidades interativas, incluindo navegação por abas e gerenciamento de formulários no painel admin
- **Font Awesome**: Ícones vetoriais para elementos visuais

## 📁 Estrutura do Projeto

```
grupo-global-servicos/
├── admin.db                   # Banco de dados SQLite para dados do site e autenticação
├── package.json               # Dependências e scripts do projeto (Node.js/Express)
├── package-lock.json          # Lockfile para dependências npm
├── README.md                  # Documentação do projeto
├── server.js                  # Servidor principal Node.js/Express com rotas API e páginas
└── src/
    ├── admin.html             # Painel administrativo para gerenciamento de conteúdo
    ├── index.html             # Página principal do site institucional
    ├── style.css              # Estilos globais e responsivos
    ├── img/                   # Pasta de imagens do site
    │   ├── img.jpg
    │   ├── img1.jpg
    │   └── treinamento.jpg
    └── scripts/
        ├── api.js             # Funções para integração com API backend
        └── main.js            # Scripts frontend para interatividade
```

## 🛠️ Como Executar o Projeto

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm (gerenciador de pacotes)
- Navegador web moderno (Chrome, Firefox, Safari, Edge)

### Instalação e Execução

1. **Clone o repositório:**
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd grupo-global-servicos
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor:**
   ```bash
   npm start
   ```
   - O servidor será iniciado em `http://localhost:3001`
   - Acesse o site principal em: `http://localhost:3001`
   - O painel administrativo está disponível em: `http://localhost:3001/login`

4. **Credenciais padrão para o painel admin:**
   - **Usuário:** apolo
   - **Senha:** Hillary-07/09

   Após login, você pode gerenciar conteúdo dinâmico como informações de contato, serviços, locais de atuação e galeria de imagens.

### Parando o Servidor

Pressione `Ctrl + C` no terminal para parar o servidor.

## 📋 Funcionalidades

### ✅ Implementadas
- **Site Institucional Dinâmico**: Conteúdo gerenciável via painel admin (contato, serviços, locais, galeria)
- **Painel Administrativo Completo**: Interface com abas para edição de dados, upload de imagens e autenticação segura
- **API RESTful**: Endpoints para CRUD de dados do site (contato, serviços, locais, galeria) com persistência em SQLite
- **Autenticação**: Login protegido para acesso ao painel admin com credenciais padrão
- **Upload de Imagens**: Funcionalidade para adicionar imagens à galeria via painel admin
- **Design Responsivo Profissional**: Layout adaptável para desktop, tablet e mobile com grid moderno
- **Navegação Intuitiva**: Menu fixo com links suaves para todas as seções
- **Estrutura Semântica**: HTML5 semântico com comentários detalhados para acessibilidade
- **Animações Sutis**: Hover effects, transições e escalas para melhor UX
- **Ícones Vetoriais**: Uso de Font Awesome para elementos visuais consistentes
- **Comentários Extensivos**: Código bem documentado em HTML, CSS, JS e backend

### 🔄 Em Desenvolvimento
- Validação avançada de formulários no frontend
- Integração de e-mail para contatos
- Otimização de performance e lazy loading de imagens
- Recursos de usuário (cadastro, perfis)

## 🎨 Seções do Site

- **🏠 Home**: Hero com imagem de fundo real, apresentação institucional e CTAs
- **👥 Sobre Nós**: Missão, visão, estatísticas e gráfico de crescimento
- **🛠️ Serviços**: Grid responsivo com 9 serviços principais oferecidos
- **🖼️ Galeria**: Visualização de imagens reais da empresa e equipe
- **📍 Localização**: Mapa de atuação em 9 estados brasileiros
- **🛡️ Integridade**: Programa de compliance com 6 pilares
- **📞 Contato**: Informações completas e formulário para trabalho/currículo

## 📱 Design Responsivo

O site foi desenvolvido com foco na experiência do usuário em todos os dispositivos:

- **Desktop (>768px)**: Layout completo com navegação horizontal e grid de 3 colunas na galeria
- **Tablet (640px-768px)**: Ajustes para telas médias com navegação otimizada
- **Mobile (<640px)**: Menu responsivo, grid de 1 coluna e botões empilhados

## 🖼️ Galeria de Imagens

A seção de galeria inclui:
- **3 imagens reais**: Equipe em treinamento, profissionais em ação e sessão de capacitação
- **Modal interativo**: Clique nas imagens para visualização ampliada
- **Animações**: Hover effects com zoom e escala para melhor interatividade

## 📊 Gráfico de Crescimento

- **Dados visuais**: Gráfico de barras mostrando contratações anuais de 2019-2023
- **Biblioteca Chart.js**: Gráfico responsivo e interativo
- **Integração**: Posicionado na seção "Sobre Nós" para reforçar credibilidade

## 🤝 Como Contribuir

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 📞 Contato

**Grupo Global Serviços**
- 📍 Av. Sagitário, nº 138, Conj. 808A, Torre 1, Sítio Tamboré, Alphaville, Barueri – SP, CEP 06473-073
- 📧 atendimento@grupoglobal.org | curriculum@grupoglobal.org
- 🧾 CNPJ: 09.439.320/0001-17
- ☎️ (11) 2898-4712 (Matriz São Paulo)

---

⭐ **Site profissional desenvolvido para apresentar excelência em terceirização com layout moderno, imagens reais e interatividade avançada**
