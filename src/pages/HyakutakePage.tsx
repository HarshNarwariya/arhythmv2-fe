import { HyakutakeDashboard } from "@/features/hyakutake/components/HyakutakeDashboard";
import { HyakutakeHeader } from "@/features/hyakutake/components/HyakutakeHeader";

export default function HyakutakePage() {
  return (
    <div className="bg-background text-foreground flex min-h-dvh flex-col">
      <HyakutakeHeader />
      <HyakutakeDashboard />
    </div>
  );
}