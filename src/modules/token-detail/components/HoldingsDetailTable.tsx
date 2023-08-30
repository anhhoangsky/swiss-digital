import React from 'react';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { FCC } from '@/types';

interface Props {}

const HoldingsDetailTable: FCC<Props> = (props) => {
  return (
    <Table className="min-w-full">
      <TableHeader className="w-full">
        <TableRow className="w-full border-b-[1px] border-b-[#B4B4B4] text-xs font-medium">
          <TableHead colSpan={2} className="w-full pb-[5px] text-center text-xl font-normal text-[#138808]">
            Holdings Detail
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-1/2 font-medium">Quantity</div>
            </div>
          </TableCell>
          <TableCell>300 tokens</TableCell>
        </TableRow>
        <TableRow className={cn('border-none')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-1/2 font-medium">Market Price</div>
            </div>
          </TableCell>
          <TableCell>$ 300</TableCell>
        </TableRow>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-1/2 font-medium">Purchase Price</div>
            </div>
          </TableCell>
          <TableCell>$256</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default HoldingsDetailTable;
