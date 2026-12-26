
import { useEffect, useRef } from 'react';
import { ProjectImage } from '../../interfaces/project-details';
import { MdArrowBack, MdClose } from 'react-icons/md';
import { SanitizedExternalProject } from '../../interfaces/sanitized-config';

interface ProjectContentProps {
  project: SanitizedExternalProject;
  isArt?: boolean;
  headingId?: string;
}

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
          <h2 className="text-xl sm:text-2xl font-bold mb-4">
            {section.title}
          </h2>

          {section.text && (
            <p className="text-base leading-relaxed whitespace-pre-line mb-5">
              {section.text}
            </p>
          )}

          {/* Section photographs */}
          {section.images && section.images.length > 0 && (
            <div
             className={
                section.images.length === 1
                  ? 'grid grid-cols-1 gap-5'
                  : section.images.length === 3
                    ? 'grid grid-cols-1 sm:grid-cols-3 gap-4'
                    : 'grid grid-cols-1 sm:grid-cols-2 gap-5'
              }
            >
              {section.images.map((image, imageIndex) => (
                <figure key={imageIndex}>
                  <img
                    src={image.src}
                    alt={
                      image.caption ||
                      `${section.title} image ${imageIndex + 1}`
                    }
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover rounded-sm"
                  />

                  {image.caption && (
                    <figcaption className="text-sm text-base-content/60 mt-2 text-center">
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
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
