// Servidor backend simples para o site Grupo Global Serviços
// Permite atualização dinâmica de conteúdo como locais, contatos, serviços, etc.

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const morgan = require('morgan');
const { z } = require('zod');
const sqlite3 = require('sqlite3').verbose();
const session = require('express-session');
const bcrypt = require('bcrypt');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Configuração de sessão
app.use(session({
  secret: 'grupoglobal-secret-key-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 horas
}));

// Servir arquivos estáticos do frontend
app.use(express.static(path.join(__dirname, 'src')));

// Inicializar banco de dados SQLite
const db = new sqlite3.Database('./admin.db', (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err.message);
  } else {
    console.log('Conectado ao banco de dados SQLite.');
    initializeDatabase();
  }
});

// Função para inicializar o banco de dados
function initializeDatabase() {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, (err) => {
    if (err) {
      console.error('Erro ao criar tabela users:', err.message);
    } else {
      // Criar usuário padrão se não existir
      createDefaultUser();
    }
  });
}

// Função para criar usuário padrão
async function createDefaultUser() {
  const username = 'apolo';
  const password = 'Hillary-07/09';

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    db.run('INSERT OR IGNORE INTO users (username, password) VALUES (?, ?)', [username, hashedPassword], function(err) {
      if (err) {
        console.error('Erro ao criar usuário padrão:', err.message);
      } else if (this.changes > 0) {
        console.log('Usuário padrão criado com sucesso.');
      } else {
        console.log('Usuário padrão já existe.');
      }
    });
  } catch (error) {
    console.error('Erro ao hash da senha:', error);
  }
}

// Dados mockados - em produção, isso viria de um banco de dados
let siteData = {
  locations: [
    { name: 'São Paulo', phone: '(11) 2898-4712', badge: 'Matriz' },
    { name: 'Brasília', phone: '(61) 3347-8887' },
    { name: 'Goiás', phone: '(62) 99603-5349' },
    { name: 'Alagoas', phone: '(82) 98155-8546' },
    { name: 'Maranhão', phone: '(98) 3304-0501' },
    { name: 'Piauí', phone: '(86) 99447-7376' },
    { name: 'Minas Gerais', phone: '(11) 2898-4712' },
    { name: 'Rio de Janeiro', phone: 'Contato via matriz' },
    { name: 'Bahia', phone: 'Contato via matriz' }
  ],
  contact: {
    email: 'atendimento@grupoglobal.org',
    phone: '(11) 2898-4712',
    address: 'Av. Sagitário, nº 138, Conj. 808A, Torre 1, Sítio Tamboré, Alphaville, Barueri – SP, CEP 06473-073',
    cnpj: '09.439.320/0001-17',
    razaoSocial: 'Global Serviços & Comércio LTDA'
  },
  services: [
    { icon: 'sparkles', title: 'Limpeza e Higienização', description: 'Serviços especializados para ambientes hospitalares e administrativos com protocolos rigorosos de qualidade' },
    { icon: 'headphones', title: 'Recepção', description: 'Atendimento presencial, telefônico e controle de fluxo de visitantes com excelência' },
    { icon: 'car', title: 'Motoristas', description: 'Profissionais treinados conforme normas legais de segurança e condução defensiva' },
    { icon: 'shield-check', title: 'Portaria', description: 'Controle de acesso em condomínios e empresas com tecnologia e segurança' },
    { icon: 'hammer', title: 'Obras e Manutenção', description: 'Reformas, pintura e manutenção preventiva e corretiva com qualidade garantida' },
    { icon: 'coffee', title: 'Copeiragem', description: 'Preparação de bebidas, lanches e organização da cozinha com higiene total' },
    { icon: 'file-text', title: 'Apoio Administrativo', description: 'Digitação, atendimento e suporte interno personalizado para sua empresa' },
    { icon: 'monitor', title: 'Serviços de TI', description: 'Gerenciamento de redes, engenharia de software e hardware especializado' },
    { icon: 'scan', title: 'Digitalização', description: 'Conversão de documentos físicos para formato digital com segurança' }
  ],
  stats: {
    years: '20+',
    states: 9,
    hiresData: [50, 75, 100, 150, 200] // Contratações anuais 2019-2023
  },
  gallery: [
    { src: 'img/img.jpg', alt: 'Equipe em treinamento' },
    { src: 'img/img1.jpg', alt: 'Profissionais em ação' },
    { src: 'img/treinamento.jpg', alt: 'Treinamento da equipe' }
  ]
};

