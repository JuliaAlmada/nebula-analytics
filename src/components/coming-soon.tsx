import { Topbar } from "@/components/topbar";
import { Construction } from "lucide-react";

export function ComingSoon({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <>
      <Topbar title={title} subtitle={subtitle} />
      <main className="flex flex-1 items-center justify-center p-8">
        <div className="glass animate-fade-up max-w-md rounded-[var(--radius-card)] p-10 text-center">
          <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-elevated text-accent-soft">
            <Construction className="size-7" />
          </span>
          <h2 className="text-lg font-semibold tracking-tight">{title} em construção</h2>
          <p className="mt-2 text-sm text-muted">
            Esta seção faz parte do roadmap do Nebula Analytics. A estrutura de navegação,
            layout e design system já estão prontos para receber o conteúdo.
          </p>
        </div>
      </main>
    </>
  );
}
