import { memo } from 'react';
import { LABELS } from '@constants/labels';

import FeatureInfoTiles from './FeatureInfoTiles';

const { WELCOME_TO_FASH_NOVA_AI, YOUR_PERSONAL_FASHION_DESIGN_ASSISTANT } =
  LABELS;

const EmptyChatWindow = () => {
  return (
    <div className='w-full max-w-[1000px] py-10 text-center'>
      <h1>👗</h1>
      <h3 className='text-brand font-serif tracking-wide'>
        {WELCOME_TO_FASH_NOVA_AI}
      </h3>
      <p className='text-ink-muted mb-10'>
        {YOUR_PERSONAL_FASHION_DESIGN_ASSISTANT}
      </p>

      <FeatureInfoTiles />
    </div>
  );
};

export default memo(EmptyChatWindow);