// Schemas de validação com Zod
const contactSchema = z.object({
  email: z.string().email(),
  phone: z.string().min(3),
  address: z.string().min(3),
  cnpj: z.string().min(3),
  razaoSocial: z.string().min(1),
});

const serviceSchema = z.object({
  icon: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
});

const servicesSchema = z.array(serviceSchema).min(1);

const locationSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(3),
  badge: z.string().optional().nullable(),
});

const locationsSchema = z.array(locationSchema).min(1);

const statsSchema = z.object({
  years: z.string().min(1),
  states: z.number().int().nonnegative(),
});

const galleryItemSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
});

const gallerySchema = z.array(galleryItemSchema).min(0);

function validateOr400(schema, payload, res) {
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Payload inválido', issues: parsed.error.issues });
  }
  return parsed.data;
}

// Rota para obter todos os dados do site
app.get('/api/site-data', (req, res) => {
  res.json(siteData);
});

// Rota para atualizar locais de atuação
app.put('/api/locations', (req, res) => {
  const { locations } = req.body;
  const valid = validateOr400(locationsSchema, locations, res);
  if (!valid) return;
  siteData.locations = valid;
  res.json({ message: 'Locais atualizados com sucesso', locations: siteData.locations });
});

// Rota para atualizar informações de contato
app.put('/api/contact', (req, res) => {
  const { contact } = req.body;
  const valid = validateOr400(contactSchema, contact, res);
  if (!valid) return;
  siteData.contact = { ...siteData.contact, ...valid };
  res.json({ message: 'Contato atualizado com sucesso', contact: siteData.contact });
});

// Rota para atualizar serviços
app.put('/api/services', (req, res) => {
  const { services } = req.body;
  const valid = validateOr400(servicesSchema, services, res);
  if (!valid) return;
  siteData.services = valid;
  res.json({ message: 'Serviços atualizados com sucesso', services: siteData.services });
});

// Rota para atualizar estatísticas
app.put('/api/stats', (req, res) => {
  const { stats } = req.body;
  const valid = validateOr400(statsSchema, stats, res);
  if (!valid) return;
  siteData.stats = { ...siteData.stats, ...valid };
  res.json({ message: 'Estatísticas atualizadas com sucesso', stats: siteData.stats });
});

// Rota para atualizar galeria
app.put('/api/gallery', (req, res) => {
  const { gallery } = req.body;
  const valid = validateOr400(gallerySchema, gallery, res);
  if (!valid) return;
  siteData.gallery = valid;
  res.json({ message: 'Galeria atualizada com sucesso', gallery: siteData.gallery });
});

// Rota para upload de imagens (simples - em produção, use multer ou similar)
app.post('/api/upload-image', (req, res) => {
  // Esta é uma implementação básica. Em produção, implemente upload seguro
  const { imageData, filename } = req.body;
  if (imageData && filename) {
    const base64Data = imageData.replace(/^data:image\/png;base64,/, '');
    const imagePath = path.join(__dirname, 'src', 'img', filename);
    fs.writeFile(imagePath, base64Data, 'base64', (err) => {
      if (err) {
        res.status(500).json({ error: 'Erro ao salvar imagem' });
      } else {
        res.json({ message: 'Imagem salva com sucesso', path: `img/${filename}` });
      }
    });
  } else {
    res.status(400).json({ error: 'Dados de imagem inválidos' });
  }
});

// Rota principal - servir o index.html
app.get('/', (req, res) => {
  res.type('html');
  res.sendFile(path.join(__dirname, 'src', 'index.html'));
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: Date.now() });
});

// Middleware para verificar autenticação
function requireAuth(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  } else {
    res.redirect('/login');
  }
}

