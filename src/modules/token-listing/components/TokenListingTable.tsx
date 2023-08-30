import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import React from 'react';

import { CustomTable } from '@/components/layouts/components/CustomTable';
import type { FCC } from '@/types';

import tokenListingColumns from './TokenColumnHelper';

interface Props {}

const TokenListingTable: FCC<Props> = (props) => {
  const table = useReactTable({
    data: [
      {
        tokenName: 'The Hashgraph Association T1',
        maxTokenUnits: 2500000,
        currentTokenUnits: 1500000,
        initialUnitPrice: '100 USD',
        tokenID: 164616651321654,
      },
      {
        tokenName: 'The Hashgraph Association T1',
        maxTokenUnits: 2500000,
        currentTokenUnits: 1500000,
        initialUnitPrice: '100 USD',
        tokenID: 164616651321654,
      },
      {
        tokenName: 'The Hashgraph Association T1',
        maxTokenUnits: 2500000,
        currentTokenUnits: 1500000,
        initialUnitPrice: '100 USD',
        tokenID: 164616651321654,
      },
    ],
    columns: tokenListingColumns,
    getCoreRowModel: getCoreRowModel(),
  });

  return <CustomTable table={table} />;
};

export default TokenListingTable;
