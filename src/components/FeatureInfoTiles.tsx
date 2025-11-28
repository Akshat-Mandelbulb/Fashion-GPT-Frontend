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
  title: string;
  description: string;
}

const LIST: FeatureInfoTileProps[] = [
  {
    title: UPLOAD_IMAGES,
    description: UPLOAD_IMAGES_DESC,
  },
  {
    title: ASK_QUESTIONS,
    description: ASK_QUESTIONS_DESC,
  },
  {
    title: RECOMMENDATIONS,
    description: RECOMMENDATIONS_DESC,
  },
];

const InfoTile = ({ title, description }: FeatureInfoTileProps) => {
  return (
    <div className='border-surface-hover h-full rounded-lg border bg-white p-5 text-left transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(212,168,140,0.15)]'>
      <h3 className='text-ink mb-2 text-base font-semibold'>{title}</h3>
      <p className='text-ink-muted text-sm'>{description}</p>
    </div>
  );
};

const FeatureInfoTiles = () => {
  return (
    <div className='mt-8 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] items-stretch gap-4'>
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
