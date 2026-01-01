import * as React from "react";
import { cn } from "@/lib/utils";

// Tree-specific styles - based on CSS-Tree reference
// Uses design system CSS variables from index.css
const treeStyles = `
.tree {
  margin: 0;
  padding: 0;
  list-style: none;
}

.tree ul {
  margin-left: 1.25rem;
  margin-top: -0.5rem;
}

.tree li {
  list-style-type: none;
  margin: 0.625rem 0;
  position: relative;
}

.tree li::before {
  content: "";
  position: absolute;
  top: -0.4375rem;
  left: -1.25rem;
  border-left: 1px solid color-mix(in oklch, var(--foreground) 30%, transparent);
  border-bottom: 1px solid color-mix(in oklch, var(--foreground) 30%, transparent);
  border-radius: 0 0 0 0;
  width: 1.25rem;
  height: 0.9375rem;
}

.tree li::after {
  position: absolute;
  content: "";
  top: 0.5rem;
  left: -1.25rem;
  border-left: 1px solid color-mix(in oklch, var(--foreground) 30%, transparent);
  border-radius: 0 0 0 0;
  width: 1.25rem;
  height: 100%;
}

.tree li:last-child::after {
  display: none;
}

.tree li:last-child::before {
  border-radius: 0 0 0 var(--radius-sm);
}

ul.tree > li:first-child::before {
  display: none;
}

ul.tree > li:first-child::after {
  border-radius: var(--radius-sm) 0 0 0;
}

.tree-label {
  display: inline-block;
  border: 1px solid color-mix(in oklch, var(--foreground) 30%, transparent);
  border-radius: var(--radius-sm);
  padding: 0.125rem 0.3125rem;
  background: var(--background);
  color: var(--foreground);
  text-decoration: none;
  transition: all 0.2s ease;
  cursor: default;
}

.tree-label:hover,
.tree-label:focus {
  background: color-mix(in oklch, var(--foreground) 10%, transparent);
  color: var(--foreground);
  border-color: color-mix(in oklch, var(--foreground) 50%, transparent);
}

.tree-label:hover + ul .tree-label,
.tree-label:focus + ul .tree-label {
  background: color-mix(in oklch, var(--foreground) 10%, transparent);
  color: var(--foreground);
  border-color: color-mix(in oklch, var(--foreground) 50%, transparent);
}

.tree-label:hover + ul li::after,
.tree-label:focus + ul li::after,
.tree-label:hover + ul li::before,
.tree-label:focus + ul li::before,
.tree-label:hover + ul::before,
.tree-label:focus + ul::before,
.tree-label:hover + ul ul::before,
.tree-label:focus + ul ul::before {
  border-color: color-mix(in oklch, var(--foreground) 50%, transparent);
}
`;

// Inject styles on module load (client-side only)
const injectTreeStyles = () => {
  if (typeof document === "undefined") return;

  if (!document.getElementById("tree-styles")) {
    const style = document.createElement("style");
    style.id = "tree-styles";
    style.textContent = treeStyles;
    document.head.appendChild(style);
  }
};

if (typeof window !== "undefined") {
  injectTreeStyles();
}

interface TreeContextValue {
  level: number;
}

const TreeContext = React.createContext<TreeContextValue | undefined>(undefined);

interface TreeProps extends React.HTMLAttributes<HTMLUListElement> {}

const Tree = React.forwardRef<HTMLUListElement, TreeProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <TreeContext.Provider value={{ level: 0 }}>
        <ul
          ref={ref}
          className={cn("tree", "m-0 p-0 list-none", className)}
          {...props}
        >
          {children}
        </ul>
      </TreeContext.Provider>
    );
  }
);
Tree.displayName = "Tree";

interface TreeItemProps extends React.HTMLAttributes<HTMLLIElement> {}

const TreeItem = React.forwardRef<HTMLLIElement, TreeItemProps>(
  ({ className, children, ...props }, ref) => {
    const context = React.useContext(TreeContext);
    const level = context?.level || 0;

    const labelChild = React.Children.toArray(children).find(
      (child) => React.isValidElement(child) && child.type === TreeLabel
    );
    const contentChild = React.Children.toArray(children).find(
      (child) => React.isValidElement(child) && child.type === TreeContent
    );
    const otherChildren = React.Children.toArray(children).filter(
      (child) => !React.isValidElement(child) || (child.type !== TreeLabel && child.type !== TreeContent)
    );

    return (
      <TreeContext.Provider value={{ level: level + 1 }}>
        <li ref={ref} className={cn("tree-item", className)} {...props}>
          {labelChild && React.isValidElement(labelChild) && (
            <TreeLabel {...(labelChild.props as any)} level={level} />
          )}
          {contentChild && React.isValidElement(contentChild) && (
            <TreeContent {...(contentChild.props as any)} level={level} />
          )}
          {otherChildren}
        </li>
      </TreeContext.Provider>
    );
  }
);
TreeItem.displayName = "TreeItem";

interface TreeLabelProps extends React.HTMLAttributes<HTMLElement> {
  level?: number;
  as?: "a" | "span" | "div" | "button";
}

const TreeLabel = React.forwardRef<HTMLElement, TreeLabelProps>(
  ({ className, level = 0, as: Component = "span", children, ...props }, ref) => {
    const context = React.useContext(TreeContext);
    const currentLevel = context?.level || level;

    return React.createElement(
      Component,
      {
        ref: ref as any,
        className: cn(
          "tree-label",
          "text-sm",
          "font-normal",
          "leading-normal",
          className
        ),
        ...props,
      },
      children
    );
  }
);
TreeLabel.displayName = "TreeLabel";

interface TreeContentProps extends React.HTMLAttributes<HTMLUListElement> {
  level?: number;
}

const TreeContent = React.forwardRef<HTMLUListElement, TreeContentProps>(
  ({ className, level = 0, children, ...props }, ref) => {
    const context = React.useContext(TreeContext);
    const currentLevel = context?.level || level;

    return (
      <ul ref={ref} className={cn("tree-content", "m-0 p-0 list-none", className)} {...props}>
        {children}
      </ul>
    );
  }
);
TreeContent.displayName = "TreeContent";

export { Tree, TreeItem, TreeLabel, TreeContent };

