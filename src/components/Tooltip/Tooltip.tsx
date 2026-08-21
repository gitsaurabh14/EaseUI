import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import React from "react";
import { cn } from "@/libs/utils";

const tooltipVariants = cva(
  "absolute z-50 rounded-md shadow-lg pointer-events-none whitespace-nowrap transition-all duration-200",
  {
    variants: {
      variant: {
        light: "bg-white text-gray-900 border border-gray-200",
        dark: "bg-slate-900 text-white border border-slate-700",
        outline:
          "bg-transparent text-gray-800 border border-gray-400 backdrop-blur-md dark:text-gray-100 dark:border-gray-600",
      },
      size: {
        sm: "px-2 py-1 text-xs",
        md: "px-3 py-1.5 text-sm",
        lg: "px-4 py-2 text-base",
      },
      position: {
        top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
        bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
        left: "right-full top-1/2 -translate-y-1/2 mr-2",
        right: "left-full top-1/2 -translate-y-1/2 ml-2",
      },
    },
    defaultVariants: {
      variant: "light",
      size: "md",
      position: "top",
    },
  }
);

interface TooltipProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "content">,
    VariantProps<typeof tooltipVariants> {
  asChild?: boolean;
  content?: React.ReactNode;
  delay?: number;
  children?: React.ReactNode;
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      asChild = false,
      content,
      children,
      className,
      variant,
      size,
      position,
      delay = 200,
      ...props
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = React.useState(false);
    const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(
      null
    );

    const showTooltip = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setIsVisible(true);
      }, delay);
    };

    const hideTooltip = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      setIsVisible(false);
    };

    React.useEffect(() => {
      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };
    }, []);

    const Comp = asChild ? Slot : "div";

    return (
      <div
        className="relative inline-flex"
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
      >
        {children}

        {content && (
          <Comp
            ref={ref}
            role="tooltip"
            className={cn(
              tooltipVariants({
                variant,
                size,
                position,
              }),
              isVisible
                ? "visible translate-y-0 opacity-100"
                : "invisible opacity-0",
              className
            )}
            {...props}
          >
            {content}
          </Comp>
        )}
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";

export { Tooltip, tooltipVariants };