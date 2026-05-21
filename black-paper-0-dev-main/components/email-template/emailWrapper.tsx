export function emailWrapper(content: string): string {
  return `
    <div style="font-family:Arial,sans-serif;background:#f5f7fa;padding:20px;">
      <div style="max-width:750px;margin:auto;background:white;border-radius:10px;box-shadow:0 3px 10px rgba(0,0,0,0.1);overflow:hidden;">
        ${content}
      </div>
    </div>
  `;
}