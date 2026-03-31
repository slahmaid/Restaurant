import { ACCESSIBILITY } from '../../content/legal'
import { LegalDocumentPage } from './LegalDocumentPage'

export function AccessibilityPage() {
  return (
    <LegalDocumentPage
      title={ACCESSIBILITY.title}
      lastUpdated={ACCESSIBILITY.lastUpdated}
      intro={ACCESSIBILITY.intro}
      sections={ACCESSIBILITY.sections}
    />
  )
}
