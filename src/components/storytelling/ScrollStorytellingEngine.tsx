import React from 'react';
import StorytellingBackground, { JOURNEY_STAGES } from './StorytellingBackground';

export { StorytellingBackground, JOURNEY_STAGES };

/**
 * ScrollStorytellingEngine
 * Orchestrates the full-page scroll storytelling experience by mounting
 * the multi-layered StorytellingBackground.
 */
export default function ScrollStorytellingEngine() {
  return <StorytellingBackground />;
}
