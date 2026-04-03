import React, { useRef, useEffect, ReactNode } from "react";

interface PopoverProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  children: ReactNode;
}

// Controlled Popover implementation (no Popper.js)
export function Popover({ open, setOpen, children }: PopoverProps) {
  return (
    <div style={{ display: 'inline-block', position: 'relative' }}>
      {React.Children.map(children, child =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<any>, { open, setOpen })
          : child
      )}
    </div>
  );
}

interface PopoverTriggerProps {
  children: React.ReactElement;
  open?: boolean;
  setOpen?: (open: boolean) => void;
}

export function PopoverTrigger({ children, open, setOpen }: PopoverTriggerProps) {
  const child = React.Children.only(children) as React.ReactElement<any>;
  return React.cloneElement(child, {
    onClick: (e: React.MouseEvent) => {
      if (setOpen) setOpen(!open);
      if (child.props.onClick) child.props.onClick(e);
    },
    'aria-haspopup': 'dialog',
    'aria-expanded': open,
    'data-popover-trigger': true,
  });
}

interface PopoverContentProps {
  children: ReactNode;
  open?: boolean;
  setOpen?: (open: boolean) => void;
  className?: string;
  style?: React.CSSProperties;
  position?: "top" | "bottom";
  [x: string]: any;
}

export function PopoverContent({ children, open, setOpen, className = "", style = {}, position = "bottom", ...props }: PopoverContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  // Close on Escape
  useEffect(() => {
    if (!open || !setOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && setOpen) setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, setOpen]);
  // Click outside to close
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (contentRef.current && !contentRef.current.contains(event.target as Node) && setOpen) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, setOpen]);
  if (!open) return null;
  return (
    <div
      ref={contentRef}
      className={className}
      style={{
        zIndex: 1000,
        minWidth: 240,
        background: 'white',
        borderRadius: 16,
        boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
        border: '1px solid #e5e7eb',
        padding: 16,
        position: 'absolute',
        left: 0,
        ...(position === 'top'
          ? { bottom: '100%', top: 'auto', marginBottom: 8, marginTop: 0 }
          : { top: '100%', marginTop: 8, marginBottom: 0 }),
        ...style
      }}
      tabIndex={-1}
      {...props}
    >
      {children}
    </div>
  );
} 