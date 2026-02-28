export function formatTitle(title: string, maxLength = 50): string {
    if (!title?.trim()) return '';
    const trimmed = title.trim();
    return trimmed.length > maxLength
      ? trimmed.slice(0, maxLength).trim() + '…'
      : trimmed;
  }