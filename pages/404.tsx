import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHeader from '@/components/PageHeader'
import SEO from '@/components/SEO'

const NotFound = () => {
  return (
    <>
      <SEO
        title="Page not found | AppMe Soft"
        description="This page does not exist on appme.in."
        path="/404"
        noindex
      />

      <Navbar />

      <main id="main">
        <PageHeader
          eyebrow="Error 404"
          crumb="Page not found"
          title="This page isn't here"
          copy="The link may be old or mistyped. Our services and platforms are one click away, or tell us what you were looking for."
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="btn-primary">
              Go to the home page
            </Link>
            <Link href="/services" className="btn-ghost">
              See our services
            </Link>
            <Link href="/contact" className="btn-ghost">
              Contact us
            </Link>
          </div>
        </PageHeader>
      </main>

      <Footer />
    </>
  )
}

export default NotFound
