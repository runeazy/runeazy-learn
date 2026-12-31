import { extensions } from '../../slots/extensions'

/** The link to the site's privacy policy, for a site that has one (slots/extensions.ts). It opens beside the lesson. */
export function PrivacyLink({ className }: { className?: string }) {
  const href = extensions().privacyPolicy
  return href ? (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      Privacy
    </a>
  ) : null
}
