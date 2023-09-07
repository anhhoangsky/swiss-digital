import React from 'react';

import { Button } from '@/components/ui/button';
import { Exit } from '@/icons';
import type { FCC } from '@/types';

interface Props {
  handleCloseModalDetail: () => void;
}

const NewsDetail: FCC<Props> = (props: Props) => {
  const { handleCloseModalDetail } = props;

  return (
    <>
      <div className="flex flex-row items-center justify-between p-5 shadow shadow-black/30">
        <div>
          <p className="text-base font-normal">Title of News</p>
          <p className="text-base font-normal">5min ago</p>
        </div>
        <Exit className="cursor-pointer" onClick={handleCloseModalDetail} />
      </div>
      <div className="w-[350px] p-5 text-right md:w-[550px] lg:w-[850px] 2xl:w-[1100px]">
        <p className="text-left text-sm">
          Nemo enim ipsam voluptatem quia voluptas sit aspernatur Nemo enim ipsam voluptatem quia voluptas sit
          aspernatur Nemo enim ipsam voluptatem quia voluptas sit aspernatur Nemo enim ipsam voluptatem quia voluptas
          sit aspernatur Nemo enim ipsam voluptatem quia voluptas sit aspernatur Nemo enim ipsam voluptatem quia
          voluptas sit aspernatur Nemo enim ipsam voluptatem quia voluptas sit aspernatur Nemo enim ipsam voluptatem
          quia voluptas sit aspernatur Nemo enim ipsam voluptatem quia voluptas sit aspernatur Nemo enim ipsam
          voluptatem quia voluptas sit aspernatur Nemo enim ipsam voluptatem quia voluptas sit aspernatur
        </p>
        <Button className="mt-[30px]" onClick={handleCloseModalDetail} type="button" variant="filled">
          Close
        </Button>
      </div>
    </>
  );
};

export default NewsDetail;
