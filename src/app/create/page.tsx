"use client";

import { useRouter } from "next/navigation";
import { StepIndicator } from "@/components/StepIndicator";
import { VideoPicker } from "@/components/VideoPicker";
import { VoiceCapture } from "@/components/VoiceCapture";
import { MixingDeck } from "@/components/MixingDeck";
import { useCreateStore } from "@/store/createStore";

export default function CreatePage() {
  const router = useRouter();
  const {
    step,
    selectedVideo,
    voiceBlob,
    mixSettings,
    activeEffects,
    selectVideo,
    setVoice,
    setStep,
    updateMixSettings,
    addEffect,
    removeEffect,
    reset,
  } = useCreateStore();

  const handlePublish = () => {
    reset();
    router.push("/?published=true");
  };

  return (
    <div>
      <StepIndicator current={step} />

      {step === "video" && (
        <VideoPicker
          onSelect={selectVideo}
          selectedId={selectedVideo?.id}
        />
      )}

      {step === "voice" && selectedVideo && (
        <VoiceCapture
          videoTitle={selectedVideo.title}
          onComplete={setVoice}
          onBack={() => setStep("video")}
        />
      )}

      {step === "mix" && selectedVideo && voiceBlob && (
        <MixingDeck
          video={selectedVideo}
          voiceBlob={voiceBlob}
          mixSettings={mixSettings}
          activeEffects={activeEffects}
          onMixChange={updateMixSettings}
          onAddEffect={addEffect}
          onRemoveEffect={removeEffect}
          onBack={() => setStep("voice")}
          onPublish={handlePublish}
        />
      )}
    </div>
  );
}
