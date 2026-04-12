"use client";

import { forwardRef, TableHTMLAttributes, ThHTMLAttributes, TdHTMLAttributes } from "react";
import { cn } from "../../shared/utils";

interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  children?: React.ReactNode;
}

export const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ className, ...props }, ref) => {
    return (
      <div className="w-full overflow-x-auto">
        <table
          ref={ref}
          className={cn("w-full caption-bottom text-sm", className)}
          {...props}
        />
      </div>
    );
  }
);

Table.displayName = "Table";

interface ThProps extends ThHTMLAttributes<HTMLTableCellElement> {
  children?: React.ReactNode;
}

export const Th = forwardRef<HTMLTableCellElement, ThProps>(
  ({ className, ...props }, ref) => {
    return (
      <th
        ref={ref}
        className={cn(
          "h-12 px-4 text-left align-middle font-medium text-zinc-500 [&:has([role=checkbox])]:pr-0",
          className
        )}
        {...props}
      />
    );
  }
);

Th.displayName = "Th";

interface TdProps extends TdHTMLAttributes<HTMLTableCellElement> {
  children?: React.ReactNode;
}

export const Td = forwardRef<HTMLTableCellElement, TdProps>(
  ({ className, ...props }, ref) => {
    return (
      <td
        ref={ref}
        className={cn(
          "p-4 align-middle [&:has([role=checkbox])]:pr-0",
          className
        )}
        {...props}
      />
    );
  }
);

Td.displayName = "Td";

export const Thead = forwardRef<HTMLTableSectionElement, TableHTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => {
    return <thead ref={ref} className={cn("[&_tr]:border-b", className)} {...props} />;
  }
);

Thead.displayName = "Thead";

export const Tbody = forwardRef<HTMLTableSectionElement, TableHTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => {
    return <tbody ref={ref} className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
  }
);

Tbody.displayName = "Tbody";

export const Tr = forwardRef<HTMLTableRowElement, TableHTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => {
    return (
      <tr
        ref={ref}
        className={cn(
          "border-b border-zinc-200 transition-colors hover:bg-zinc-50 data-[state=selected]:bg-zinc-100",
          className
        )}
        {...props}
      />
    );
  }
);

Tr.displayName = "Tr";