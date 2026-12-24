
import LazyImage from '../lazy-image';
import { FaInstagram } from 'react-icons/fa';
import { MdOpenInNew } from 'react-icons/md';
import { SanitizedBlog } from '../../interfaces/sanitized-config';
import { ga, skeleton } from '../../utils';

const instagramAccounts = [
  {
    name: 'Waterloo Baja SAE',
    username: 'waterloobaja',
    description: 'University of Waterloo off-roading buggy student design team.',
    imageUrl: '/gitportfolio/BajaInstagram.JPG',
  },
  {
    name: 'LivinStudios Pottery',
    username: 'livinstudios',
    description: 'Independently operated small pottery business.',
    imageUrl: '/gitportfolio/LivinstudiosInstagram.jpg',
  },
];

const InstagramCard = ({
  loading,
  blog,
  googleAnalyticsId,
}: {
  loading: boolean;
  blog: SanitizedBlog;
  googleAnalyticsId?: string;
}) => {
  const accounts = instagramAccounts.slice(0, blog.limit);

  const renderSkeleton = () => {
    return accounts.map((_, index) => (
      <div
        className="card shadow-md card-sm bg-base-100"
        key={index}
      >
        <div className="p-4 flex flex-col md:flex-row items-center gap-4">
          <div className="w-full md:w-48 aspect-[4/3] shrink-0 rounded-md overflow-hidden">
            {skeleton({
              widthCls: 'w-full',
              heightCls: 'h-full',
              shape: '',
            })}
          </div>

          <div className="w-full">
            {skeleton({
              widthCls: 'w-40',
              heightCls: 'h-6',
              className: 'mb-2',
            })}

            {skeleton({
              widthCls: 'w-full',
              heightCls: 'h-4',
            })}
          </div>
        </div>
      </div>
    ));
  };

  const renderAccounts = () => {
    return accounts.map((account) => (
      <a
        key={account.username}
        href={`https://www.instagram.com/${account.username}/`}
        target="_blank"
        rel="noopener noreferrer"
        className="card shadow-md card-sm bg-base-100 cursor-pointer hover:shadow-lg transition-shadow"
        onClick={() => {
          try {
            if (googleAnalyticsId) {
              ga.event('Click Instagram Account', {
                account: account.username,
              });
            }
          } catch (error) {
            console.error(error);
          }
        }}
      >
        <div className="p-4 flex flex-col md:flex-row items-center gap-4">

          {/* Instagram photograph */}
          <div className="w-full md:w-48 aspect-[4/3] shrink-0 rounded-md overflow-hidden [&_img]:w-full [&_img]:h-full [&_img]:object-cover">
            <LazyImage
              src={account.imageUrl}
              alt={account.name}
              placeholder={skeleton({
                widthCls: 'w-full',
                heightCls: 'h-full',
                shape: '',
              })}
            />
          </div>

          {/* Account information */}
          <div className="w-full text-center md:text-left">

            <h2 className="text-lg font-bold text-base-content">
              {account.name}
            </h2>

            <p className="text-base-content/60 text-xs mt-1">
              @{account.username}
            </p>

            <p className="mt-3 text-base-content text-sm">
              {account.description}
            </p>

            <div className="mt-4 flex items-center justify-center md:justify-start gap-2">
              <FaInstagram className="text-primary text-lg" />

              <span className="text-sm font-medium text-base-content">
                View Instagram
              </span>

              <MdOpenInNew className="text-base-content/60" />
            </div>

          </div>
        </div>
      </a>
    ));
  };

  return (
    <div className="col-span-1 lg:col-span-2">
      <div className="card bg-base-200 shadow-xl border border-base-300">
        <div className="card-body p-8">

          {/* Section header */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl">
              <FaInstagram className="text-2xl" />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-base sm:text-lg font-bold text-base-content">
                Instagram Highlights
              </h3>

              <div className="text-base-content/60 text-xs sm:text-sm mt-1">
                Projects I document on Instagram
              </div>
            </div>
          </div>

          {/* Instagram account cards */}
          <div className="grid grid-cols-1 gap-6">
            {loading ? renderSkeleton() : renderAccounts()}
          </div>

        </div>
      </div>
    </div>
  );
};

export default InstagramCard;
