import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import ModalWrapper from '@/components/ModalWrapper';
import { Button } from '@/components/ui/button';
import { FormWrapper } from '@/components/ui/form';
import { CheckboxField, TextField } from '@/components/ui/FormField';
import { NumberField } from '@/components/ui/FormField/NumberField';
import MasterCard from '@/icons/MasterCard';
import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

interface Props {
  onClose: () => void;
}

const schema = z.object({
  cardNumber: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Card number is required field' };
      },
    })
    .min(1, 'Card number is required field'),
  cardExpiry: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Card expiry is required field' };
      },
    })
    .min(1, 'Card expiry is required field'),
  cardCvc: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Card cvc is required field' };
      },
    })
    .min(1, 'Card cvc is required field'),
  cardHolderName: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Card holder name is required field' };
      },
    })
    .min(1, 'Card holder name is required field'),
  isDefault: z.boolean().default(false),
});

type ValidationSchema = z.infer<typeof schema>;

const AddCardModal: FCC<Props> = ({ onClose }) => {
  const { addCreditCard } = useTokenPaymentStore();
  const form = useForm<ValidationSchema>({
    defaultValues: {},
    resolver: zodResolver(schema),
  });
  const handleSubmit: SubmitHandler<ValidationSchema> = (data: ValidationSchema) => {
    form.reset();
    console.log(data);
    addCreditCard(data);
    onClose();
  };
  return (
    <ModalWrapper>
      <div className="min-w-[565px] p-5">
        <h2 className="mb-2 text-2xl">Add Credit Card</h2>
        <FormWrapper form={form} onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-3 pr-12">
            <div className="col-span-2">
              <TextField control={form.control} placeholder="Card Holder Name" name="cardHolderName" />
            </div>
            <div className="col-span-2">
              <div className="relative">
                <NumberField control={form.control} placeholder="Card Number" name="cardNumber" />
                <div className="absolute right-2 top-4">
                  <MasterCard />
                </div>
              </div>
            </div>
            <div className="mt-1">
              <NumberField format="##/##" control={form.control} placeholder="Expiry Date" name="cardExpiry" />
            </div>
            <div className="mt-1">
              <TextField control={form.control} placeholder="CVC" name="cardCvc"></TextField>
            </div>
          </div>
          <div>
            <CheckboxField control={form.control} label="Make this my default credit card." name="isDefault" />
          </div>
          <div className="mt-5 flex w-full justify-between">
            <Button variant="outline" onClick={() => onClose()}>
              Cancel
            </Button>
            <Button type="submit" variant="filled">
              Save
            </Button>
          </div>
        </FormWrapper>
      </div>
    </ModalWrapper>
  );
};

export default AddCardModal;
