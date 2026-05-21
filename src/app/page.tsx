"use client";

import { useAppStore } from "@/store/useAppStore";
import { Header } from "@/components/layout/Header";
import { LandingPage } from "@/components/landing/LandingPage";
import { WorkspacePage } from "@/components/workspace/WorkspacePage";
import { ReviewPage } from "@/components/review/ReviewPage";

export default function Home() {
  const currentScreen = useAppStore((state) => state.currentScreen);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1">
        {currentScreen === 'landing' && <LandingPage />}
        {currentScreen === 'workspace' && <WorkspacePage />}
        {currentScreen === 'review' && <ReviewPage />}
      </div>
    </div>
  );
}
