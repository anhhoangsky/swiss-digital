import type { ReactNode } from 'react';
import React from 'react';

interface ModalProps {
  children: ReactNode;
}

function ModalWrapper({ children }: ModalProps) {
  return (
    <div className="modal fixed inset-0 z-10 flex items-center justify-center bg-black bg-opacity-50">
      <div className="rounded bg-slate-50 bg-white text-gray-700 shadow-lg">{children}</div>
    </div>
  );
}

export default ModalWrapper;
