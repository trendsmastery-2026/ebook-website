import { issueSignedToken, presignUrl } from "@vercel/blob";

const EXPIRY_MS = 5 * 60 * 1000; // 5 minutes

export async function createSignedDownloadUrl(pathname: string) {
  const validUntil = Date.now() + EXPIRY_MS;

  const signedToken = await issueSignedToken({
    pathname,
    operations: ["get"],
    validUntil,
  });

  const { presignedUrl } = await presignUrl(signedToken, {
    operation: "get",
    pathname,
    access: "private",
    validUntil,
  });

  return presignedUrl;
}
