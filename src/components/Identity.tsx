type Props = {
  name: string
  tagline: string
}

export default function Identity({ name, tagline }: Props) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{
        fontFamily: "'Zodiak', 'Times New Roman', Georgia, serif",
        fontSize: '22px',
        fontWeight: 300,
        color: '#1e1a14',
        letterSpacing: '-0.01em',
      }}>
        {name}
      </div>
      <div style={{
        fontFamily: "'Courier New', 'Menlo', 'Consolas', monospace",
        fontSize: '11px',
        color: '#a09080',
        marginTop: '6px',
        letterSpacing: '0.02em',
      }}>
        {tagline}
      </div>
    </div>
  )
}
