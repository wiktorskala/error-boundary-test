export const testLog = (...args: unknown[]) => {
  console.log('%c[TEST]', 'color: #fc6203; font-weight: bold;', ...args);
};
