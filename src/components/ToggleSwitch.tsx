interface Props {
  enabled: boolean;
  onChange: () => void;
}

export default function ToggleSwitch({ enabled, onChange }: Props) {
  return (
    <button className="toggle" onClick={onChange}>
      {enabled ? "🌙 Night" : "☀️ Day"}
    </button>
  );
}
