import React from 'react';
import type { Control, FieldPath, FieldPathValue, FieldValues } from 'react-hook-form';

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../form';
import type { InputProps } from '../input';
import { InputCardNumber } from '../input';

interface Props<T extends FieldValues = FieldValues> extends InputProps {
  control: Control<T>;
  name: FieldPath<T>;
  defaultValue?: FieldPathValue<T, FieldPath<T>>;
  label?: string;
  required?: boolean;
  showMessage?: boolean;
}

const NumberField = <T extends FieldValues>({
  control,
  defaultValue,
  label,
  required,
  showMessage = true,
  ...props
}: Props<T>) => {
  return (
    <FormField
      defaultValue={defaultValue}
      control={control}
      name={props.name}
      render={({ field }) => (
        <FormItem>
          {label && (
            <FormLabel className="flex">
              <p className="font-semibold">{label}</p>
              {required && <span className="text-red-500">*</span>}
            </FormLabel>
          )}
          <FormControl>
            <InputCardNumber {...field} {...props} />
          </FormControl>
          {showMessage && <FormMessage className="mt-1 text-xs" />}
        </FormItem>
      )}
    />
  );
};

export { NumberField };
