import * as React from 'react'
import {
  Body,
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

interface QuoteNotificationProps {
  name?: string
  email?: string
  phone?: string
  address?: string
  projectType?: string
  workType?: string
  timeline?: string
  contactMethod?: string
  description?: string
}

const row = (label: string, value?: string) =>
  value
    ? React.createElement(
        Text,
        { style: rowStyle, key: label },
        React.createElement('strong', null, `${label}: `),
        value,
      )
    : null

const QuoteNotificationEmail = ({
  name,
  email,
  phone,
  address,
  projectType,
  workType,
  timeline,
  contactMethod,
  description,
}: QuoteNotificationProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New quote request from {name || 'a website visitor'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New quote request</Heading>
        <Text style={text}>
          Someone just submitted the quote form on curranconcrete.com.
        </Text>

        <Section style={card}>
          {row('Name', name)}
          {row('Email', email)}
          {row('Phone', phone)}
          {row('Address', address)}
          {row('Project Type', projectType)}
          {row('Work Type', workType)}
          {row('Timeline', timeline)}
          {row('Preferred Contact', contactMethod)}
        </Section>

        {description && (
          <Section style={card}>
            <Text style={rowStyle}>
              <strong>Project details</strong>
            </Text>
            <Text style={{ ...rowStyle, whiteSpace: 'pre-wrap' as const }}>
              {description}
            </Text>
          </Section>
        )}

        <Hr style={hr} />
        <Text style={footer}>
          Sent from the Curran Concrete &amp; Masonry website quote form.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: QuoteNotificationEmail,
  subject: 'New quote request — Curran Concrete website',
  displayName: 'Quote request (internal notification)',
  to: 'hello@curranconcrete.com',
  previewData: {
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '519-555-0100',
    address: '123 Example St, Mono, ON',
    projectType: 'Driveway',
    timeline: 'Within 1 month',
    description: 'Looking to replace a 600 sqft driveway.',
  },
} satisfies TemplateEntry

export default QuoteNotificationEmail

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '24px 28px', maxWidth: '600px' }
const h1 = {
  fontSize: '20px',
  fontWeight: 'bold' as const,
  color: '#0f172a',
  margin: '0 0 16px',
}
const text = {
  fontSize: '15px',
  color: '#334155',
  lineHeight: '1.6',
  margin: '0 0 18px',
}
const card = {
  backgroundColor: '#f8fafc',
  borderRadius: '6px',
  padding: '14px 18px',
  margin: '0 0 16px',
}
const rowStyle = {
  fontSize: '14px',
  color: '#334155',
  lineHeight: '1.55',
  margin: '4px 0',
}
const hr = { borderColor: '#e2e8f0', margin: '24px 0 14px' }
const footer = { fontSize: '12px', color: '#94a3b8', margin: 0 }
