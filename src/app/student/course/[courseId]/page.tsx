'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Menu, X, PlayCircle, ChevronDown, CheckCircle2 } from 'lucide-react';

/** -------------------- Types -------------------- */
type Lecture = {
  id: string;
  title: string;
  duration?: string;
  content: string; // video url or placeholder
};

type Section = {
  id: string;
  title: string;
  lectures: Lecture[];
};

type Course = {
  id: string;
  title: string;
  description?: string;
  category?: string;
  status?: 'draft' | 'published';
  price?: number;
  sections: Section[];
  created_at?: string;
  updated_at?: string;
  // extras your app often carries:
  type?: 'course';
  instructor?: string;
  instructor_id?: string;
  duration?: string;
  students?: number;
  rating?: number;
  test_ids?: string[];
};

/** -------------------- Mock Data -------------------- */
const MOCK_COURSE: Course = {
  id: 'course_101',
  title: 'Full-Stack LMS: From Zero to Hero',
  description:
    'Learn how to build a modern LMS UI with Next.js, Tailwind, and clean component patterns.',
  category: 'Web Development',
  status: 'published',
  price: 1999,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  type: 'course',
  instructor: 'Alex Dev',
  instructor_id: 'instructor_1',
  duration: '8h 32m',
  students: 1243,
  rating: 4.8,
  test_ids: [],
  sections: [
    {
      id: 'sec-1',
      title: 'Getting Started',
      lectures: [
        {
          id: 'lec-1',
          title: 'Welcome & Course Overview',
          duration: '05:21',
          content:
            'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        },
        {
          id: 'lec-2',
          title: 'Project Setup & Folder Structure',
          duration: '12:04',
          content:
            'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        },
      ],
    },
    {
      id: 'sec-2',
      title: 'Core Components',
      lectures: [
        {
          id: 'lec-3',
          title: 'Building the Course Player Layout',
          duration: '16:47',
          content:
            'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        },
        {
          id: 'lec-4',
          title: 'Creating the Lecture Sidebar',
          duration: '14:58',
          content:
            'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        },
        {
          id: 'lec-5',
          title: 'Mobile Header & Responsiveness',
          duration: '09:36',
          content:
            'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        },
      ],
    },
    {
      id: 'sec-3',
      title: 'Finishing Touches',
      lectures: [
        {
          id: 'lec-6',
          title: 'Content Protection (UI Only)',
          duration: '07:32',
          content:
            'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        },
        {
          id: 'lec-7',
          title: 'Polish, UX, and Handover',
          duration: '10:12',
          content:
            'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        },
      ],
    },
  ],
};

/** -------------------- UI Stubs (Design only) -------------------- */

// Minimal ContentProtection – passthrough for UI-only
const ContentProtection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="relative">{children}</div>;
};

// Minimal VideoPlayer – uses <video> with controls and preserves aspect ratio
const VideoPlayer: React.FC<{ videoUrl?: string; title?: string }> = ({
  videoUrl,
  title,
}) => {
  return (
    <div className="w-full aspect-video bg-black/90 rounded-lg overflow-hidden flex items-center justify-center">
      {videoUrl ? (
        <video
          className="h-full w-full"
          controls
          preload="metadata"
          title={title}
          src={videoUrl}
        />
      ) : (
        <div className="text-white/70 flex items-center gap-2">
          <PlayCircle className="w-6 h-6" />
          No video selected
        </div>
      )}
    </div>
  );
};

// Mobile header that shows course title + a menu button (small screens)
const MobileCourseHeader: React.FC<{
  courseTitle: string;
  onMenuClick: () => void;
}> = ({ courseTitle, onMenuClick }) => {
  return (
    <header className="lg:hidden sticky top-0 z-20 bg-background/80 backdrop-blur border-b">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={onMenuClick}
          className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 hover:bg-muted"
        >
          <Menu className="w-5 h-5" />
          <span className="text-sm font-medium">Lectures</span>
        </button>
        <div className="min-w-0 text-right">
          <h1 className="text-base font-semibold leading-tight line-clamp-1">
            {courseTitle}
          </h1>
          <p className="text-xs text-muted-foreground">Course Player</p>
        </div>
      </div>
    </header>
  );
};

// Sidebar with sections/lectures
const LectureSidebar: React.FC<{
  course: Course | null;
  currentLecture: Lecture | null;
  onLectureSelect: (lec: Lecture) => void;
  isOpen: boolean;
  onClose: () => void;
}> = ({ course, currentLecture, onLectureSelect, isOpen, onClose }) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // open first section by default
    if (course?.sections?.length) {
      setOpenSections((prev) => ({
        ...prev,
        [course.sections[0].id]: true,
      }));
    }
  }, [course?.sections]);

  const toggleSection = (id: string) =>
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));

  const SidebarBody = (
    <aside className="w-80 max-w-[85vw] h-full bg-card border-r flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <div>
          <h2 className="font-semibold">Course Content</h2>
          <p className="text-xs text-muted-foreground">
            {course?.sections?.reduce((acc, s) => acc + s.lectures.length, 0) ?? 0}{' '}
            lectures
          </p>
        </div>
        <button
          className="lg:hidden inline-flex items-center justify-center rounded-md hover:bg-muted p-2"
          onClick={onClose}
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {course?.sections?.map((section) => {
          const open = !!openSections[section.id];
          return (
            <div key={section.id} className="border-b">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/60"
              >
                <div className="text-left">
                  <p className="text-sm font-medium">{section.title}</p>
                  <span className="text-xs text-muted-foreground">
                    {section.lectures.length} lectures
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
                />
              </button>

              {open && (
                <ul className="pb-2">
                  {section.lectures.map((lec) => {
                    const active = currentLecture?.id === lec.id;
                    return (
                      <li key={lec.id}>
                        <button
                          className={`w-full text-left px-4 py-2.5 flex items-start gap-3 hover:bg-muted ${
                            active ? 'bg-muted' : ''
                          }`}
                          onClick={() => onLectureSelect(lec)}
                        >
                          <span className="mt-0.5">
                            {active ? (
                              <CheckCircle2 className="w-4 h-4 text-primary" />
                            ) : (
                              <PlayCircle className="w-4 h-4 text-muted-foreground" />
                            )}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium line-clamp-1">
                              {lec.title}
                            </span>
                            <span className="block text-xs text-muted-foreground">
                              {lec.duration ?? '—'}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );

  // Desktop: static; Mobile: overlay sheet
  return (
    <>
      {/* Desktop */}
      <div className="hidden lg:block h-screen sticky top-0">{SidebarBody}</div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-30">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
            aria-label="Overlay"
          />
          <div className="absolute left-0 top-0 bottom-0">{SidebarBody}</div>
        </div>
      )}
    </>
  );
};

/** -------------------- Page (Design Only) -------------------- */
const CoursePlayerPage: React.FC = () => {
  // pretend courseId comes from route; for design we use mock id
  const course = useMemo<Course>(() => MOCK_COURSE, []);
  const firstLecture = course.sections?.[0]?.lectures?.[0] ?? null;

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentLecture, setCurrentLecture] = useState<Lecture | null>(firstLecture);

  // keep UX snappy when course changes (design: single mock course)
  useEffect(() => {
    if (!currentLecture && firstLecture) setCurrentLecture(firstLecture);
  }, [firstLecture, currentLecture]);

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <LectureSidebar
        course={course}
        currentLecture={currentLecture}
        onLectureSelect={(lec) => {
          setCurrentLecture(lec);
          setSidebarOpen(false); // auto-close on mobile after select
        }}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <MobileCourseHeader
          courseTitle={course.title}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 bg-muted/20 p-4 sm:p-6 lg:p-8">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 gap-6">
            {/* Video Area */}
            <ContentProtection>
              <VideoPlayer
                videoUrl={currentLecture?.content}
                title={currentLecture?.title}
              />
            </ContentProtection>

            {/* Meta / Description */}
            <section className="bg-card border rounded-xl p-5 sm:p-6">
              <div className="flex flex-col gap-2">
                <h1 className="text-xl sm:text-2xl font-semibold">
                  {currentLecture?.title ?? 'Select a lecture to begin'}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {course.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border bg-muted">
                  <span className="font-medium">Course</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{course.category}</span>
                </span>

                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border bg-muted">
                  <span className="font-medium">Duration</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">
                    {course.duration ?? '—'}
                  </span>
                </span>

                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border bg-muted">
                  <span className="font-medium">Lectures</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">
                    {course.sections.reduce((a, s) => a + s.lectures.length, 0)}
                  </span>
                </span>
              </div>
            </section>

            {/* Section list below video (optional, mirrors sidebar for large screens) */}
            <section className="bg-card border rounded-xl p-5 sm:p-6">
              <h2 className="text-lg font-semibold mb-3">All Sections</h2>
              <div className="space-y-3">
                {course.sections.map((sec) => (
                  <div key={sec.id} className="rounded-lg border">
                    <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/50">
                      <div>
                        <p className="font-medium">{sec.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {sec.lectures.length} lectures
                        </p>
                      </div>
                    </div>
                    <ul className="divide-y">
                      {sec.lectures.map((lec) => {
                        const active = currentLecture?.id === lec.id;
                        return (
                          <li key={lec.id}>
                            <button
                              onClick={() => setCurrentLecture(lec)}
                              className={`w-full flex items-center justify-between text-left px-4 py-3 hover:bg-muted ${
                                active ? 'bg-muted' : ''
                              }`}
                            >
                              <span className="flex items-center gap-3 min-w-0">
                                <PlayCircle className="w-4 h-4 shrink-0" />
                                <span className="truncate">
                                  <span className="block text-sm font-medium truncate">
                                    {lec.title}
                                  </span>
                                  <span className="block text-xs text-muted-foreground">
                                    {lec.duration ?? '—'}
                                  </span>
                                </span>
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CoursePlayerPage;
