import Image from "next/image";

/** Local, unmodified assets exported from the competition artboard. */
export function CompIcon({
  name,
  size = 16,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={`/mberx/competitions/${name}`}
      alt=""
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    />
  );
}

export const compImage = (filename: string) => `/mberx/competitions/${filename}`;
