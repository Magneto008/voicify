import { TextToSpeechLayout } from "@/features/text-to-speech/views/TextToSpeechLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <TextToSpeechLayout>{children}</TextToSpeechLayout>;
}
