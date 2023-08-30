import React from 'react';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { FCC } from '@/types';

interface Props {}

const TokenDetailTable: FCC<Props> = (props) => {
  return (
    <Table className="min-w-full">
      <TableHeader className="w-full">
        <TableRow className="w-full border-b-[1px] border-b-[#B4B4B4] text-xs font-medium">
          <TableHead colSpan={2} className="text-foreground w-full pb-[5px] text-center text-xl font-normal">
            Token Detail
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-2/3 font-medium">Token Name</div>
            </div>
          </TableCell>
          <TableCell>My Narrative Token 1</TableCell>
        </TableRow>
        <TableRow className={cn('border-none')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-2/3 font-medium">Supply (Max token unit)</div>
            </div>
          </TableCell>
          <TableCell>12 Years</TableCell>
        </TableRow>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-2/3 font-medium">Supply (Current token unit)</div>
            </div>
          </TableCell>
          <TableCell>12 Years</TableCell>
        </TableRow>
        <TableRow className={cn('border-none')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-2/3 font-medium">Initial Unit Price</div>
            </div>
          </TableCell>
          <TableCell>USD 20</TableCell>
        </TableRow>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-2/3 font-medium">Token Type (Hedera HTS)</div>
            </div>
          </TableCell>
          <TableCell>Closed-End Token</TableCell>
        </TableRow>
        <TableRow className={cn('border-none')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-2/3 font-medium">Token ID</div>
            </div>
          </TableCell>
          <TableCell>USD 100</TableCell>
        </TableRow>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-2/3 font-medium">Token Contract</div>
            </div>
          </TableCell>
          <TableCell>Closed-End Token</TableCell>
        </TableRow>
        <TableRow className={cn('border-none')}>
          <TableCell>
            <div className="flex min-h-[20px] w-full justify-end">
              <div className="w-2/3 font-medium"></div>
            </div>
          </TableCell>
          <TableCell></TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default TokenDetailTable;
