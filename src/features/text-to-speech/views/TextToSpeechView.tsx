import { TextInputPanel } from "@/features/text-to-speech/components/TextInputPanel";
import { VoicePreviewPlaceholder } from "@/features/text-to-speech/components/VoicePreviewPlaceholder";
import { SettingsPanel } from "@/features/text-to-speech/components/SettingsPanel";

import {
  TextToSpeechForm,
  defaultTTSValues,
} from "@/features/text-to-speech/components/TextToSpeechForm";

const TextToSpeechView = () => {
  return (
    <TextToSpeechForm defaultValues={defaultTTSValues}>
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="flex min-h-0 flex-1 flex-col">
          <TextInputPanel />
          <VoicePreviewPlaceholder />
        </div>
        <SettingsPanel />
      </div>
    </TextToSpeechForm>
  );
};

export default TextToSpeechView;
