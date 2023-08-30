import type { ColumnDef } from '@tanstack/react-table';
import { createColumnHelper } from '@tanstack/react-table';
import Link from 'next/link';

import { ArrowSort } from '@/icons';

interface IColumn {
  tokenName: string;
  unitOwn: number;
  purchaseDate: string;
  currentValue: string;
  broughtValue: number;
}

const columnHelper = createColumnHelper<IColumn>();

const portfolioColumns: ColumnDef<IColumn, number | string | any>[] = [
  columnHelper.accessor((row) => row.tokenName, {
    id: 'tokenName',
    cell: (info) => (
      <Link href="/token-detail" legacyBehavior passHref>
        <div className="text-foreground cursor-pointer text-base font-medium">{info.getValue()}</div>
      </Link>
    ),
    header: () => <span>Token Name</span>,
  }),
  columnHelper.accessor((row) => row.unitOwn, {
    id: 'unitOwn',
    cell: (info) => <div className="text-center text-sm">{info.getValue()}</div>,
    header: () => (
      <div className="flex items-center justify-center gap-1">
        Unit Own <ArrowSort className="cursor-pointer" />
      </div>
    ),
  }),
  columnHelper.accessor((row) => row.purchaseDate, {
    id: 'purchaseDate',
    cell: (info) => <div className="text-center text-sm">{info.getValue()}</div>,
    header: () => (
      <div className="flex items-center justify-center gap-1">
        Unit Own <ArrowSort className="cursor-pointer" />
      </div>
    ),
  }),
  columnHelper.accessor((row) => row.currentValue, {
    id: 'currentValue',
    cell: (info) => <div className="text-center text-sm">{info.getValue()}</div>,
    header: () => (
      <div className="flex items-center justify-center gap-1">
        Current Value <ArrowSort className="cursor-pointer" />
      </div>
    ),
  }),
  columnHelper.accessor((row) => row.broughtValue, {
    id: 'broughtValue',
    cell: (info) => <div className="text-center text-sm">{info.getValue()}</div>,
    header: () => (
      <div className="flex items-center justify-center gap-1">
        Brought Value <ArrowSort className="cursor-pointer" />
      </div>
    ),
  }),
];

export default portfolioColumns;
