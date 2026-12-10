import { cn } from "@/lib/utils";

const QR_MODULES = 23;

function finderModule(
  row: number,
  column: number,
  originRow: number,
  originColumn: number,
) {
  if (
    row < originRow ||
    row >= originRow + 7 ||
    column < originColumn ||
    column >= originColumn + 7
  ) {
    return null;
  }

  const localRow = row - originRow;
  const localColumn = column - originColumn;
  const isBorder =
    localRow === 0 ||
    localRow === 6 ||
    localColumn === 0 ||
    localColumn === 6;
  const isCenter =
    localRow >= 2 &&
    localRow <= 4 &&
    localColumn >= 2 &&
    localColumn <= 4;

  return isBorder || isCenter;
}

const qrPattern = Array.from(
  { length: QR_MODULES * QR_MODULES },
  (_, index) => {
    const row = Math.floor(index / QR_MODULES);
    const column = index % QR_MODULES;
    const finders = [
      finderModule(row, column, 0, 0),
      finderModule(row, column, 0, QR_MODULES - 7),
      finderModule(row, column, QR_MODULES - 7, 0),
    ];
    const finder = finders.find((value) => value !== null);

    if (finder !== undefined) return finder;
    if (row === 6 || column === 6) return (row + column) % 2 === 0;

    return (row * 31 + column * 17 + row * column * 7) % 13 < 6;
  },
);

export function MockQr({
  className,
  label = "Contoh QR absen Karina",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "grid aspect-square w-full overflow-hidden rounded-xl bg-white p-3",
        className,
      )}
      style={{
        gridTemplateColumns: `repeat(${QR_MODULES}, minmax(0, 1fr))`,
      }}
    >
      {qrPattern.map((active, index) => (
        <span
          key={index}
          className={cn(
            "aspect-square",
            active ? "bg-[#0b1a4b]" : "bg-transparent",
          )}
        />
      ))}
    </div>
  );
}
