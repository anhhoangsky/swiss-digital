import React, { useState } from 'react';
import type { Control, FieldPath, FieldPathValue, FieldValues } from 'react-hook-form';

import { Eye } from '@/icons';

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../form';
import type { InputProps } from '../input';
import { Input } from '../input';

interface Props<T extends FieldValues = FieldValues> extends InputProps {
  control: Control<T>;
  name: FieldPath<T>;
  defaultValue?: FieldPathValue<T, FieldPath<T>>;
  label?: string;
  required?: boolean;
  showMessage?: boolean;
}

const PasswordField = <T extends FieldValues>({
  className,
  control,
  defaultValue,
  label,
  required,
  showMessage = true,
  ...props
}: Props<T>) => {
  const [checked, setChecked] = useState(false);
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
            <div className="relative">
              <Input {...field} {...props} type={checked ? 'text' : 'password'} />
              <Eye
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                onClick={() => setChecked(!checked)}
                checked={checked}
              />
            </div>
          </FormControl>
          {showMessage && <FormMessage className="mt-1 text-xs" />}
        </FormItem>
      )}
    />
  );
};

export { PasswordField };
