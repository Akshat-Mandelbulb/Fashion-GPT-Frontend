import SasImage from '@components/SasImage';
import type { Moodboard } from '@ts/Moodboard';

import { ColorChip, MoodboardSection, SectionTitle } from './VisualComponents';
import type { ChatImage } from '@ts/Chat';

interface MoodboardDisplayProps {
  images: ChatImage[];
  moodboard: Moodboard;
}

const MoodboardDisplay = ({ images, moodboard }: MoodboardDisplayProps) => {
  const { colorPalette, aesthetics } = moodboard;

  const rawColors = [
    ...(colorPalette?.primaryColors || []),
    ...(colorPalette?.dominantColors || []),
  ];

  const allColors = rawColors.filter(
    (color, index, self) =>
      index === self.findIndex((c) => c.hex === color.hex),
  );

  return (
    <div className='p-3 lg:p-6'>
      {allColors.length > 0 && (
        <MoodboardSection>
          <SectionTitle
            icon='🎨'
            title='Color Palette'
          />
          <div className='flex flex-wrap gap-3'>
            {allColors.slice(0, 8).map((color) => (
              <ColorChip
                key={color.name}
                color={color}
              />
            ))}
          </div>
        </MoodboardSection>
      )}

      {images?.length > 0 && (
        <MoodboardSection>
          <SectionTitle
            icon='📸'
            title={`Visual Inspiration (${images.length})`}
          />
          <div className='grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:gap-4'>
            {images.slice(0, 12).map((img) => (
              <SasImage
                key={img.imageId}
                image={img}
                className='aspect-square h-full w-full lg:h-full lg:w-full'
                buttonClassName='aspect-square w-full h-full lg:w-full lg:h-full'
              />
            ))}
          </div>
        </MoodboardSection>
      )}

      {aesthetics && (
        <MoodboardSection last>
          <SectionTitle
            icon='💫'
            title='Aesthetic Overview'
          />
          <div className='border-brand/20 bg-canvas text-ink rounded-xl border p-6 text-sm leading-relaxed shadow-sm'>
            <p className='font-medium opacity-90'>{aesthetics}</p>
          </div>
        </MoodboardSection>
      )}
    </div>
  );
};

export default MoodboardDisplay;
