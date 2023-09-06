import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { FormWrapper } from '@/components/ui/form';
import { SelectField } from '@/components/ui/FormField';
import { Separator } from '@/components/ui/separator';
import type { FCC } from '@/types';

import StepWrapper from '../CreditCard/StepWrapper';
import ActionWallet from './ActionOnlineBanking';
import ItemDetail from './ItemDetail';

interface Props {}

const schema = z.object({
  bank: z.string(),
});

type ValidationSchema = z.infer<typeof schema>;

const OnlineBankingTab: FCC<Props> = () => {
  const form = useForm<ValidationSchema>({
    defaultValues: { bank: 'Select Bank' },
    resolver: zodResolver(schema),
  });
  return (
    <>
      <StepWrapper>
        <FormWrapper form={form} onSubmit={() => {}}>
          <div className="mx-auto max-w-[508px]">
            <div className="mt-2 flex w-full flex-wrap gap-5 md:flex-nowrap">
              <div className="w-full">
                <SelectField
                  name="bank"
                  placeholder="Select Bank"
                  control={form.control}
                  data={[{ value: 'Select Bank', label: 'Select Bank' }]}
                />
              </div>
            </div>
          </div>
          <div className="container mt-5 max-w-[508px] rounded-sm px-5 py-5 shadow-md">
            <h1 className="my-5 text-center text-2xl">Purchase Detail</h1>
            <ItemDetail label="Currency conversion" value="1 BTC = 29,204.60 USD" />
            <ItemDetail label="Token Price" value="1.29 BTC/Token" />
            <ItemDetail label="Token Quantity" value="20" />
            <ItemDetail label="Token Amount" value="$ 753,478.68 (25.8 BTC)" />
            <ItemDetail label="Brokerage Fee (0.05%)" value="$ 376.73 (0.0129 BTC)" />
            <Separator className="mb-3" />
            <ItemDetail amountItem label="Amount to pay" value="$ 753,855.41 (25.8129 BTC )" />
          </div>
          <p className="mt-5 text-center text-sm">We’ll redirect to your bank website to authorize payment.</p>
        </FormWrapper>
      </StepWrapper>
      <ActionWallet />
    </>
  );
};

export default OnlineBankingTab;
