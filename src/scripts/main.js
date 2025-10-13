// Inicializa os ícones Lucide quando o DOM estiver carregado (usa CDN global)
document.addEventListener("DOMContentLoaded", () => {
  // Cria os ícones Lucide na página (disponível via CDN)
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Implementa rolagem suave para links de navegação
  const navLinks = document.querySelectorAll('a[href^="#"]') // Seleciona todos os links que começam com "#"
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault() // Previne o comportamento padrão do link
      const targetId = this.getAttribute("href") // Obtém o ID da seção alvo
      const targetSection = document.querySelector(targetId) // Seleciona a seção alvo
      if (targetSection) {
        // Rola suavemente até a seção alvo
        targetSection.scrollIntoView({
          behavior: "smooth", // Comportamento suave
          block: "start", // Alinha ao topo da seção
        })
      }
    })
  })

  // Manipuladores de clique para botões
  const buttons = document.querySelectorAll(".btn") // Seleciona todos os botões com classe .btn
  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      // Adiciona animação de clique (reduz o tamanho temporariamente)
      this.style.transform = "scale(0.95)" // Reduz para 95% do tamanho original
      setTimeout(() => {
        this.style.transform = "scale(1)" // Retorna ao tamanho original após 150ms
      }, 150)
    })
  })

  // Funcionalidade para a galeria: modal simples para visualizar imagens ampliadas
  const galleryItems = document.querySelectorAll('.gallery-item') // Seleciona todos os itens da galeria
  galleryItems.forEach((item) => {
    item.addEventListener('click', function () {
      const imgSrc = this.querySelector('.gallery-image').src // Obtém o src da imagem
      const altText = this.querySelector('.gallery-image').alt // Obtém o texto alternativo

      // Cria um modal simples para exibir a imagem ampliada
      const modal = document.createElement('div')
      modal.style.position = 'fixed'
      modal.style.top = '0'
      modal.style.left = '0'
      modal.style.width = '100%'
      modal.style.height = '100%'
      modal.style.backgroundColor = 'rgba(0, 0, 0, 0.8)'
      modal.style.display = 'flex'
      modal.style.alignItems = 'center'
      modal.style.justifyContent = 'center'
      modal.style.zIndex = '1000'
      modal.style.cursor = 'pointer'

      const img = document.createElement('img')
      img.src = imgSrc
      img.alt = altText
      img.style.maxWidth = '90%'
      img.style.maxHeight = '90%'
      img.style.borderRadius = '8px'

      modal.appendChild(img)
      document.body.appendChild(modal)

      // Fecha o modal ao clicar fora da imagem
      modal.addEventListener('click', function () {
        document.body.removeChild(modal)
      })
    })
  })
})
