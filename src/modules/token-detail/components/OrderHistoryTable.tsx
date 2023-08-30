import React from 'react';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { FCC } from '@/types';

interface Props {}

const OrderHistoryTable: FCC<Props> = (props) => {
  return (
    <Table className="min-w-full">
      <TableHeader className="w-full">
        <TableRow className="w-full border-none text-xs">
          <TableHead colSpan={5} className="text-foreground w-full pb-[5px] text-xl">
            Order History
          </TableHead>
        </TableRow>
        <TableRow className="border-b-[1px] border-b-[#B4B4B4]">
          <TableHead>Date</TableHead>
          <TableHead>Quantity</TableHead>
          <TableHead>Purchase Price</TableHead>
          <TableHead>Current Value</TableHead>
          <TableHead>Brought Value</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>23 May 2023</TableCell>
          <TableCell>300</TableCell>
          <TableCell>$ 300</TableCell>
          <TableCell>100 USD</TableCell>
          <TableCell>164616651321654</TableCell>
        </TableRow>
        <TableRow className={cn('border-none')}>
          <TableCell>23 May 2023</TableCell>
          <TableCell>300</TableCell>
          <TableCell>$ 300</TableCell>
          <TableCell>100 USD</TableCell>
          <TableCell>164616651321654</TableCell>
        </TableRow>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>23 May 2023</TableCell>
          <TableCell>300</TableCell>
          <TableCell>$ 300</TableCell>
          <TableCell>100 USD</TableCell>
          <TableCell>164616651321654</TableCell>
        </TableRow>
        <TableRow className={cn('border-none')}>
          <TableCell>23 May 2023</TableCell>
          <TableCell>300</TableCell>
          <TableCell>$ 300</TableCell>
          <TableCell>100 USD</TableCell>
          <TableCell>164616651321654</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default OrderHistoryTable;
