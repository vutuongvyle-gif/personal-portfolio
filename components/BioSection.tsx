import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { profile } from "@/data/profile";
import { Avatar } from "@/components/Avatar";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.25" />
    </svg>
  );
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}

function GraduationCapIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
    </svg>
  );
}

function CompassIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}

function AwardIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="8" r="5" />
      <path d="M9 12.75 7.5 21 12 18.5 16.5 21 15 12.75" />
    </svg>
  );
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3v12m0 0-4-4m4 4 4-4" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export function BioSection() {
  const hasImage = fs.existsSync(
    path.join(process.cwd(), "public", "avatar.jpg")
  );
  const hasResume = fs.existsSync(
    path.join(process.cwd(), "public", "resume.pdf")
  );
  const allowedSocials = profile.socials.filter(
    (s) => s.name === "GitHub" || s.name === "LinkedIn"
  );

  return (
    <section
      id="bio"
      className="relative isolate overflow-hidden bg-white dark:bg-slate-900"
    >
      {/* Ambient HugoBlox gradient mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-primary-500/20 via-transparent to-secondary-500/20 dark:from-primary-500/15 dark:to-secondary-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 dark:bg-primary-500/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-500/20 dark:bg-secondary-500/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Left Profile Column */}
          <div className="md:col-span-4 flex flex-col items-center text-center space-y-6">
            <Avatar
              src={profile.avatarPath}
              alt={profile.name}
              initials={profile.initials}
              hasImage={hasImage}
            />

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white leading-tight tracking-tight">
                {profile.name}
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-primary-600 dark:text-primary-400">
                {profile.role}
              </p>
              <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300">
                {profile.organization}
              </p>
              <p className="inline-flex items-center justify-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 pt-0.5">
                <MapPinIcon className="h-4 w-4 shrink-0" />
                <span>{profile.location}</span>
              </p>
            </div>

            {/* Social Icons: STRICTLY GitHub & LinkedIn only */}
            <div className="flex items-center justify-center gap-4">
              {allowedSocials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 shadow-md hover:shadow-xl hover:text-primary-600 dark:hover:text-primary-400 hover:scale-110 hover:-translate-y-1 transition-all duration-300 border border-gray-200 dark:border-slate-700"
                >
                  {social.name === "GitHub" ? (
                    <GitHubIcon className="h-5 w-5" />
                  ) : (
                    <LinkedInIcon className="h-5 w-5" />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Right Bio, Education & Interests Column */}
          <div className="md:col-span-8 space-y-12">
            {/* About Me */}
            <div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/50 rounded-full flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0">
                  <UserIcon className="h-6 w-6" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
                  About Me
                </h2>
              </div>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-gray-700 dark:text-gray-200">
                {profile.about}
              </p>

              <div className="mt-7">
                {hasResume ? (
                  <a
                    href="/resume.pdf"
                    download
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white font-semibold text-base rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                  >
                    <DownloadIcon className="h-5 w-5" />
                    <span>Download CV</span>
                  </a>
                ) : (
                  <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white font-semibold text-base rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                  >
                    <span>View Projects</span>
                    <ArrowRightIcon className="h-5 w-5" />
                  </Link>
                )}
              </div>
            </div>

            {/* Education & Certifications */}
            <div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/50 rounded-full flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0">
                  <GraduationCapIcon className="h-6 w-6" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Education
                </h2>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {profile.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="group bg-gradient-to-br from-white/95 to-primary-50/40 dark:from-slate-800/90 dark:to-primary-900/20 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200/70 dark:border-slate-700/70 hover:border-primary-200 dark:hover:border-primary-700 backdrop-blur-md"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-primary-100 dark:border-slate-700 shadow-xs flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0">
                        <GraduationCapIcon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <h3 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-snug">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {edu.institution}
                        </p>
                        <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                          {edu.period}
                        </p>
                        {edu.details && (
                          <p className="pt-1 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            {edu.details}
                          </p>
                        )}
                        {edu.link && (
                          <div className="pt-1">
                            <a
                              href={edu.link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline"
                            >
                              <span>{edu.link.label}</span>
                              <span aria-hidden="true">-&gt;</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {profile.certifications.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                    Certifications
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {profile.certifications.map((cert) => (
                      <div
                        key={cert}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200/80 dark:border-slate-700/80 bg-white/85 dark:bg-slate-800/80 px-4 py-2 text-sm font-medium text-gray-800 dark:text-gray-200 shadow-xs backdrop-blur-sm"
                      >
                        <AwardIcon className="h-4 w-4 text-primary-600 dark:text-primary-400 shrink-0" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Interests */}
            <div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/50 rounded-full flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0">
                  <CompassIcon className="h-6 w-6" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Interests
                </h2>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-block bg-primary-50 dark:bg-slate-800 text-primary-800 dark:text-primary-200 text-sm sm:text-base font-medium px-4 py-2 rounded-full border border-primary-200/60 dark:border-primary-800/50 hover:bg-primary-100 dark:hover:bg-primary-500/20 transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
