import React from 'react';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { FCC } from '@/types';

interface Props {}

const InvestmentDetailsTable: FCC<Props> = (props) => {
  return (
    <Table className="min-w-full">
      <TableHeader className="w-full">
        <TableRow className="w-full border-b-[1px] border-b-[#B4B4B4] text-xs font-medium">
          <TableHead colSpan={2} className="text-foreground w-full pb-[5px] text-center text-xl font-normal">
            Investment Details
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-1/2 min-w-[196px] font-medium">Investment Type</div>
            </div>
          </TableCell>
          <TableCell>20/20/60</TableCell>
        </TableRow>
        <TableRow className={cn('border-none')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-1/2 min-w-[196px] font-medium">Token Currency</div>
            </div>
          </TableCell>
          <TableCell>USD</TableCell>
        </TableRow>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-1/2 min-w-[196px] font-medium">Share Class</div>
            </div>
          </TableCell>
          <TableCell>One Type</TableCell>
        </TableRow>
        <TableRow className={cn('border-none')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-1/2 min-w-[196px] font-medium">Token Unit Issuer</div>
            </div>
          </TableCell>
          <TableCell>The Hashgraph Association</TableCell>
        </TableRow>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-1/2 min-w-[196px] font-medium">Token Manager</div>
            </div>
          </TableCell>
          <TableCell>Bendura Token Mgmt AG</TableCell>
        </TableRow>
        <TableRow className={cn('border-none')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-1/2 min-w-[196px] font-medium">Custodian Bank</div>
            </div>
          </TableCell>
          <TableCell>VP Bank AG</TableCell>
        </TableRow>
        <TableRow className={cn('border-none', 'bg-[#00A7E114]')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-1/2 min-w-[196px] font-medium">Jurisdiction</div>
            </div>
          </TableCell>
          <TableCell>Liechtenstein</TableCell>
        </TableRow>
        <TableRow className={cn('border-none')}>
          <TableCell>
            <div className="flex w-full justify-end">
              <div className="w-1/2 min-w-[196px] font-medium">Token Auditor</div>
            </div>
          </TableCell>
          <TableCell>BDO AG</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default InvestmentDetailsTable;
