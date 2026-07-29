export function SensoryBar({ level, max = 4 }: { level: number; max?: number }) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          className={`h-2.5 flex-1 rounded-full ${
            i <= level ? "bg-gradient-to-r from-purple-soft to-purple-deep" : "bg-[#E9E3F7]"
          }`}
        />
      ))}
    </div>
  );
}
