import { PRIVACY } from '../../content/legal'
import { LegalDocumentPage } from './LegalDocumentPage'

export function PrivacyPage() {
  return (
    <LegalDocumentPage
      title={PRIVACY.title}
      lastUpdated={PRIVACY.lastUpdated}
      intro={PRIVACY.intro}
      sections={PRIVACY.sections}
    />
  )
}
