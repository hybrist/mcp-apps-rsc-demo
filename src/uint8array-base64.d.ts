/**
 * Type declarations for Uint8Array base64/hex methods (ES2024+)
 * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/fromBase64
 * @see https://github.com/tc39/proposal-arraybuffer-base64
 *
 * TODO: Remove once TypeScript includes esnext.typedarrays lib
 */

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface Uint8ArrayBase64Methods<TArrayBuffer extends ArrayBufferLike> {
  toBase64(options?: { alphabet?: 'base64' | 'base64url'; omitPadding?: boolean }): string;
  toHex(): string;
  setFromBase64(
    base64: string,
    options?: { alphabet?: 'base64' | 'base64url'; lastChunkHandling?: 'loose' | 'strict' | 'stop-before-partial' },
  ): { read: number; written: number };
  setFromHex(hex: string): { read: number; written: number };
}

interface Uint8ArrayConstructor {
  fromBase64(
    base64: string,
    options?: { alphabet?: 'base64' | 'base64url'; lastChunkHandling?: 'loose' | 'strict' | 'stop-before-partial' },
  ): Uint8Array<ArrayBuffer>;
  fromHex(hex: string): Uint8Array<ArrayBuffer>;
}

interface Uint8Array<TArrayBuffer extends ArrayBufferLike> extends Uint8ArrayBase64Methods<TArrayBuffer> {}
