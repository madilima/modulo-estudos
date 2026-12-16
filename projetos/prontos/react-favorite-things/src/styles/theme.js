const shared = {
  font: "system-ui, 'Segoe UI', Roboto, sans-serif",
  // text on top of the accent color; dark in both themes for readable contrast
  accentText: '#08060d',
  // motion
  durationQuick: '220ms',
  durationSlow: '600ms',
  easingOut: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  easingBounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
}

// accent -> pink -> orange; pink and orange only ever appear in gradients and glows
const gradients = (accent, pink, orange) => ({
  popPink: pink,
  popOrange: orange,
  gradientPop: `linear-gradient(120deg, ${accent} 0%, ${pink} 50%, ${orange} 100%)`,
  gradientTitle: `linear-gradient(90deg, ${accent} 0%, ${pink} 50%, ${accent} 100%)`,
})

export const lightTheme = {
  ...shared,
  text: '#6b6375',
  textH: '#08060d',
  bg: '#fff',
  border: '#e5e4e7',
  accent: '#aa3bff',
  accentBorder: 'rgba(170, 59, 255, 0.5)',
  accentGlow: 'rgba(170, 59, 255, 0.45)',
  focusRing: '#7a1fd1',
  navBg: 'rgba(255, 255, 255, 0.72)',
  surface: 'rgba(255, 255, 255, 0.4)',
  // soft purple, orange and pink glows over the base color, fixed while the page scrolls
  pageBg: `radial-gradient(60% 50% at 0% 0%, rgba(170, 59, 255, 0.24), transparent 70%),
    radial-gradient(50% 45% at 100% 10%, rgba(255, 154, 60, 0.22), transparent 70%),
    radial-gradient(60% 50% at 50% 100%, rgba(224, 40, 127, 0.18), transparent 70%),
    #fff`,
  ...gradients('#aa3bff', '#e0287f', '#ff9a3c'),
  shadow:
    'rgba(0, 0, 0, 0.1) 0 10px 15px -3px, rgba(0, 0, 0, 0.05) 0 4px 6px -2px',
}

export const darkTheme = {
  ...shared,
  text: '#9ca3af',
  textH: '#f3f4f6',
  bg: '#16171d',
  border: '#2e303a',
  accent: '#c084fc',
  accentBorder: 'rgba(192, 132, 252, 0.5)',
  accentGlow: 'rgba(192, 132, 252, 0.45)',
  focusRing: '#e9d5ff',
  navBg: 'rgba(22, 23, 29, 0.72)',
  surface: 'rgba(22, 23, 29, 0.4)',
  pageBg: `radial-gradient(60% 50% at 0% 0%, rgba(192, 132, 252, 0.3), transparent 70%),
    radial-gradient(50% 45% at 100% 10%, rgba(255, 179, 107, 0.16), transparent 70%),
    radial-gradient(60% 50% at 50% 100%, rgba(255, 122, 184, 0.22), transparent 70%),
    #16171d`,
  ...gradients('#c084fc', '#ff7ab8', '#ffb36b'),
  shadow:
    'rgba(0, 0, 0, 0.4) 0 10px 15px -3px, rgba(0, 0, 0, 0.25) 0 4px 6px -2px',
}
