
import { Fragment, useEffect, useRef } from 'react';
import { ProjectImage } from '../../interfaces/project-details';
import { MdArrowBack, MdClose } from 'react-icons/md';
import { SanitizedExternalProject } from '../../interfaces/sanitized-config';

interface ProjectContentProps {
  project: SanitizedExternalProject;
  isArt?: boolean;
  headingId?: string;
}

const ProjectImageGallery = ({
  images,
}: {
  images: ProjectImage[];
}) => {
  const isTimeline =
    images.length === 3 &&
    images.some((image) => image.transitionToNext);

  const imagePositions = [
    'md:col-start-1',
    'md:col-start-5',
    'md:col-start-9',
  ];

  const transitionPositions = [
    'md:col-start-1',
    'md:col-start-7',
  ];

  return (
    <div
      className={
        isTimeline
          ? 'grid grid-cols-1 md:grid-cols-12 gap-4'
          : images.length === 1
            ? 'grid grid-cols-1 gap-5'
            : images.length === 3
              ? 'grid grid-cols-1 sm:grid-cols-3 gap-4'
              : 'grid grid-cols-1 sm:grid-cols-2 gap-5'
      }
    >
      {images.map((image, index) => (
        <Fragment key={index}>

          {/* Project image and caption */}
          <figure
            className={
              isTimeline
                ? `min-w-0 md:col-span-4 md:row-start-1 ${imagePositions[index]}`
                : 'min-w-0'
            }
          >
            <img
              src={image.src}
              alt={image.caption || `Project image ${index + 1}`}
              loading="lazy"
              className={`w-full aspect-[4/3] rounded-sm ${
                image.fit === 'contain'
                  ? 'object-contain bg-base-200'
                  : 'object-cover'
              }`}
            />

            {image.caption && (
            <figcaption className="relative text-sm text-base-content/70 mt-2 text-center">
              {image.caption}
          
              {isTimeline &&
                image.transitionToNext &&
                index < images.length - 1 && (
                  <svg
                    viewBox="0 0 120 36"
                    className="hidden md:block absolute left-full ml-2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 lg:w-16 h-8 text-base-content/70"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                  >
                    <path d="M5 18 H111" />
                    <path d="M103 11 L111 18 L103 25" />
                  </svg>
                )}
            </figcaption>
          )}
          </figure>

         {/* Transition between design iterations */}
          {isTimeline &&
            image.transitionToNext &&
            index < images.length - 1 && (
              <div
                className={`flex flex-col items-center md:col-span-6 md:row-start-2 ${transitionPositions[index]} ${
                  image.transitionToNext.title?.trim() ||
                  image.transitionToNext.text.trim()
                    ? ''
                    : 'md:hidden'
                }`}
              >
          
                {/* Downward arrow — mobile */}
                <svg
                  viewBox="0 0 24 32"
                  className="md:hidden w-6 h-8 text-base-content/70 mb-2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2 V28 M5 21 L12 28 L19 21" />
                </svg>
          
                {/* Design changes text box */}
                {(image.transitionToNext.title?.trim() ||
                  image.transitionToNext.text.trim()) && (
                  <div className="w-full bg-primary/10 border border-primary/30 rounded-md p-3">
          
                    {image.transitionToNext.title && (
                      <h3 className="font-semibold text-base-content text-sm mb-1">
                        {image.transitionToNext.title}
                      </h3>
                    )}
          
                    <p className="text-sm text-base-content/80 leading-relaxed whitespace-pre-line">
                      {image.transitionToNext.text}
                    </p>
          
                  </div>
                )}
          
              </div>
            )}
          
          </Fragment>
      ))}
    </div>
  );
};

