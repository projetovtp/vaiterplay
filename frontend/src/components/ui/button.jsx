import * as React from "react";
import { cn } from "../../lib/utils";
import "./button.css";

const buttonVariants = (variant, size, className) => {
  const base = "button-base";
  const variants = {
    default: "button-default",
    destructive: "button-destructive",
    outline: "button-outline",
    secondary: "button-secondary",
    ghost: "button-ghost",
    link: "button-link",
  };
  const sizes = {
    default: "button-size-default",
    sm: "button-size-sm",
    lg: "button-size-lg",
    icon: "button-size-icon",
  };

  return cn(
    base,
    variants[variant] || variants.default,
    sizes[size] || sizes.default,
    className
  );
};

const Button = React.forwardRef(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? "span" : "button";
    
    return (
      <Comp
        className={buttonVariants(variant, size, className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
