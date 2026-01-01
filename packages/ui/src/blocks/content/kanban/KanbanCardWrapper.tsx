import * as React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { cn } from "@/lib/utils";

interface KanbanCardWrapperProps {
  id: string;
  item: any;
  children: React.ReactNode;
  enableDragDrop?: boolean;
  className?: string;
}

/**
 * Internal component that wraps user-provided card components
 * and adds drag-and-drop functionality
 */
export const KanbanCardWrapper = React.forwardRef<HTMLDivElement, KanbanCardWrapperProps>(
  ({ id, item, children, enableDragDrop = true, className }, ref) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({
      id,
      disabled: !enableDragDrop,
    });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.5 : 1,
    };

    return (
      <div
        ref={(node) => {
          setNodeRef(node);
          if (typeof ref === "function") {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }}
        data-id={id}
        style={style}
        className={cn(
          "relative",
          isDragging && "z-50",
          enableDragDrop && "cursor-grab active:cursor-grabbing",
          className
        )}
        {...(enableDragDrop ? { ...attributes, ...listeners } : {})}
      >
        {children}
      </div>
    );
  }
);

KanbanCardWrapper.displayName = "KanbanCardWrapper";

