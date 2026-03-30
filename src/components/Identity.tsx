type Props = {
  name: string
  tagline: string
}

export default function Identity({ name, tagline }: Props) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        fontSize: '20px',
        fontWeight: 500,
        color: '#1e1a14',
        letterSpacing: '-0.02em',
      }}>
        {name}
      </div>
      <div style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        fontSize: '12px',
        fontWeight: 400,
        color: '#9a907e',
        marginTop: '4px',
        letterSpacing: '-0.01em',
      }}>
        {tagline}
      </div>
    </div>
  )
}
