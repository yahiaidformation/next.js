import Link from 'next/link'
import React from 'react'

const Header: React.FC = () => (
  <header className="site-header">
    <div className="container header-inner">
      <div className="brand">Entreprise</div>
      <nav className="nav">
        <Link href="/">Accueil</Link>
        <Link href="/presentation">Présentation</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </div>
  </header>
)

export default Header
