// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger")
const navLinks = document.querySelector(".nav-links")

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active")
    hamburger.classList.toggle("active")
  })

  // Close menu when clicking on a link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active")
      hamburger.classList.remove("active")
    })
  })
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#") {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    }
  })
})

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  const scrollY = window.scrollY
  if (scrollY > 100) {
    navbar.style.background = "rgba(10, 14, 39, 0.98)"
    navbar.style.boxShadow = "0 4px 15px rgba(0, 212, 255, 0.15)"
  } else {
    navbar.style.background = "rgba(10, 14, 39, 0.95)"
    navbar.style.boxShadow = "none"
  }

  const sections = document.querySelectorAll("section[id]")
  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight
    const sectionTop = section.offsetTop - 100
    const sectionId = section.getAttribute("id")
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`)

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.remove("active")
      })
      if (navLink) {
        navLink.classList.add("active")
      }
    }
  })

  const cube = document.querySelector(".cube")
  if (cube && scrollY < window.innerHeight) {
    cube.style.transform = `translateY(${scrollY * 0.3}px) rotateX(${scrollY * 0.1}deg) rotateY(${scrollY * 0.1}deg)`
  }
})

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe cards for animation
document.querySelectorAll(".project-card, .skill-category, .stat-card, .timeline-item, .social-link").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

const projectCards = document.querySelectorAll(".project-card")
projectCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0)"
  })
})

const updateScrollProgress = () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const scrolled = (scrollTop / docHeight) * 100

  const progressBar = document.querySelector(".scroll-progress")
  if (progressBar) {
    progressBar.style.width = scrolled + "%"
  }
}

window.addEventListener("scroll", updateScrollProgress)

const floatingElements = document.querySelectorAll(".stat-card, .skill-category, .social-link")
floatingElements.forEach((element, index) => {
  element.style.animationDelay = `${index * 0.1}s`
})

document.querySelectorAll('a[target="_blank"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    // Ensure links open properly
    console.log("[v0] Opening external link:", link.href)
  })
})

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const navLinks = document.querySelector(".nav-links")
    if (navLinks.classList.contains("active")) {
      navLinks.classList.remove("active")
      hamburger.classList.remove("active")
    }
  }
})

// Page load animation
window.addEventListener("load", () => {
  document.body.style.opacity = "1"

  // Trigger animations on page load
  const heroTitle = document.querySelector(".hero-title")
  if (heroTitle) {
    heroTitle.style.animation = "slideInLeft 0.8s ease"
  }
})
