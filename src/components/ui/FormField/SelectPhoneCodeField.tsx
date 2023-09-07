import Image from 'next/image';
import React, { useMemo, useState } from 'react';
import type { Control, FieldPath, FieldPathValue, FieldValues } from 'react-hook-form';

import { debounce } from '@/hooks/useDebounce';
import { cn } from '@/lib/utils';

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select';

interface IData {
  label: string;
  value: string;
  image?: string;
  group?: string;
}

interface Props<T extends FieldValues = FieldValues> extends React.SelectHTMLAttributes<HTMLSelectElement> {
  control: Control<T>;
  name: FieldPath<T>;
  defaultValue?: FieldPathValue<T, FieldPath<T>>;
  label?: string;
  required?: boolean;
  data: IData[];
}

const BaseSelectPhoneCodeField = <T extends FieldValues>({
  name,
  defaultValue,
  control,
  label,
  required,
  data,
  ...props
}: Props<T>) => {
  const [searchValue, setSearchValue] = useState('');
  const handleSearch = debounce((value: string) => {
    setSearchValue(value);
  }, 800);

  const filterData = useMemo(() => {
    const lowerSearchValue = searchValue.toLowerCase();
    if (searchValue === '') return data;
    return data.filter((x) => x.value.toLowerCase().includes(lowerSearchValue));
  }, [data, searchValue]);

  return (
    <FormField
      defaultValue={defaultValue}
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <FormItem>
            {label && (
              <FormLabel>
                {label} {required && <span className="text-red-500">*</span>}
              </FormLabel>
            )}
            <Select
              onValueChange={field.onChange}
              defaultValue={field.value}
              onOpenChange={(open) => {
                if (!open) setSearchValue('');
              }}
            >
              <FormControl>
                <SelectTrigger className={cn('w-full', props.className)}>
                  <SelectValue placeholder={props.placeholder} />
                </SelectTrigger>
              </FormControl>

              <SelectContent>
                <div className="h-12" />
                {filterData.map((x) => (
                  <SelectItem key={x.value} value={x.value} className="flex items-center space-x-2">
                    <div className="flex items-center space-x-2">
                      {x.image && <Image src={x.image!} width={24} height={24} alt="" />}
                      <p>{x.label}</p>
                    </div>
                  </SelectItem>
                ))}
                <SelectItem value={'0'} disabled>
                  {filterData.length === 0 && <small>No Result Found</small>}
                </SelectItem>

                <input
                  type="text"
                  className="fixed top-0 z-30 h-11 w-full border-b p-4 outline-none"
                  placeholder="search..."
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </SelectContent>
            </Select>
            <FormMessage className="mt-1 text-xs" />
          </FormItem>
        );
      }}
    />
  );
};

const SelectPhoneCodeField = React.memo(BaseSelectPhoneCodeField) as typeof BaseSelectPhoneCodeField;

export { SelectPhoneCodeField };
