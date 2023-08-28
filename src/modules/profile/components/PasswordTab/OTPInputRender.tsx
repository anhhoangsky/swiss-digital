import React, { forwardRef } from 'react';

import { cn } from '@/lib/utils';

const OTPInputRender = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>((props, ref) => {
  return (
    <div className="border-input relative inset-0 mb-3 h-8 w-8 border-b-4 bg-gray-100 sm:h-16 sm:w-16">
      <input
        {...props}
        ref={ref}
        className={cn(
          'absolute mx-auto h-full w-full bg-transparent text-center outline-none focus:outline-none focus-visible:outline-none',
          props.className
        )}
      />
    </div>
  );
});

export default OTPInputRender;
