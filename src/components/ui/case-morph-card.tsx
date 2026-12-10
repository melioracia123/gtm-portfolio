import ReadingMorphCard, { type ReadingScene, type ReadingStat } from "./reading-morph-card"

// Astro can only pass plain data into a React island, so this wrapper turns
// an href into the card's onResume callback.
export default function CaseMorphCard(props: {
  title: string
  author: string
  synopsis: string
  stats: ReadingStat[]
  scenes: ReadingScene[]
  href: string
  label?: string
}) {
  const { href, label = "Open the case", ...rest } = props
  return (
    <ReadingMorphCard
      {...rest}
      resumeLabel={label}
      fontHref={null}
      width="420px"
      height="520px"
      onResume={() => { window.location.href = href }}
    />
  )
}
