const badgeId = "4341bc27-14ee-4e76-8ae4-03bf4b9f7ee5";

interface CredlyBadgeProps {
  className?: string;
}

export function CredlyBadge({ className }: CredlyBadgeProps) {
  return (
    <iframe
      title="View my verified achievement on Credly"
      src={`https://www.credly.com/embedded_badge/${badgeId}`}
      width={150}
      height={270}
      frameBorder="0"
      scrolling="no"
      loading="lazy"
      className={`invert ${className ?? ""}`}
    />
  );
}
