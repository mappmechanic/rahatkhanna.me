export type VideoLetterResult = {
  ok: boolean;
  message: string;
  preview?: boolean;
};

export const videoLetterPreviewMessage = "Preview only: sign-up isn't live yet.";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string) {
  const email = value.trim();
  return email.length <= 254 && emailPattern.test(email);
}

/** Resend Audiences adapter. No network call and no key. */
export async function subscribeWithResend(_email: string): Promise<VideoLetterResult> {
  return {
    ok: false,
    message: "Resend Audiences is not connected yet.",
  };
}

/** Buttondown adapter. No network call and no key. */
export async function subscribeWithButtondown(_email: string): Promise<VideoLetterResult> {
  return {
    ok: false,
    message: "Buttondown is not connected yet.",
  };
}

export async function subscribeToVideoLetter(email: string): Promise<VideoLetterResult> {
  const provider = process.env.VIDEOLETTER_PROVIDER;

  if (!provider) {
    return { ok: false, preview: true, message: videoLetterPreviewMessage };
  }

  if (provider === "resend") {
    return subscribeWithResend(email);
  }

  if (provider === "buttondown") {
    return subscribeWithButtondown(email);
  }

  return { ok: false, preview: true, message: videoLetterPreviewMessage };
}
