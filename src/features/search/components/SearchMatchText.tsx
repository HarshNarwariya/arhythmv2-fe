type SearchMatchTextProps = {
  text: string;
  query: string;
};

export function SearchMatchText({ text, query }: SearchMatchTextProps) {
  const needle = query.trim();
  if (!needle) {
    return <>{text}</>;
  }
  const lowerText = text.toLowerCase();
  const lowerNeedle = needle.toLowerCase();
  const index = lowerText.indexOf(lowerNeedle);
  if (index < 0) {
    return <>{text}</>;
  }
  return (
    <>
      {text.slice(0, index)}
      <span className="text-foreground font-semibold">{text.slice(index, index + needle.length)}</span>
      {text.slice(index + needle.length)}
    </>
  );
}