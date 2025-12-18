import SasImage from '@components/SasImage';
import type { Moodboard } from '@ts/Moodboard';

import {
  ColorChip,
  DemoTag,
  FabricTag,
  MoodboardSection,
  MoodKeywordTag,
  PatternTag,
  SectionTitle,
  StyleTag,
} from './VisualComponents';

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
      ...(colorPalette?.primaryColors || []),
      ...(colorPalette?.dominantColors || []),
    ]),
  ];

  return (
    <div className='p-6'>
      {styleDirection && (
        <MoodboardSection className='rounded-2xl bg-linear-to-br from-[#5A4E48] to-[#4A403A] p-8 text-[#FDF8F3] shadow-lg'>
          <SectionTitle
            icon='🎯'
            title='Style Direction'
            className='border-white/20 text-[#FDF8F3]'
          />
          <div className='relative mt-2 rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm'>
            <span className='absolute -top-3 -left-2 font-serif text-6xl text-[#D4A88C]/40'>
              "
            </span>
            <p className='relative z-10 text-center font-serif text-xl leading-relaxed italic'>
              {styleDirection}
            </p>
            <span className='absolute -right-2 -bottom-10 font-serif text-6xl text-[#D4A88C]/40'>
              "
            </span>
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
              <ColorChip
                key={color}
                color={color}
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
      <div className='grid hidden gap-6 md:grid-cols-2'>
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
      <div className='hidden'>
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
      </div>

      {/* Target Market */}
      {targetMarket && (targetMarket.ageRange || targetMarket.demographics) && (
        <MoodboardSection className='rounded-2xl border border-[#E5DBCE] bg-[#FDF8F3] p-6'>
          <SectionTitle
            icon='👤'
            title='Target Market'
          />
          <div className='mb-4 grid gap-4 sm:grid-cols-2'>
            <div className='group relative overflow-hidden rounded-xl bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md'>
              <div className='absolute top-0 right-0 h-16 w-16 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4A88C]/10 transition-transform group-hover:scale-110' />
              <span className='mb-1 block text-[10px] font-bold tracking-widest text-[#A39A95] uppercase'>
                Age Range
              </span>
              <span className='block font-serif text-2xl text-[#5A4E48]'>
                {targetMarket.ageRange || 'N/A'}
              </span>
            </div>
            <div className='group relative overflow-hidden rounded-xl bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md'>
              <div className='absolute top-0 right-0 h-16 w-16 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4A88C]/10 transition-transform group-hover:scale-110' />
              <span className='mb-1 block text-[10px] font-bold tracking-widest text-[#A39A95] uppercase'>
                Positioning
              </span>
              <span className='block font-serif text-2xl text-[#5A4E48]'>
                {targetMarket.positioning || 'N/A'}
              </span>
            </div>
          </div>
          {targetMarket.demographics &&
            targetMarket.demographics.length > 0 && (
              <div className='rounded-xl bg-white p-5 shadow-sm'>
                <span className='mb-3 block text-[10px] font-bold tracking-widest text-[#A39A95] uppercase'>
                  Key Demographics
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
            <div className='mt-4 rounded-xl bg-white p-5 text-sm leading-relaxed text-[#5A4E48] shadow-sm'>
              <strong className='mb-1 block text-xs font-bold tracking-wider text-[#D4A88C] uppercase'>
                Lifestyle
              </strong>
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
      {aestheticSummary && (
        <MoodboardSection>
          <SectionTitle
            icon='💫'
            title='Aesthetic Overview'
          />
          <div className='rounded-xl border border-[#D4A88C]/20 bg-[#fffcf9] p-6 text-sm leading-relaxed text-[#5A4E48] shadow-sm'>
            <p className='font-medium opacity-90'>{aestheticSummary}</p>
          </div>
        </MoodboardSection>
      )}
    </div>
  );
};

export default MoodboardDisplay;
