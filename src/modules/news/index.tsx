import React, { useState } from 'react';

import ModalWrapper from '@/components/ModalWrapper';
import type { FCC } from '@/types';

import ItemNews from './components/ItemNews';
import NewsDetail from './components/NewsDetail';
import { listNews } from './mock';

interface Props {}

const NewsPage: FCC<Props> = (props: Props) => {
  const [openModalDetail, setOpenModalDetal] = useState(false);

  const handleOpenModalDetail = () => {
    setOpenModalDetal(true);
  };

  const handleCloseModalDetail = () => {
    setOpenModalDetal(false);
  };

  return (
    <div className="pt-5">
      <p className="text-xl">News</p>
      <div className="col-span-5 mt-5 rounded-sm shadow-md lg:col-span-4">
        {listNews.map((item, index) => {
          const { time = '', title = '', content = '' } = item;
          return <ItemNews onClick={handleOpenModalDetail} time={time} title={title} content={content} index={index} />;
        })}
      </div>
      {openModalDetail && (
        <ModalWrapper>
          <NewsDetail handleCloseModalDetail={handleCloseModalDetail} />
        </ModalWrapper>
      )}
    </div>
  );
};

export default NewsPage;
