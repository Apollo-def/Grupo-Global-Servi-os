// Importa a biblioteca de ícones Lucide
import lucide from "lucide"

// Inicializa os ícones Lucide quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", () => {
  // Cria os ícones Lucide na página
  lucide.createIcons()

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
})
