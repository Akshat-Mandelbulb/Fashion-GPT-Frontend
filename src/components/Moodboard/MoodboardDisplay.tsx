import type { Moodboard } from '@ts/Moodboard';

import {
  ColorSwatch,
  DemoTag,
  FabricTag,
  MoodboardSection,
  MoodKeywordTag,
  PatternTag,
  SectionTitle,
  StyleTag,
} from './VisualComponents';
import SasImage from '@components/SasImage';

interface MoodboardDisplayProps {
  moodboard: Moodboard;
}

const MoodboardDisplay = ({ moodboard }: MoodboardDisplayProps) => {
  const {
    styleDirection,
    colorPalette,
    moodKeywords,
    styleSummary,
    images,
    aestheticSummary,
    targetMarket,
  } = moodboard;

  // Colors
  const allColors = [
    ...new Set([
      ...(colorPalette?.dominantColors || []),
      ...(colorPalette?.primaryColors || []),
    ]),
  ];

  return (
    <div className='p-6'>
      {/* Style Direction */}
      {styleDirection && (
        <MoodboardSection className='rounded-2xl bg-linear-to-br from-[#5A4E48] to-[#7D6B60] p-6 text-[#FDF8F3]'>
          <SectionTitle
            icon='🎯'
            title='Style Direction'
            className='text-[#FDF8F3]'
          />
          <div className='rounded-xl border-l-4 border-[#D4A88C] bg-white/10 p-5'>
            <p className='font-serif text-lg leading-relaxed italic'>
              "{styleDirection}"
            </p>
          </div>
        </MoodboardSection>
      )}

      {/* Color Palette */}
      {allColors.length > 0 && (
        <MoodboardSection>
          <SectionTitle
            icon='🎨'
            title='Color Palette'
          />
          <div className='flex flex-wrap gap-3'>
            {allColors.slice(0, 8).map((color) => (
              <ColorSwatch
                key={color}
                color={color}
                size='lg'
              />
            ))}
          </div>
        </MoodboardSection>
      )}

      {/* Mood Keywords */}
      {moodKeywords && moodKeywords.length > 0 && (
        <MoodboardSection>
          <SectionTitle
            icon='✨'
            title='Mood & Aesthetic'
          />
          <div className='flex flex-wrap gap-2.5'>
            {moodKeywords.map((keyword) => (
              <MoodKeywordTag
                key={keyword}
                label={keyword}
              />
            ))}
          </div>
        </MoodboardSection>
      )}

      {/* Style & Fabrics Grid */}
      <div className='grid gap-6 md:grid-cols-2'>
        {/* Style Direction Tags */}
        {styleSummary?.dominantStyles?.length > 0 && (
          <MoodboardSection>
            <SectionTitle
              icon='✨'
              title='Style Characteristics'
            />
            <div className='flex flex-wrap gap-2'>
              {styleSummary.dominantStyles.slice(0, 5).map(([style]) => (
                <StyleTag
                  key={style}
                  label={style}
                  large
                />
              ))}
            </div>
          </MoodboardSection>
        )}

        {/* Fabrics */}
        {styleSummary?.fabrics?.length > 0 && (
          <MoodboardSection>
            <SectionTitle
              icon='🧵'
              title='Materials & Fabrics'
            />
            <div className='flex flex-wrap gap-2'>
              {styleSummary.fabrics.slice(0, 6).map(([fabric]) => (
                <FabricTag
                  key={fabric}
                  label={fabric}
                  large
                />
              ))}
            </div>
          </MoodboardSection>
        )}
      </div>

      {/* Patterns */}
      {styleSummary?.patterns?.length > 0 && (
        <MoodboardSection>
          <SectionTitle
            icon='🔷'
            title='Patterns & Details'
          />
          <div className='flex flex-wrap gap-2'>
            {styleSummary.patterns.slice(0, 5).map(([pattern]) => (
              <PatternTag
                key={pattern}
                label={pattern}
              />
            ))}
          </div>
        </MoodboardSection>
      )}

      {/* Target Market */}
      {targetMarket && (targetMarket.ageRange || targetMarket.demographics) && (
        <MoodboardSection className='rounded-2xl border border-[#E5DBCE] bg-linear-to-br from-[#FDF8F3] to-[#F5F0E8] p-6'>
          <SectionTitle
            icon='👤'
            title='Target Market'
          />
          <div className='mb-4 grid grid-cols-2 gap-4 sm:grid-cols-[auto_auto_1fr]'>
            <div className='rounded-xl bg-white p-4 text-center shadow-sm'>
              <span className='mb-2 block text-[11px] font-bold tracking-wider text-[#A39A95] uppercase'>
                Age Range
              </span>
              <span className='block text-lg font-semibold text-[#5A4E48]'>
                {targetMarket.ageRange || 'N/A'}
              </span>
            </div>
            <div className='rounded-xl bg-white p-4 text-center shadow-sm'>
              <span className='mb-2 block text-[11px] font-bold tracking-wider text-[#A39A95] uppercase'>
                Positioning
              </span>
              <span className='block text-lg font-semibold text-[#5A4E48]'>
                {targetMarket.positioning || 'N/A'}
              </span>
            </div>
          </div>
          {targetMarket.demographics &&
            targetMarket.demographics.length > 0 && (
              <div className='rounded-xl bg-white p-4 shadow-sm'>
                <span className='mb-2 block text-[11px] font-bold tracking-wider text-[#A39A95] uppercase'>
                  Demographics
                </span>
                <div className='flex flex-wrap gap-2'>
                  {targetMarket.demographics.map((demo) => (
                    <DemoTag
                      key={demo}
                      label={demo}
                    />
                  ))}
                </div>
              </div>
            )}
          {targetMarket.lifestyle && (
            <div className='mt-4 rounded-xl bg-white p-4 text-sm leading-relaxed text-[#5A4E48] shadow-sm'>
              <strong className='text-[#7D6B60]'>Lifestyle:</strong>{' '}
              {targetMarket.lifestyle}
            </div>
          )}
        </MoodboardSection>
      )}

      {/* Images */}
      {images?.length > 0 && (
        <MoodboardSection>
          <SectionTitle
            icon='📸'
            title={`Images (${images.length})`}
          />
          <div className='grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3'>
            {images.slice(0, 12).map((img) => (
              <div
                key={img.imageId}
                className='aspect-square overflow-hidden rounded-lg bg-gray-100'
              >
                {img.originalUrl ? (
                  <SasImage image={img} />
                ) : (
                  <div className='flex h-full w-full items-center justify-center text-gray-300'>
                    <span className='text-2xl'>📷</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </MoodboardSection>
      )}

      {/* Aesthetic Summary */}
      {aestheticSummary && (
        <MoodboardSection>
          <SectionTitle
            icon='💫'
            title='Aesthetic Overview'
          />
          <div className='rounded-xl border border-[#E5DBCE] bg-linear-to-br from-[#FDF8F3] to-[#F5F0E8] p-5 text-sm leading-relaxed text-[#5A4E48]'>
            {aestheticSummary}
          </div>
        </MoodboardSection>
      )}
    </div>
  );
};

export default MoodboardDisplay;
