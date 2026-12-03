import fs from "node:fs";
import path from "node:path";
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

export function BioSection() {
  const hasImage = fs.existsSync(
    path.join(process.cwd(), "public", "avatar.jpg")
  );
  const allowedSocials = profile.socials.filter(
    (s) => s.name === "GitHub" || s.name === "LinkedIn"
  );

  return (
    <section
      id="bio"
      className="bg-white dark:bg-slate-950 py-14 sm:py-20"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Left Profile Column */}
          <div className="md:col-span-4 flex flex-col items-center text-center">
            <Avatar
              src={profile.avatarPath}
              alt={profile.name}
              initials={profile.initials}
              hasImage={hasImage}
            />

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-5">
              {profile.name}
            </h1>
            <p className="text-base font-medium text-slate-700 dark:text-slate-300 mt-1">
              {profile.role}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              {profile.organization}
            </p>
            <p className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mt-1">
              <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{profile.location}</span>
            </p>

            {/* Social Icons: GitHub & LinkedIn only */}
            <div className="mt-5 flex items-center justify-center gap-3">
              {allowedSocials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-blue-300 dark:hover:border-sky-700 hover:text-blue-700 dark:hover:text-sky-400 transition-colors"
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

          {/* Right Bio, Interests, Education & Certifications Column */}
          <div className="md:col-span-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              About Me
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
              {profile.about}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Interests */}
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Interests
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300 list-disc pl-5 marker:text-slate-400 dark:marker:text-slate-500">
                  {profile.interests.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              </div>

              {/* Education & Certifications */}
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Education
                </h3>
                <ul className="mt-3 space-y-4">
                  {profile.education.map((edu) => (
                    <li key={edu.degree} className="flex items-start gap-3">
                      <GraduationCapIcon className="h-5 w-5 text-slate-500 dark:text-slate-400 mt-0.5 shrink-0" />
                      <div className="text-sm leading-6">
                        <p className="font-semibold text-slate-900 dark:text-slate-100">
                          {edu.degree}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400">
                          {edu.institution} ({edu.period})
                        </p>
                        {edu.details && (
                          <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                            {edu.details}
                          </p>
                        )}
                        {edu.link && (
                          <a
                            href={edu.link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-0.5 inline-flex items-center gap-1 text-blue-700 dark:text-sky-400 hover:underline font-medium"
                          >
                            <span>{edu.link.label}</span>
                            <span aria-hidden="true">-&gt;</span>
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                {profile.certifications.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      Certifications
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {profile.certifications.map((cert) => (
                        <li
                          key={cert}
                          className="flex items-start gap-2.5 text-sm leading-6 text-slate-600 dark:text-slate-300"
                        >
                          <AwardIcon className="h-4 w-4 text-slate-500 dark:text-slate-400 mt-1 shrink-0" />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