// Rota para login
app.get('/login', (req, res) => {
  if (req.session && req.session.userId) {
    return res.redirect('/admin');
  }
  res.type('html');
  res.send(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Login - Grupo Global Serviços</title>
        <style>
            body {
                font-family: 'Segoe UI', Arial, sans-serif;
                background: linear-gradient(135deg, #004080, #0066cc);
                margin: 0;
                padding: 0;
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .login-container {
                background: white;
                padding: 40px;
                border-radius: 10px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                width: 100%;
                max-width: 400px;
            }
            .login-header {
                text-align: center;
                margin-bottom: 30px;
            }
            .login-header h1 {
                color: #004080;
                margin: 0;
                font-size: 24px;
            }
            .login-header p {
                color: #666;
                margin: 10px 0 0 0;
            }
            .form-group {
                margin-bottom: 20px;
            }
            label {
                display: block;
                margin-bottom: 5px;
                color: #333;
                font-weight: 500;
            }
            input[type="text"], input[type="password"] {
                width: 100%;
                padding: 12px;
                border: 2px solid #ddd;
                border-radius: 5px;
                font-size: 16px;
                box-sizing: border-box;
                transition: border-color 0.3s;
            }
            input[type="text"]:focus, input[type="password"]:focus {
                outline: none;
                border-color: #004080;
            }
            .btn {
                width: 100%;
                padding: 12px;
                background: #004080;
                color: white;
                border: none;
                border-radius: 5px;
                font-size: 16px;
                cursor: pointer;
                transition: background 0.3s;
            }
            .btn:hover {
                background: #0066cc;
            }
            .error-message {
                background: #f8d7da;
                color: #721c24;
                padding: 10px;
                border-radius: 5px;
                margin-bottom: 20px;
                display: none;
            }
        </style>
    </head>
    <body>
        <div class="login-container">
            <div class="login-header">
                <h1><i class="fas fa-lock"></i> Acesso Restrito</h1>
                <p>Grupo Global Serviços - Painel Administrativo</p>
            </div>
            <div id="errorMessage" class="error-message"></div>
            <form id="loginForm">
                <div class="form-group">
                    <label for="username">Usuário:</label>
                    <input type="text" id="username" name="username" required>
                </div>
                <div class="form-group">
                    <label for="password">Senha:</label>
                    <input type="password" id="password" name="password" required>
                </div>
                <button type="submit" class="btn">Entrar</button>
            </form>
        </div>
        <script>
            document.getElementById('loginForm').addEventListener('submit', async function(e) {
                e.preventDefault();
                
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;
                const errorMessage = document.getElementById('errorMessage');
                
                try {
                    const response = await fetch('/api/login', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ username, password })
                    });
                    
                    const data = await response.json();
                    
                    if (response.ok) {
                        window.location.href = '/admin';
                    } else {
                        errorMessage.textContent = data.message || 'Erro no login';
                        errorMessage.style.display = 'block';
                    }
                } catch (error) {
                    errorMessage.textContent = 'Erro de conexão';
                    errorMessage.style.display = 'block';
                }
            });
        </script>
    </body>
    </html>
  `);
});

// Rota para processar login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Usuário e senha são obrigatórios' });
  }

  db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
    if (err) {
      console.error('Erro na consulta:', err);
      return res.status(500).json({ message: 'Erro interno do servidor' });
    }

    if (!user) {
      return res.status(401).json({ message: 'Usuário ou senha incorretos' });
    }

    try {
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (isValidPassword) {
        req.session.userId = user.id;
        req.session.username = user.username;
        res.json({ message: 'Login realizado com sucesso' });
      } else {
        res.status(401).json({ message: 'Usuário ou senha incorretos' });
      }
    } catch (error) {
      console.error('Erro ao verificar senha:', error);
      res.status(500).json({ message: 'Erro interno do servidor' });
    }
  });
});

// Rota para logout
app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Erro ao fazer logout' });
    }
    res.json({ message: 'Logout realizado com sucesso' });
  });
});

// Rota para painel admin (protegida)
app.get('/admin', requireAuth, (req, res) => {
  res.type('html');
  res.sendFile(path.join(__dirname, 'src', 'admin.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📊 API disponível em http://localhost:${PORT}/api/site-data`);
});

// Tratamento de erros não capturados para debug (sem exit para ver o erro)
process.on('uncaughtException', (err) => {
  console.error('Erro não capturado:', err);
  // process.exit(1); // Comentado para debug
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Rejeição não tratada em:', promise, 'razão:', reason);
  // process.exit(1); // Comentado para debug
});
