// Works in both Next.js and React Native (with react-native-config installed in the mobile app).
// In RN, process.env is not available by default; we try to read from react-native-config if present.
let RNConfig: Record<string, string> | undefined;

try {
  // This will succeed inside the mobile app and fail in web builds (which is fine).
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  RNConfig = require("react-native-config");
} catch {
  RNConfig = undefined;
}

const read = (key: string) => {
  if (typeof process !== "undefined" && process?.env && key in process.env) {
    return process.env[key];
  }
  if (RNConfig && key in RNConfig) {
    return (RNConfig as any)[key];
  }
  return undefined;
};

function required(key: string) {
  const v = read(key);
  if (!v) throw new Error(`Missing env var: ${key}`);
  return v;
}

// Public in browser for Next.js: prefix with NEXT_PUBLIC_
export const ENV = {
  NODE_ENV: read("NODE_ENV") ?? "development",

  // Base API URL (staging/prod swap here)
  API_URL:
    read("NEXT_PUBLIC_API_URL") ||
    read("API_URL") ||
    "https://api.example.com",

  // Example feature flag
  FEATURE_WAITLIST: (read("NEXT_PUBLIC_FEATURE_WAITLIST") || "false") === "true",
};

export const getRequired = required;
