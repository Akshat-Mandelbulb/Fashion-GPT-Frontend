import { memo } from 'react';
import { LABELS } from '@constants/labels';

import FeatureInfoTiles from './FeatureInfoTiles';

const { WELCOME_TO_FASH_NOVA_AI, YOUR_PERSONAL_FASHION_DESIGN_ASSISTANT } =
  LABELS;

const EmptyChatWindow = () => {
  return (
    <div className='mx-auto max-w-[800px] py-10 text-center'>
      <div className='mb-6 text-6xl'>👗</div>
      <h2 className='text-brand mb-3 font-serif text-4xl font-light tracking-wide'>
        {WELCOME_TO_FASH_NOVA_AI}
      </h2>
      <p className='text-ink-muted mb-10'>
        {YOUR_PERSONAL_FASHION_DESIGN_ASSISTANT}
      </p>

      <FeatureInfoTiles />
    </div>
  );
};

export default memo(EmptyChatWindow);
