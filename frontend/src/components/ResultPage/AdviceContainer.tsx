import { AlertIcon, CheckIcon } from "../icons/Icons";
import type { AnalyzeResult } from "../../types/analyze";
import { TAMPILAN, tingkatHasil } from "../../lib/putusan";
import { cn } from "../../lib/utils";

export default function AdviceContainer({ hasil }: { hasil: AnalyzeResult }) {
  const tingkat = tingkatHasil(hasil);
  const t = TAMPILAN[tingkat];

  return (
    <aside className={cn("flex h-full w-full flex-col rounded-2xl border-l-4 p-5 sm:p-7", t.latar)}>
      <div className="flex items-center gap-3">
        {tingkat === "aman" ? <CheckIcon className={cn("h-6 w-6", t.warnaTeks)} /> : <AlertIcon className={cn("h-6 w-6", t.warnaTeks)} />}
        <h2 className="text-xl font-bold">Saran keamanan</h2>
      </div>

      <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
        {t.saran.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </aside>
  );
}
