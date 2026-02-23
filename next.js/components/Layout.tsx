import Head from 'next/head'
import Header from './Header'
import Footer from './Footer'
import React from 'react'

const Layout: React.FC<{children: React.ReactNode}> = ({children}) => (
  <>
    <Head>
      <meta name="viewport" content="width=device-width,initial-scale=1" />
    </Head>
    <Header />
    <main className="container main-content">{children}</main>
    <Footer />
  </>
)

export default Layout
