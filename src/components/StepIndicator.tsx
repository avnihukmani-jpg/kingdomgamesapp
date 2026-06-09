import type { CreateStep } from "@/lib/types";

const STEPS: { key: CreateStep; label: string }[] = [
  { key: "video", label: "Video" },
  { key: "voice", label: "Voice" },
  { key: "mix", label: "Mix" },
  { key: "publish", label: "Publish" },
];

interface StepIndicatorProps {
  current: CreateStep;
}

export function StepIndicator({ current }: StepIndicatorProps) {
  const currentIndex = STEPS.findIndex((s) => s.key === current);

  return (
    <div className="mb-8 flex items-center justify-center gap-2">
      {STEPS.map((step, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        return (
          <div key={step.key} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                done
                  ? "bg-success text-white"
                  : active
                    ? "bg-primary text-white"
                    : "bg-card text-muted"
              }`}
            >
              {done ? "✓" : i + 1}
            </div>
            <span
              className={`hidden text-sm sm:inline ${
                active ? "font-semibold text-foreground" : "text-muted"
              }`}
            >
              {step.label}
            </span>
            {i < STEPS.length - 1 && (
              <div
                className={`mx-1 h-0.5 w-6 sm:w-10 ${
                  done ? "bg-success" : "bg-border"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
