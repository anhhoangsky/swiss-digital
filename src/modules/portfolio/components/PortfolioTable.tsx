import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import React from 'react';

import { CustomTable } from '@/components/layouts/components/CustomTable';
import type { FCC } from '@/types';

import portfolioColumns from './PortfolioColumnHelper';

interface Props {}

const PortfolioTable: FCC<Props> = (props) => {
  const table = useReactTable({
    data: [
      {
        tokenName: 'The Hashgraph Association T1',
        unitOwn: 2500000,
        purchaseDate: 'May 12, 2023',
        currentValue: '100 USD',
        broughtValue: 164616651321654,
      },
      {
        tokenName: 'The Hashgraph Token T3a',
        unitOwn: 1500000,
        purchaseDate: 'May 12, 2023',
        currentValue: '20 USD',
        broughtValue: 651653135465131,
      },
      {
        tokenName: 'The Hashgraph Gjdvdlxl',
        unitOwn: 2500000,
        purchaseDate: 'May 12, 2023',
        currentValue: '1200 USD',
        broughtValue: 36415656151516,
      },
      {
        tokenName: 'The Hashgraph Hkdvlsd',
        unitOwn: 2500000,
        purchaseDate: 'May 12, 2023',
        currentValue: '700 USD',
        broughtValue: 164616651321654,
      },
      {
        tokenName: 'Yhtzvvsdlkvdflkdflvhflc',
        unitOwn: 2500000,
        purchaseDate: 'May 12, 2023',
        currentValue: '1000 USD',
        broughtValue: 164616651321654,
      },
      {
        tokenName: 'Jhfjsjdnkjvhdhvjbkj',
        unitOwn: 2500000,
        purchaseDate: 'May 12, 2023',
        currentValue: '1200 USD',
        broughtValue: 164616651321654,
      },
      {
        tokenName: 'Jhfjsjdnkjvhdhvjbkj',
        unitOwn: 2500000,
        purchaseDate: 'May 12, 2023',
        currentValue: '1200 USD',
        broughtValue: 164616651321654,
      },
      {
        tokenName: 'Jhfjsjdnkjvhdhvjbkj',
        unitOwn: 2500000,
        purchaseDate: 'May 12, 2023',
        currentValue: '1200 USD',
        broughtValue: 164616651321654,
      },
      {
        tokenName: 'Jhfjsjdnkjvhdhvjbkj',
        unitOwn: 2500000,
        purchaseDate: 'May 12, 2023',
        currentValue: '1200 USD',
        broughtValue: 164616651321654,
      },
    ],
    columns: portfolioColumns,
    getCoreRowModel: getCoreRowModel(),
  });

  return <CustomTable table={table} />;
};

export default PortfolioTable;
