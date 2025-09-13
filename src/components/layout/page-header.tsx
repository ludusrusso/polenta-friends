interface PageHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="container space-y-4 py-8 md:py-12 lg:py-16">
      <div className="flex flex-col items-start gap-4 md:flex-row md:justify-between">
        <div className="space-y-4">
          <h1 className="inline-block font-heading text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="text-xl text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}