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

  // Colors
  const allColors = [
    ...new Set([
      ...(colorPalette?.primaryColors || []),
      ...(colorPalette?.dominantColors || []),
    ]),
  ];

  return (
    <div className='p-6'>
      {/* Color Palette */}
      {allColors.length > 0 && (
        <MoodboardSection>
          <SectionTitle
            icon='🎨'
            title='Color Palette'
          />
          <div className='flex flex-wrap gap-3'>
            {allColors.slice(0, 8).map((color) => (
              <ColorChip
                key={color}
                color={color}
              />
            ))}
          </div>
        </MoodboardSection>
      )}

      {/* Images */}
      {images?.length > 0 && (
        <MoodboardSection>
          <SectionTitle
            icon='📸'
            title={`Visual Inspiration (${images.length})`}
          />
          <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4'>
            {images.slice(0, 12).map((img) => (
              <SasImage
                key={img.imageId}
                image={img}
              />
            ))}
          </div>
        </MoodboardSection>
      )}

      {/* Aesthetic Summary */}
      {aesthetics && (
        <MoodboardSection>
          <SectionTitle
            icon='💫'
            title='Aesthetic Overview'
          />
          <div className='rounded-xl border border-[#D4A88C]/20 bg-[#fffcf9] p-6 text-sm leading-relaxed text-[#5A4E48] shadow-sm'>
            <p className='font-medium opacity-90'>{aesthetics}</p>
          </div>
        </MoodboardSection>
      )}
    </div>
  );
};

export default MoodboardDisplay;
