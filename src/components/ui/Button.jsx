import { Link } from 'react-router-dom'

// ─── Button ──────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', to, href, onClick, className = '', icon, ...props }) {
  const base = variant === 'primary' ? 'btn-primary' : 'btn-ghost'
  const cls = `${base} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
        {icon && <span aria-hidden="true">{icon}</span>}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...props}>
        {children}
        {icon && <span aria-hidden="true">{icon}</span>}
      </a>
    )
  }
  return (
    <button onClick={onClick} className={cls} {...props}>
      {children}
      {icon && <span aria-hidden="true">{icon}</span>}
    </button>
  )
}
