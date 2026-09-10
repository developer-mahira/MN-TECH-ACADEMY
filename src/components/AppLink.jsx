import { navigate } from '../utils/navigation'

export default function AppLink({ href, onClick, children, ...props }) {
  function handleClick(event) {
    onClick?.(event)
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !href.startsWith('/')) return
    event.preventDefault()

    // Scroll ko instant karo
    const html = document.documentElement
    const prev = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'

    navigate(href)

    // Route render hone ke baad scroll set karo
    requestAnimationFrame(() => {
      const hash = href.split('#')[1]
      if (hash) {
        const el = document.getElementById(hash)
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' })
        else window.scrollTo(0, 0)
      } else {
        window.scrollTo(0, 0)
      }
      html.style.scrollBehavior = prev
    })
  }

  return <a href={href} onClick={handleClick} {...props}>{children}</a>
}