import { zodResolver } from '@hookform/resolvers/zod';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

import { FormWrapper } from '@/components/ui/form';
import { DatePickerField } from '@/components/ui/FormField';
import { useCopy } from '@/hooks/useCopy';
import CopyActive from '@/icons/CopyActive';
import type { FCC } from '@/types';

import { paramTicks } from '../utils/constants';
import type { ValidationFilterFromSchema } from '../utils/type';
import { filterSchema } from '../utils/validate';
import TickForm from './TickForm';

interface Props {}

const FilterForm: FCC<Props> = (props: Props) => {
  const [paramTick, setParamTick] = useState('');
  const form = useForm<ValidationFilterFromSchema>({
    resolver: zodResolver(filterSchema),
  });
  const [copied, copy] = useCopy();

  const handleCopy = () => {
    copy('325863696466465');
  };

  const handleSubmit = () => {};

  const handleTickCheckBox = (param: string) => {
    setParamTick(param);
  };

  return (
    <div className="col-span-5 mt-5 w-[100%] rounded-sm shadow-md lg:col-span-4 lg:w-[20%]">
      <FormWrapper form={form} onSubmit={handleSubmit}>
        <div className="border-primary-foreground flex flex-row justify-between border-b-[2px] pb-[10px] pl-[20px] pt-[20px]">
          <p className="text-base">Orders Status</p>
          <div className="bg-success-light p-[5px]">
            <p className="text-success text-xs">Completed</p>
          </div>
        </div>
        <div className="border-primary-foreground flex flex-row items-center justify-between border-b-[2px] p-[10px]">
          <div>
            <p className="text-sm">Transaction ID:</p>
            <p className="text-sm">325863696466465</p>
          </div>
          <CopyActive className="cursor-pointer" onClick={handleCopy} />
        </div>
        <div className="p-[10px]] border-primary-foreground border-b-[2px] px-[20px] py-[10px]">
          <DatePickerField className="mb-[10px]" name="from" placeholder="From" control={form.control} />
          <DatePickerField name="to" placeholder="To" control={form.control} />
        </div>
        <div className="p-[10px]">
          {paramTicks.map((item) => {
            return <TickForm onClick={handleTickCheckBox} isTick={item === paramTick} title={item} />;
          })}
        </div>
      </FormWrapper>
    </div>
  );
};

export default FilterForm;
