import {
  ProjectHeader,
  ProjectTitle,
  ProjectSubtitle,
  ProjectSection,
  ProjectFooter,
} from './ProjectElements';
import { ProjectMedia } from './ProjectMedia';
import { NavMobileOrTouchScreen } from '@/components/NavMobileOrTouchScreen';
import { type WrittenProject, projectContents } from '@/projectContents';
import { cn, positiveModulo } from '@/helpers';

export function generateStaticParams() {
  return Object.keys(projectContents).map((project) => ({ project }));
}

const nextProject = (project: WrittenProject) => {
  const projectKeys = Object.keys(projectContents) as WrittenProject[];
  const currentIndex = projectKeys.indexOf(project);
  const nextIndex = positiveModulo(currentIndex + 1, projectKeys.length);
  return projectKeys[nextIndex];
};

const previousProject = (project: WrittenProject) => {
  const projectKeys = Object.keys(projectContents) as WrittenProject[];
  const currentIndex = projectKeys.indexOf(project);
  const nextIndex = positiveModulo(currentIndex - 1, projectKeys.length);
  return projectKeys[nextIndex];
};

export async function ProjectPage({
  params,
}: {
  params: Promise<{ project: WrittenProject }>;
}) {
  const { project } = await params;
  const content = projectContents[project];

  return (
    <>
      {/* PAGE LARGE */}
      <div
        className={cn(
          'hidden lg:grid ',
          'fixed inset-0 min-h-screen ',
          'grid-cols-1 grid-rows-[auto_minmax(0,1fr)] ',
          'mx-auto max-w-screen-2xl items-center p-5 pt-[1.625rem]'
        )}
      >
        <ProjectHeader />
        <main className="flex flex-col px-5">
          <ProjectTitle className={cn('mb-1')}>{content.title}</ProjectTitle>
          <ProjectSubtitle {...content.subtitle} />
          <div className="grid grid-cols-3 gap-10">
            <div>
              {content.leftColumn.map((columnSection, index) => (
                <ProjectSection key={index} {...columnSection} />
              ))}
            </div>
            <div>
              {content.middleColumn.map((columnSection, index) => (
                <ProjectSection key={index} {...columnSection} />
              ))}
            </div>
            <div>
              {content.rightColumn.map((columnSection, index) => (
                <ProjectSection key={index} {...columnSection} />
              ))}
            </div>
          </div>
        </main>
      </div>
      <div
        className={cn(
          'hidden lg:grid',
          'pointer-events-none relative w-full',
          'grid-cols-3 gap-10 px-10 pb-5 pt-[4.8125rem]',
          // Sometimes the left and right images are not the same size. Prevent
          // them to stretch in that case.
          'items-start'
        )}
      >
        <ProjectMedia priority={true} {...content.mediumHero} />
        {[
          ...content.mediaLeftColumn,
          ...content.mediaMiddleColumn,
          ...content.mediaRightColumn,
        ].map((media) => {
          return <ProjectMedia key={media.name} {...media} />;
        })}
        <div className="col-start-1 h-screen" />
        <ProjectFooter
          nextProject={nextProject(project)}
          previousProject={previousProject(project)}
        />
      </div>

      {/* PAGE MOBILE */}
      <main
        className={cn(
          'grid lg:hidden ',
          'p-5 md:p-10 ',
          // Add bottom margin on small screens to reveal Next/Prev buttons
          // above fixed bottom nav
          'mb-20 md:mb-0 ',
          'grid-cols-2 gap-x-6 gap-y-10',
          // Same as above. The black background of the shorter figure would show
          'items-start'
        )}
      >
        <ProjectHeader />
        <ProjectMedia priority={true} {...content.mediumHero} />
        <div className="col-span-full max-w-[37.5rem]">
          <ProjectTitle>{content.title}</ProjectTitle>
          <ProjectSubtitle {...content.subtitle} />
          {content.leftColumn.map((columnSection, index) => (
            <ProjectSection key={index} {...columnSection} />
          ))}
        </div>
        {content.mediaLeftColumn.map((image) => {
          return <ProjectMedia key={image.name} {...image} />;
        })}
        <div className="col-span-full max-w-[37.5rem]">
          {content.middleColumn.map((columnSection, index) => (
            <ProjectSection key={index} {...columnSection} />
          ))}
        </div>
        {content.mediaMiddleColumn.map((image) => {
          return <ProjectMedia key={image.name} {...image} />;
        })}
        <div className="col-span-full max-w-[37.5rem]">
          {content.rightColumn.map((columnSection, index) => (
            <ProjectSection key={index} {...columnSection} />
          ))}
        </div>
        {content.mediaRightColumn.map((image) => {
          return <ProjectMedia key={image.name} {...image} />;
        })}
        <ProjectFooter
          nextProject={nextProject(project)}
          previousProject={previousProject(project)}
        />
      </main>
      {/* Only show bottom nav on small or touch screens like for the homepage */}
      <NavMobileOrTouchScreen className="md:fine:hidden" />
    </>
  );
}
