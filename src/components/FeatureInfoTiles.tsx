import { LABELS } from '@constants/labels';

const {
  UPLOAD_IMAGES,
  UPLOAD_IMAGES_DESC,
  ASK_QUESTIONS,
  ASK_QUESTIONS_DESC,
  RECOMMENDATIONS,
  RECOMMENDATIONS_DESC,
} = LABELS;

interface FeatureInfoTileProps {
  emoji: string;
  title: string;
  description: string;
}

const LIST: FeatureInfoTileProps[] = [
  {
    emoji: '📸',
    title: UPLOAD_IMAGES,
    description: UPLOAD_IMAGES_DESC,
  },
  {
    emoji: '💬',
    title: ASK_QUESTIONS,
    description: ASK_QUESTIONS_DESC,
  },
  {
    emoji: '🎨',
    title: RECOMMENDATIONS,
    description: RECOMMENDATIONS_DESC,
  },
];

const InfoTile = ({ emoji, title, description }: FeatureInfoTileProps) => {
  return (
    <div className='border-brand/20 hover:border-brand/40 from-canvas to-sidebar flex h-full flex-row items-start justify-center gap-3 rounded-xl border bg-linear-to-b p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(212,168,140,0.25)] sm:flex-col sm:items-center'>
      <h1 className=''>{emoji}</h1>
      <div className='flex flex-col items-start justify-center gap-1 sm:items-center'>
        <h5 className='text-ink font-semibold'>{title}</h5>
        <p className='text-ink-muted text-left text-base sm:text-center'>
          {description}
        </p>
      </div>
    </div>
  );
};

const FeatureInfoTiles = () => {
  return (
    <div className='mt-8 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] items-stretch gap-4'>
      {LIST.map((card, idx) => (
        <InfoTile
          key={idx}
          {...card}
        />
      ))}
    </div>
  );
};

export default FeatureInfoTiles;
