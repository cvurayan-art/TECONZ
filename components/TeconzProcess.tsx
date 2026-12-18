/** Place teconz-process/ under public/ so assets stay on the same origin. */
export default function TeconzProcess() {
  return (
    <iframe
      title="How TECONZ works and a live AI assistant example"
      src="/teconz-process/index.html"
      loading="lazy"
      allow="clipboard-write"
      style={{
        display: 'block',
        width: '100%',
        height: 'clamp(520px, 92svh, 840px)',
        border: 0,
      }}
    />
  )
}
