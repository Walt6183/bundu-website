// Typdeklaration für die Widgets von PrivacyBee (Element, das das geladene Skript registriert).
import 'react'

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'imprint-widget': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'data-website-id': string
        lang: string
      }
      'privacybee-widget': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'website-id'?: string
        type?: string
        lang?: string
      }
    }
  }
}
