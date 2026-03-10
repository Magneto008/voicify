import { TextInputPanel } from "@/features/text-to-speech/components/TextInputPanel";
import { VoicePreviewPlaceholder } from "@/features/text-to-speech/components/VoicePreviewPlaceholder";
import { SettingsPanel } from "@/features/text-to-speech/components/SettingsPanel";

const TextToSpeechView = () => {
  return (
    <div className="flex min-h-0 flex-1 overflow-hidden">
      <div className="flex min-h-0 flex-1 flex-col">
        <TextInputPanel />
        <VoicePreviewPlaceholder />
      </div>
      <SettingsPanel />
    </div>
  );
};

export default TextToSpeechView;
