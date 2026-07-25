'use client';

import React, { useState } from 'react';
import { storyData } from '@/data/story';
import { StarField } from '@/components/StarField';
import { AmbientParticles } from '@/components/AmbientParticles';
import { MusicControl } from '@/components/MusicControl';
import { StoryProgress } from '@/components/StoryProgress';
import { IntroScene } from '@/components/IntroScene';
import { HeroScene } from '@/components/HeroScene';
import { NoteScene } from '@/components/NoteScene';
import { WishesCardsScene } from '@/components/WishesCardsScene';
import { LetterScene } from '@/components/LetterScene';
import { WishScene } from '@/components/WishScene';
import { EndingScene } from '@/components/EndingScene';

export default function Home() {
  const [autoPlayAudioTriggered, setAutoPlayAudioTriggered] = useState(false);
  const [triggerShootingStar, setTriggerShootingStar] = useState(false);

  const handleOpenStory = () => {
    setAutoPlayAudioTriggered(true);
  };

  const handleTriggerWishStar = () => {
    setTriggerShootingStar(true);
  };

  return (
    <main className="relative min-h-screen bg-[#070B18] text-slate-100 overflow-hidden select-none sm:select-auto">
      {/* Scene 1: Intro Dark Screen */}
      <IntroScene
        onOpenStory={handleOpenStory}
        headline={storyData.intro.headline}
        buttonText={storyData.intro.buttonText}
        subtext={storyData.intro.subtext}
      />

      {/* Global Sky & Ambient Particles Backgrounds */}
      <StarField
        triggerShootingStar={triggerShootingStar}
        onShootingStarComplete={() => setTriggerShootingStar(false)}
      />
      <AmbientParticles />

      {/* Persistent Audio Controls & Story Progress */}
      <MusicControl
        audioUrl={storyData.music.audioUrl}
        trackTitle={storyData.music.trackTitle}
        autoPlayTriggered={autoPlayAudioTriggered}
      />
      <StoryProgress />

      {/* Main Single Page Scroll Content */}
      <div className="relative z-10 space-y-12">
        {/* Scene 2: Hero */}
        <HeroScene
          greeting={storyData.hero.greeting}
          recipient={storyData.hero.recipient}
          supportingCopy={storyData.hero.supportingCopy}
          scrollPrompt={storyData.hero.scrollPrompt}
          birthdayDate={storyData.birthdayDate}
          onTriggerShootingStar={handleTriggerWishStar}
        />

        {/* Scene 3: Small Note */}
        <NoteScene
          sectionTitle={storyData.note.sectionTitle}
          paragraphs={storyData.note.paragraphs}
        />

        {/* Scene 4: Birthday Wishes Cards */}
        <WishesCardsScene
          sectionTitle={storyData.wishesCards.sectionTitle}
          allOpenedMessage={storyData.wishesCards.allOpenedMessage}
          items={storyData.wishesCards.items}
        />

        {/* Scene 5: Birthday Letter */}
        <LetterScene
          heading={storyData.letter.heading}
          salutation={storyData.letter.salutation}
          paragraphs={storyData.letter.paragraphs}
          signOff={storyData.letter.signOff}
        />

        {/* Scene 6: Interactive Wish */}
        <WishScene
          headline={storyData.wish.headline}
          buttonText={storyData.wish.buttonText}
          fulfilledMessage={storyData.wish.fulfilledMessage}
          subtext={storyData.wish.subtext}
          onTriggerShootingStar={handleTriggerWishStar}
        />

        {/* Scene 7: Ending & Replay */}
        <EndingScene
          headline={storyData.ending.headline}
          supportingText={storyData.ending.supportingText}
          playfulLine={storyData.ending.playfulLine}
          replayText={storyData.ending.replayText}
          senderName={storyData.senderName}
        />
      </div>
    </main>
  );
}
