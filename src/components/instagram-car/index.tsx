
import { FaInstagram } from 'react-icons/fa';
import { MdOpenInNew } from 'react-icons/md';

const instagramAccounts = [
  {
    name: 'Waterloo Baja SAE',
    description: 'Student Design Team',
    username: 'ACCOUNT_USERNAME',
    imageUrl: '/gitportfolio/BajaInstagram.jpg',
  },
  {
    name: 'Waterloo Engineering',
    description: 'University Community',
    username: 'ACCOUNT_USERNAME',
    imageUrl: '/gitportfolio/EngineeringInstagram.jpg',
  },
];

const InstagramCard = () => {
  return (
    <div className="col-span-1 lg:col-span-2">
      <div className="card bg-base-200 shadow-xl border border-base-300">
        <div className="card-body p-8">

          {/* Section heading */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl">
              <FaInstagram className="text-2xl" />
            </div>

            <h3 className="text-lg font-bold text-base-content">
              Instagram Highlights
            </h3>
          </div>

          {/* Instagram cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {instagramAccounts.map((account) => (
              <a
                key={account.username}
                href={`https://www.instagram.com/${account.username}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="card bg-base-100 shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-4">

                  {/* Post image */}
                  <img
                    src={account.imageUrl}
                    alt={account.name}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover rounded-md"
                  />

                  {/* Account information */}
                  <h2 className="text-lg font-bold text-base-content mt-3">
                    {account.name}
                  </h2>

                  <p className="text-sm text-base-content/70">
                    @{account.username}
                  </p>

                  <p className="text-sm mt-2">
                    {account.description}
                  </p>

                  {/* Instagram link */}
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm font-medium">
                      View Instagram
                    </span>

                    <MdOpenInNew className="text-lg" />
                  </div>

                </div>
              </a>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default InstagramCard;
