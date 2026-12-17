export function catalogAvatarInitial(label: string) {
  const trimmed = label.trim();
  if (!trimmed) {
    return "?";
  }
  return trimmed.slice(0, 1).toUpperCase();
}

export function catalogTextAvatarColors(label: string) {
  let hash = 0;
  const key = label.trim().toLowerCase();
  for (let index = 0; index < key.length; index += 1) {
    hash = (hash * 31 + key.charCodeAt(index)) | 0;
  }
  const hue = Math.abs(hash) % 360;
  return {
    backgroundColor: `hsl(${hue} 52% 40%)`,
    color: `hsl(${hue} 15% 97%)`,
  };
}