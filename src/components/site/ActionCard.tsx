/** Bordered card with a heading, a line of text and one action (tool pages, "keep going" rows). */
export function ActionCard({ title, text, action }: { title: string; text: string; action: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 border border-divider p-7">
      <h3 className="m-0 text-[26px]">{title}</h3>
      <p className="m-0 flex-1 text-neutral-700">{text}</p>
      <div className="mt-1 self-start">{action}</div>
    </div>
  );
}
