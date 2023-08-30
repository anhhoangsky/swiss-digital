import type { RowData, Table as TTable } from '@tanstack/react-table';
import { flexRender } from '@tanstack/react-table';
import React, { useEffect, useState } from 'react';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

type Props<T extends RowData> = {
  table: TTable<T>;
};

export function CustomTable<T extends RowData>({ table }: Props<T>) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted ? (
    <Table className="min-w-full">
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id} className="border-b-[1px] border-b-[#B4B4B4] text-xs font-medium">
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id} className="pb-[5px]">
                {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>

      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow key={row.id} className={cn('border-none', { 'bg-[#00A7E114]': row.index % 2 === 0 })}>
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ) : null;
}
