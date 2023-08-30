import type { ColumnDef } from '@tanstack/react-table';
import { createColumnHelper } from '@tanstack/react-table';
import Link from 'next/link';

import { ArrowSort } from '@/icons';

interface IColumn {
  tokenName: string;
  maxTokenUnits: number;
  currentTokenUnits: number;
  initialUnitPrice: string;
  tokenID: number;
}

const columnHelper = createColumnHelper<IColumn>();

const tokenListingColumns: ColumnDef<IColumn, number | string | any>[] = [
  columnHelper.accessor((row) => row.tokenName, {
    id: 'tokenName',
    cell: (info) => (
      <Link href="/token-detail" legacyBehavior passHref>
        <div className="text-foreground cursor-pointer text-base font-medium">{info.getValue()}</div>
      </Link>
    ),
    header: () => <span>Token Name</span>,
  }),
  columnHelper.accessor((row) => row.maxTokenUnits, {
    id: 'maxTokenUnits',
    cell: (info) => <div className="text-center text-sm">{info.getValue()}</div>,
    header: () => (
      <div className="flex items-center justify-center gap-1">
        <div className="flex flex-col items-center">
          <p>Supply</p>
          <p className="text-primary">(Max token units)</p>
        </div>
        <ArrowSort className="cursor-pointer" />
      </div>
    ),
  }),
  columnHelper.accessor((row) => row.currentTokenUnits, {
    id: 'currentTokenUnits',
    cell: (info) => <div className="text-center text-sm">{info.getValue()}</div>,
    header: () => (
      <div className="flex items-center justify-center gap-1">
        <div className="flex flex-col items-center">
          <p>Supply</p>
          <p className="text-primary">(Current Token Units)</p>
        </div>
        <ArrowSort className="cursor-pointer" />
      </div>
    ),
  }),
  columnHelper.accessor((row) => row.initialUnitPrice, {
    id: 'initialUnitPrice',
    cell: (info) => <div className="text-center text-sm">{info.getValue()}</div>,
    header: () => (
      <div className="flex items-center justify-center gap-1">
        Initial Unit Price <ArrowSort className="cursor-pointer" />
      </div>
    ),
  }),
  columnHelper.accessor((row) => row.tokenID, {
    id: 'tokenID',
    cell: (info) => <div className="text-center text-sm">{info.getValue()}</div>,
    header: () => <div className="flex items-center justify-center gap-1">Token ID</div>,
  }),
];

export default tokenListingColumns;
