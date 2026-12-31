import T from '@/components/ui/T'
import CopyrightJahr from './CopyrightJahr'

// Das beim Build ermittelte Schweizer Jahr steht auch ohne JavaScript im HTML.
export default function Copyright({ text }: { text: string }) {
  const [vor, nach] = text.split('{jahr}')
  const jahr = new Intl.DateTimeFormat('de-CH', { timeZone: 'Europe/Zurich', year: 'numeric' }).format()
  return (
    <>
      {vor}<CopyrightJahr start={jahr} /><T bind={false}>{nach}</T>
    </>
  )
}
