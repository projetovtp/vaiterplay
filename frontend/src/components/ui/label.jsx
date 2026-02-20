import * as React from "react";
import { cn } from "../../lib/utils";
import "./label.css";

const Label = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <label
      ref={ref}
      className={cn("label-base", className)}
      {...props}
    />
  );
});
Label.displayName = "Label";

export { Label };
