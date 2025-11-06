"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        primaryOutline: "border border-primary text-primary hover:bg-primary/10",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        soft: "bg-primary/10 text-primary hover:bg-primary/15",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-6",
        xl: "h-12 rounded-md px-8 text-base",
        icon: "h-10 w-10",
      },
      round: {
        none: "",
        pill: "rounded-full",
      },
      fullWidth: {
        false: "",
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      round: "none",
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      round,
      fullWidth,
      asChild = false,
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const classes = cn(
      buttonVariants({ variant, size, round, fullWidth }),
      isLoading && "relative",
      className
    );
    const ariaBusy = isLoading || undefined;
    const ariaDisabled = isLoading || disabled || undefined;
    const isDisabled = isLoading || disabled;

    // If asChild, ensure exactly one valid React element and inject spinner INSIDE it
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<any>;

      return React.cloneElement(child, {
        ...child.props,
        ref, // pass ref through
        className: cn(classes, child.props.className),
        "aria-busy": ariaBusy ?? child.props["aria-busy"],
        "aria-disabled": ariaDisabled ?? child.props["aria-disabled"],
        disabled: isDisabled ?? child.props.disabled, // will be ignored on <Link>, that's ok
        ...props,
        children: (
          <>
            {isLoading && (
              <svg
                className="animate-spin -ml-1 mr-1 h-4 w-4"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
            )}
            {child.props.children}
          </>
        ),
      });
    }

    // Fallback: normal button (no Slot), spinner can be sibling of children safely
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={classes}
        aria-busy={ariaBusy}
        aria-disabled={ariaDisabled}
        disabled={isDisabled}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-1 h-4 w-4"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
        )}
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
