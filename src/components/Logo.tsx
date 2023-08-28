import type { ImageProps } from 'next/image';
import React from 'react';

interface Props extends Omit<ImageProps, 'alt' | 'src'> {}

const Logo = (props: Props) => {
  return <div className="flex h-11 w-28 items-center justify-center bg-slate-700 text-slate-50">LOGO</div>;
};

export default Logo;
