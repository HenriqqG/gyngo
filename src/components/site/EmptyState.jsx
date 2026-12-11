export default function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-[1.25rem] border border-dashed border-border bg-card/60 px-6 py-14 text-center">
      <p className="font-heading text-xl">{title}</p>
      {description && <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}