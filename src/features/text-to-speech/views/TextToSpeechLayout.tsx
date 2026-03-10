import { PageHeader } from "@/components/PageHeader";

export function TextToSpeechLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <PageHeader title="Text to speech" className="lg:hidden" />
      {children}
    </div>
  );
}
