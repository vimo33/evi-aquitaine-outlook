const sections = document.querySelectorAll('.chain article')
if (sections.length) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      for (const a of document.querySelectorAll('.stops a')) {
        a.setAttribute('aria-current',String(a.hash==='#'+entry.target.id))
      }
    }
  },{rootMargin:'-42% 0px -42% 0px'})
  sections.forEach(article=>observer.observe(article))
}
