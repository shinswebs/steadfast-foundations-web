import * as React from 'react'
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

interface QuoteConfirmationProps {
  name?: string
  projectType?: string
  address?: string
  timeline?: string
}

const QuoteConfirmationEmail = ({
  name,
  projectType,
  address,
  timeline,
}: QuoteConfirmationProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>We received your quote request — Curran Concrete & Masonry</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Thanks{name ? `, ${name}` : ''} — we got it.</Heading>
        <Text style={text}>
          Your quote request for Curran Concrete &amp; Masonry has been
          received. A member of our crew will reach out within 1–2 business
          days to discuss your project and book a site visit if needed.
        </Text>

        {(projectType || address || timeline) && (
          <Section style={summary}>
            {projectType && (
              <Text style={summaryRow}>
                <strong>Project:</strong> {projectType}
              </Text>
            )}
            {address && (
              <Text style={summaryRow}>
                <strong>Location:</strong> {address}
              </Text>
            )}
            {timeline && (
              <Text style={summaryRow}>
                <strong>Timeline:</strong> {timeline}
              </Text>
            )}
          </Section>
        )}

        <Text style={text}>
          Need to reach us sooner? Give us a call or reply to this email and
          we'll get back to you.
        </Text>

        <Button style={button} href="https://curranconcrete.com">
          Visit our website
        </Button>

        <Hr style={hr} />
        <Text style={footer}>
          Curran Concrete &amp; Masonry Inc. · 247444 5 Sideroad, Mono, ON
          L9W 6K8
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: QuoteConfirmationEmail,
  subject: 'We received your quote request — Curran Concrete & Masonry',
  displayName: 'Quote request confirmation',
  previewData: {
    name: 'Jane',
    projectType: 'Driveway',
    address: '123 Example St, Mono, ON',
    timeline: 'Within 1 month',
  },
} satisfies TemplateEntry

export default QuoteConfirmationEmail

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '24px 28px', maxWidth: '560px' }
const h1 = {
  fontSize: '22px',
  fontWeight: 'bold' as const,
  color: '#0f172a',
  margin: '0 0 20px',
}
const text = {
  fontSize: '15px',
  color: '#334155',
  lineHeight: '1.6',
  margin: '0 0 18px',
}
const summary = {
  backgroundColor: '#f8fafc',
  borderLeft: '3px solid #b45309',
  padding: '12px 16px',
  margin: '0 0 22px',
}
const summaryRow = {
  fontSize: '14px',
  color: '#334155',
  lineHeight: '1.5',
  margin: '4px 0',
}
const button = {
  backgroundColor: '#b45309',
  color: '#ffffff',
  fontSize: '14px',
  fontWeight: 'bold' as const,
  borderRadius: '6px',
  padding: '12px 22px',
  textDecoration: 'none',
}
const hr = { borderColor: '#e2e8f0', margin: '28px 0 16px' }
const footer = { fontSize: '12px', color: '#94a3b8', margin: 0 }
