// API client para comunicação com o backend
// Permite atualização dinâmica de conteúdo do site

class SiteAPI {
  constructor(baseURL = 'http://localhost:3001') {
    this.baseURL = baseURL;
  }

  // Método genérico para fazer requisições
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Obter todos os dados do site
  async getSiteData() {
    return this.request('/api/site-data');
  }

  // Atualizar locais de atuação
  async updateLocations(locations) {
    return this.request('/api/locations', {
      method: 'PUT',
      body: JSON.stringify({ locations })
    });
  }

  // Atualizar informações de contato
  async updateContact(contact) {
    return this.request('/api/contact', {
      method: 'PUT',
      body: JSON.stringify({ contact })
    });
  }

  // Atualizar serviços
  async updateServices(services) {
    return this.request('/api/services', {
      method: 'PUT',
      body: JSON.stringify({ services })
    });
  }

  // Atualizar estatísticas
  async updateStats(stats) {
    return this.request('/api/stats', {
      method: 'PUT',
      body: JSON.stringify({ stats })
    });
  }

  // Atualizar galeria
  async updateGallery(gallery) {
    return this.request('/api/gallery', {
      method: 'PUT',
      body: JSON.stringify({ gallery })
    });
  }

  // Upload de imagem
  async uploadImage(imageData, filename) {
    return this.request('/api/upload-image', {
      method: 'POST',
      body: JSON.stringify({ imageData, filename })
    });
  }
}

// Instância global da API
const siteAPI = new SiteAPI();

// Função para carregar dados dinâmicos do site
async function loadDynamicContent() {
  try {
    const data = await siteAPI.getSiteData();

    // Atualizar locais de atuação
    updateLocations(data.locations);

    // Atualizar contato
    updateContact(data.contact);

    // Atualizar serviços
    updateServices(data.services);

    // Atualizar estatísticas
    updateStats(data.stats);

    // Atualizar galeria
    updateGallery(data.gallery);

    console.log('Conteúdo dinâmico carregado com sucesso');
  } catch (error) {
    console.error('Erro ao carregar conteúdo dinâmico:', error);
    // Fallback para dados estáticos se a API falhar
  }
}

// Funções auxiliares para atualizar o DOM
function updateLocations(locations) {
  const locationsGrid = document.querySelector('.locations-grid');
  if (locationsGrid && locations) {
    locationsGrid.innerHTML = locations.map(location => `
      <div class="location-card">
        <div class="location-header">
          <i data-lucide="map-pin" class="location-icon"></i>
          ${location.badge ? `<span class="badge">${location.badge}</span>` : ''}
        </div>
        <h3 class="location-title">${location.name}</h3>
        <p class="location-phone">${location.phone}</p>
      </div>
    `).join('');
    // Re-inicializar ícones Lucide
    if (window.lucide) {
      lucide.createIcons();
    }
  }
}

function updateContact(contact) {
  if (contact) {
    // Atualizar email
    const emailElement = document.querySelector('.contact-item:nth-child(1) span');
    if (emailElement) emailElement.textContent = contact.email;

    // Atualizar telefone
    const phoneElement = document.querySelector('.contact-item:nth-child(2) span');
    if (phoneElement) phoneElement.textContent = contact.phone;

    // Atualizar endereço
    const addressElement = document.querySelector('.contact-address');
    if (addressElement) addressElement.innerHTML = contact.address.replace(/\n/g, '<br>');

    // Atualizar CNPJ e Razão Social
    const cnpjElement = document.querySelector('.contact-info p:nth-child(1) strong');
    if (cnpjElement) cnpjElement.nextSibling.textContent = contact.cnpj;

    const razaoElement = document.querySelector('.contact-info p:nth-child(2) strong');
    if (razaoElement) razaoElement.nextSibling.textContent = contact.razaoSocial;
  }
}

function updateServices(services) {
  const servicesGrid = document.querySelector('.services-grid');
  if (servicesGrid && services) {
    servicesGrid.innerHTML = services.map(service => `
      <div class="service-card">
        <i data-lucide="${service.icon}" class="service-icon"></i>
        <h3 class="service-title">${service.title}</h3>
        <p class="service-description">${service.description}</p>
      </div>
    `).join('');
    // Re-inicializar ícones Lucide
    if (window.lucide) {
      lucide.createIcons();
    }
  }
}

function updateStats(stats) {
  if (stats) {
    // Atualizar anos de experiência
    const yearsElement = document.querySelector('.stat-number');
    if (yearsElement) yearsElement.textContent = stats.years;

    // Atualizar estados atendidos
    const statesElement = document.querySelector('.stat-number:nth-of-type(2)');
    if (statesElement) statesElement.textContent = stats.states;

    // Atualizar gráfico se Chart.js estiver disponível
    if (window.Chart && stats.hiresData) {
      const canvas = document.getElementById('graficoTreinamentos');
      const ctx = canvas.getContext('2d');
      
      // Destruir gráfico existente se houver
      if (window.contracoesChart) {
        window.contracoesChart.destroy();
      }
      
      // Criar novo gráfico
      window.contracoesChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['2019', '2020', '2021', '2022', '2023'],
          datasets: [{
            label: 'Contratações Anuais',
            data: stats.hiresData,
            backgroundColor: '#004080'
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false }
          }
        }
      });
    }
  }
}

function updateGallery(gallery) {
  const galleryGrid = document.querySelector('.gallery-grid');
  if (galleryGrid && gallery) {
    galleryGrid.innerHTML = gallery.map(item => `
      <div class="gallery-item">
        <img src="${item.src}" alt="${item.alt}" class="gallery-image">
      </div>
    `).join('');
  }
}

// Exportar para uso global
window.siteAPI = siteAPI;
window.loadDynamicContent = loadDynamicContent;
