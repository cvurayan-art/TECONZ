/** Place teconz-process/ under public/ so assets stay on the same origin. */
export default function TeconzProcess() {
  return (
    <iframe
      title="How TECONZ works and a live AI assistant example"
      src="/teconz-process/index.html"
      loading="lazy"
      allow="clipboard-write"
      className="block w-full border-0 h-[472px] sm:h-[clamp(520px,92svh,840px)]"
    />
  )
}
