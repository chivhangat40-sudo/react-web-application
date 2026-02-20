import { cn } from "@/lib/utils";
import { GlowingEffect } from "@/components/ui/glowing-effect";

interface GlowingCardProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  className?: string;
  glowProps?: {
    spread?: number;
    blur?: number;
    proximity?: number;
    inactiveZone?: number;
    borderWidth?: number;
  };
  children?: React.ReactNode;
}

export function GlowingCard({
  icon,
  title,
  description,
  className,
  glowProps = {
    spread: 40,
    proximity: 64,
    inactiveZone: 0.01,
    borderWidth: 3,
  },
  children,
}: GlowingCardProps) {
  return (
    <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2">
      <GlowingEffect
        glow={true}
        disabled={false}
        {...glowProps}
      />
      <div className={cn(
        "relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)]",
        className
      )}>
        {icon && (
          <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
            {icon}
          </div>
        )}
        <div className="space-y-3">
          <h3 className="text-xl font-semibold tracking-[-0.04em] text-foreground">
            {title}
          </h3>
          {description && (
            <p className="text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
