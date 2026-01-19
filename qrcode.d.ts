declare module 'qrcode' {
  export function toFile(
    filename: string,
    text: string,
    options: { type: string },
    callback: (err: unknown) => void,
  ): void;
}
