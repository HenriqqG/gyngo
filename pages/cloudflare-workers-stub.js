// Stand-in for the Worker runtime module during the GitHub Pages build, where no Worker exists.
export const env = {};
export const waitUntil = (promise) => void promise?.catch?.(() => {});
