interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export default function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b border-slate-200/60 pb-5 sm:mb-8 sm:flex-row sm:items-start sm:justify-between sm:pb-6">
      <div className="min-w-0 flex-1">
        <div className="page-header-accent" />
        <h1 className="text-balance text-xl font-bold tracking-tight text-slate-900 sm:text-2xl lg:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex w-full flex-wrap gap-2 sm:w-auto sm:justify-end">
          {actions}
        </div>
      )}
    </div>
  );
}
