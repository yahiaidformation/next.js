import React from 'react'

const Footer: React.FC = () => (
  <footer className="site-footer">
    <div className="container footer-inner">© {new Date().getFullYear()} Entreprise. Tous droits réservés.</div>
  </footer>
)

export default Footer
