"use client";

import {
  CollapsiblePanel as CossPanel,
  type CollapsiblePrimitive,
} from "@/components/coss/collapsible";
import { cn } from "@/lib/utils";

export { Collapsible, CollapsibleTrigger, CollapsiblePrimitive } from "@/components/coss/collapsible";

type CollapsiblePanelProps = Omit<CollapsiblePrimitive.Panel.Props, "className"> & { className?: string };

export function CollapsiblePanel({ className, ...props }: CollapsiblePanelProps) {
  return <CossPanel className={cn("motion-reduce:transition-none", className)} {...props} />;
}

export { CollapsiblePanel as CollapsibleContent };