const ProjectContent = ({
  project,
  isArt = false,
  headingId = 'project-title',
}: ProjectContentProps) => {
  const details = project.details;
  const heroImage = details?.heroImage || project.imageUrl;

  return (
    <article className="text-base-content">

      {/* Project title */}
      <h1
        id={headingId}
        className="text-3xl sm:text-4xl font-bold mb-2"
      >
        {project.title}
      </h1>

      {/* Project subtitle */}
      {details?.subtitle && (
        <p className="text-base-content/60 text-sm sm:text-base mb-4">
          {details.subtitle}
        </p>
      )}

      {/* Skill tags */}
      {project.skills && project.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.skills.map((skill, index) => (
            <span
              key={index}
              className="bg-primary text-primary-content text-[11px] font-medium px-2 py-0.5 rounded-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      {/* Main project image */}
      {heroImage && (
        <img
          src={heroImage}
          alt={project.title}
          className={
            isArt
              ? 'w-full max-h-[65vh] object-contain rounded-md mb-8'
              : 'w-full aspect-[16/7] object-cover rounded-md mb-8'
          }
        />
      )}

      {/* Project overview */}
      <section className="mb-8">
        <h2 className="text-xl sm:text-2xl font-bold mb-3">
          Project Overview
        </h2>

        <p className="text-base leading-relaxed whitespace-pre-line">
          {details?.overview || project.description}
        </p>
      </section>

           {/* Individual project sections */}
      {(details?.sections || []).map((section, index) => (
        <section
          key={index}
          className="border-t border-base-300 pt-6 mb-8"
        >

          {/* Section heading */}
          <h2 className="text-xl sm:text-2xl font-bold mb-4">
            {section.title}
          </h2>

          {/* Section text */}
          {section.text && (
            <p className="text-base leading-relaxed whitespace-pre-line mb-5">
              {section.text}
            </p>
          )}

          {/* Section photographs */}
          {section.images && section.images.length > 0 && (
            <ProjectImageGallery images={section.images} />
          )}

          {/* Subsections */}
          {section.subsections?.map((subsection, subIndex) => (
            <div key={subIndex} className="mt-8">

              {/* Subsection heading */}
              <h3 className="text-lg sm:text-xl font-semibold mb-3">
                {subsection.title}
              </h3>

              {/* Subsection text */}
              {subsection.text && (
                <p className="text-base leading-relaxed whitespace-pre-line mb-5">
                  {subsection.text}
                </p>
              )}

              {/* Subsection photographs */}
              {subsection.images && subsection.images.length > 0 && (
                <ProjectImageGallery images={subsection.images} />
              )}

            </div>
          ))}

        </section>
      ))}
    </article>
  );
};


/* FULL ENGINEERING PROJECT PAGE */

const ProjectPage = ({
  project,
  theme,
}: {
  project: SanitizedExternalProject;
  theme: string;
}) => {
  return (
    <main
      data-theme={theme}
      className="min-h-screen bg-base-200 text-base-content"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6">

        {/* Back button and name */}
        <header className="flex items-center justify-between gap-4 mb-6">
          <a
            href={import.meta.env.BASE_URL}
            className="flex items-center gap-2 font-medium text-sm hover:opacity-70"
          >
            <MdArrowBack className="text-xl" />
            Back to Portfolio
          </a>

          <span className="font-semibold text-sm">
            Livia Welch
          </span>
        </header>

        {/* Main project content */}
        <div className="bg-base-100 rounded-xl shadow-lg border border-base-300 p-5 sm:p-10">
          <ProjectContent project={project} />
        </div>

      </div>
    </main>
  );
};


/* EXPANDABLE ART PROJECT MODAL */

export const ArtProjectModal = ({
  project,
  onClose,
}: {
  project: SanitizedExternalProject;
  onClose: () => void;
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="art-project-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close();
        }
      }}
      className="art-project-dialog fixed inset-0 m-auto w-[92vw] max-w-3xl max-h-[88vh] overflow-y-auto bg-base-100 text-base-content rounded-xl shadow-2xl border border-base-300"
    >
      <div className="p-5 sm:p-8">

        {/* Close button */}
        <div className="flex justify-end mb-2">
          <button
            type="button"
            aria-label="Close project"
            onClick={() => dialogRef.current?.close()}
            className="p-2 rounded-md hover:bg-base-200"
          >
            <MdClose className="text-2xl" />
          </button>
        </div>

        <ProjectContent
          project={project}
          isArt={true}
          headingId="art-project-title"
        />

      </div>
    </dialog>
  );
};

export default ProjectPage;
