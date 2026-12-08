export default function LaunchCurtain({ ready }: { ready: boolean }) {
  if (ready) return null;
  return (
    <div className="launch-curtain" role="status" aria-label="Obo">
      <span className="brand">obo</span>
    </div>
  );
}
