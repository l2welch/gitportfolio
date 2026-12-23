
import { Fragment, useState } from 'react';
import { ArtProjectModal } from '../project-page';
import LazyImage from '../lazy-image';
import { MdEngineering, MdStarOutline } from 'react-icons/md';
import { ga, skeleton } from '../../utils';
import { SanitizedExternalProject } from '../../interfaces/sanitized-config';

const ExternalProjectCard = ({
  externalProjects,
  header,
  loading,
  googleAnalyticId,
}: {
  externalProjects: SanitizedExternalProject[];
  header: string;
  loading: boolean;
  googleAnalyticId?: string;
}) => {

  const [selectedArt, setSelectedArt] =
  useState<SanitizedExternalProject | null>(null);
  
  const designProjects = externalProjects.filter(
    (item) => item.category !== 'art',
  );

  const artHighlights = externalProjects.filter(
    (item) => item.category === 'art',
  );

  const renderSkeleton = (projects: SanitizedExternalProject[]) => {
    return projects.map((_, index) => (
      <div className="card shadow-md card-sm bg-base-100" key={index}>
        <div className="p-4 h-full w-full flex flex-col">
          <h2>
            {skeleton({
              widthCls: 'w-32',
              heightCls: 'h-8',
              className: 'mb-2 mx-auto',
            })}
          </h2>

          <div className="w-full aspect-video rounded-md overflow-hidden">
            {skeleton({
              widthCls: 'w-full',
              heightCls: 'h-full',
              shape: '',
            })}
          </div>

          <div className="mt-2">
            {skeleton({
              widthCls: 'w-full',
              heightCls: 'h-4',
              className: 'mx-auto',
            })}
          </div>

          <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
            {[0, 1, 2].map((index) => (
              <Fragment key={index}>
                {skeleton({
                  widthCls: 'w-16',
                  heightCls: 'h-6',
                  shape: 'rounded-md',
                })}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    ));
  };

  const renderExternalProjects = (
    projects: SanitizedExternalProject[],
  ) => {
    return projects.map((item, index) => (
      <a
        className="card shadow-md card-sm bg-base-100 cursor-pointer"
        key={index}
        href={
          item.category === 'art'
            ? item.link || '#'
            : item.slug
              ? `${import.meta.env.BASE_URL}?project=${encodeURIComponent(item.slug)}`
              : item.link
        }
        aria-haspopup={
          item.category === 'art' ? 'dialog' : undefined
        }
        onClick={(e) => {
          if (item.category === 'art') {
            e.preventDefault();
            setSelectedArt(item);
          }
      
          try {
            if (googleAnalyticId) {
              ga.event('Click External Project', {
                post: item.title,
              });
            }
          } catch (error) {
            console.error(error);
          }
        }}
      >
        <div className="p-4 h-full w-full flex flex-col">

          {/* Title */}
          <h2 className="text-xl font-bold text-center text-base-content mb-2">
            {item.title}
          </h2>

          {/* Image */}
          {item.imageUrl && (
            <div className="w-full aspect-video rounded-md overflow-hidden [&_img]:w-full [&_img]:h-full [&_img]:object-cover">
              <LazyImage
                src={item.imageUrl}
                alt={item.title}
                placeholder={skeleton({
                  widthCls: 'w-full',
                  heightCls: 'h-full',
                  shape: '',
                })}
              />
            </div>
          )}

          {/* Description */}
          <p className="mt-2 text-base-content text-sm text-justify">
            {item.description}
          </p>

          {/* Skill tags */}
          {item.skills && item.skills.length > 0 && (
            <div className="mt-auto pt-4 flex flex-wrap justify-start gap-1.5">
              {item.skills.map((skill, skillIndex) => (
                <span
                  key={skillIndex}
                  className="bg-primary text-primary-content text-[11px] font-medium px-2 py-0.5 rounded-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

        </div>
      </a>
    ));
  };

  const renderSection = (
    sectionHeader: string,
    projects: SanitizedExternalProject[],
    isArt: boolean,
  ) => {
    if (projects.length === 0) return null;

    return (
      <div className="col-span-1 lg:col-span-2">
        <div className="card bg-base-200 shadow-xl border border-base-300">
          <div className="card-body p-8">

            {/* Section header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div className="flex items-center space-x-3">

                {loading ? (
                  skeleton({
                    widthCls: 'w-12',
                    heightCls: 'h-12',
                    className: 'rounded-xl',
                  })
                ) : (
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl">
                    {isArt ? (
                      <MdStarOutline className="text-2xl" />
                    ) : (
                      <MdEngineering className="text-2xl" />
                    )}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-base-content truncate">
                    {loading
                      ? skeleton({ widthCls: 'w-40', heightCls: 'h-8' })
                      : sectionHeader}
                  </h3>

                  <div className="text-base-content/60 text-xs sm:text-sm mt-1 truncate">
                    {loading
                      ? skeleton({ widthCls: 'w-32', heightCls: 'h-4' })
                      : `Showcasing ${projects.length} ${
                          isArt ? 'art highlights' : 'projects'
                        }`}
                  </div>
                </div>
              </div>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loading
                ? renderSkeleton(projects)
                : renderExternalProjects(projects)}
            </div>

          </div>
        </div>
      </div>
    );
  };

return (
  <Fragment>
    {renderSection(header, designProjects, false)}
    {renderSection('Art Projects', artHighlights, true)}

    {selectedArt && (
      <ArtProjectModal
        project={selectedArt}
        onClose={() => setSelectedArt(null)}
      />
    )}
  </Fragment>
);
};

export default ExternalProjectCard;
