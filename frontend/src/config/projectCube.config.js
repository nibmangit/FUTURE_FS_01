
export const PROJECT_CUBE_CONFIG = {
  // Physical cube geometry
  geometry: {
    faceCount: 4,
    rotationStep: 90,
    perspective: 1200,
  },

  // Rotation animation
  animation: {
    duration: 700,
    easing: "ease-in-out",
  },

  // Navigation controls
  navigation: {
    wheel: true,
    keyboard: true,
    touch: true,
    buttons: true,
  },

  // Project navigation behavior
  behavior: {
    initialIndex: 0,
    reverseAtEnd: true,
    reverseAtStart: true,
    infiniteLoop: false,
  },

  // Mouse wheel behavior
  wheel: {
    sensitivity: 1,
    threshold: 60,
    cooldown: 800,
  },

  // Visual options
  appearance: {
    showIndicators: true,
    showProjectCounter: true,
    showNavigationButtons: true,
  },
};
