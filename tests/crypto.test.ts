import { describe, it, expect, beforeAll } from "vitest";
import { encryptSecret, decryptSecret } from "@/lib/crypto";

beforeAll(() => {
  process.env.TOKEN_ENC_KEY = "0".repeat(64); // 32 bytes of zeros (test only)
});

describe("crypto (AES-256-GCM token encryption)", () => {
  it("round-trips plaintext", () => {
    const secret = "oanda-practice-token-abc123";
    const enc = encryptSecret(secret);
    expect(enc).not.toContain(secret);
    expect(decryptSecret(enc)).toBe(secret);
  });

  it("produces different ciphertext each call (random IV)", () => {
    expect(encryptSecret("same")).not.toBe(encryptSecret("same"));
  });

  it("rejects tampered ciphertext (auth tag)", () => {
    const enc = encryptSecret("value");
    const buf = Buffer.from(enc, "base64");
    buf[buf.length - 1] ^= 0xff; // flip a byte
    expect(() => decryptSecret(buf.toString("base64"))).toThrow();
  });
});
