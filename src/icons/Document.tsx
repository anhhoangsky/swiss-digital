import * as React from 'react';

const Document = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <path
      d="m19.275 6.975-5.25-5.25A.68.68 0 0 0 13.5 1.5H6c-.825 0-1.5.675-1.5 1.5v18c0 .825.675 1.5 1.5 1.5h12c.825 0 1.5-.675 1.5-1.5V7.5a.68.68 0 0 0-.225-.525ZM13.5 3.3l4.2 4.2h-4.2V3.3ZM18 21H6V3h6v4.5c0 .825.675 1.5 1.5 1.5H18v12Z"
      fill="#585858"
    />
    <path d="M7.5 16.5h9V18h-9v-1.5Zm0-4.5h9v1.5h-9V12Z" fill="#585858" />
  </svg>
);
export default Document;
