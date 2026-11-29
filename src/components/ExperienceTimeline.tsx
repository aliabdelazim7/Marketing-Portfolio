import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { experienceTimeline } from '../data/content';
import { Award, Briefcase, Calendar, CheckCircle2, FileText, ArrowUpRight } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="timeline" className="py-24 md:py-32 bg-canvas-subtle border-b border-border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-border-hairline">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs font-bold text-accent uppercase tracking-widest">
                {t.experienceSection.chapter}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-ink tracking-tight">
              {t.experienceSection.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ink-secondary max-w-md">
            {t.experienceSection.subtitle}
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {experienceTimeline.map((item, index) => (
            <div
              key={index}
              className="p-6 sm:p-8 rounded-2xl bg-canvas border border-border-hairline hover:border-accent/40 transition-colors shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-border-hairline">
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-lg bg-surface text-accent">
                    <Briefcase className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-lg sm:text-xl text-ink">
                      {lang === 'ar' ? item.roleAr : item.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                      <span className="text-xs sm:text-sm font-semibold text-ink-secondary">
                        {lang === 'ar' ? item.organizationAr : item.organization}
                      </span>
                      <span className="text-border-hairline hidden sm:inline">•</span>
                      <span className="px-2 py-0.5 rounded bg-surface border border-border-hairline text-[10px] sm:text-[11px] font-mono text-ink-muted">
                        {lang === 'ar' ? item.typeAr : item.type}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                  <Calendar className="w-3.5 h-3.5 text-accent" />
                  <span>{lang === 'ar' ? item.periodAr : item.period}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-6">
                {lang === 'ar' ? item.summaryAr : item.summary}
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(lang === 'ar' ? item.highlightsAr : item.highlights).map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}

          {/* Media Buying Certifications & Standards Banner */}
          <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-accent text-white shrink-0 mt-0.5">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-base text-ink">
                  {lang === 'ar' ? 'معايير وخبرة عملية معتمدة' : 'Verified Media Buying Standards'}
                </h4>
                <p className="text-xs sm:text-sm text-ink-secondary mt-1">
                  {lang === 'ar'
                    ? 'تطبيق عملي يومي في خوارزميات إعلانات ميتا، تتبع السيرفر CAPI، واختبار وتطوير الفيديوهات البيعية المباشرة.'
                    : 'Trained and tested in Meta auction dynamics, server-side Conversions API integration, and direct-response creative frameworks.'}
                </p>
              </div>
            </div>

            <span className="px-3 py-1.5 rounded-full bg-canvas border border-border-hairline font-mono text-xs font-bold text-accent shrink-0">
              {lang === 'ar' ? 'عامان من الخبرة العملية وإدارة الميزانيات' : '2 Years Practical Active Spend'}
            </span>
          </div>

          {/* Official Resume & LinkedIn Direct Access Banner */}
          <div className="p-6 sm:p-8 rounded-2xl bg-canvas border border-border-hairline shadow-xs flex flex-col md:flex-row items-center justify-between gap-6 hover:border-accent/40 transition-colors">
            <div className="flex items-center gap-4 text-center md:text-start">
              <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-base sm:text-lg text-ink">
                  {t.experienceSection.downloadResume}
                </h4>
                <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                  {t.experienceSection.resumeSubtext}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={t.meta.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-canvas hover:bg-accent text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm cursor-pointer"
              >
                <FileText className="w-4 h-4 text-accent" />
                <span>{t.meta.ctaResume}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={t.meta.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-surface hover:bg-surface/80 border border-border-hairline text-ink hover:text-accent text-xs sm:text-sm font-semibold transition-colors"
                title="LinkedIn Profile"
              >
                <svg className="w-4 h-4 fill-current text-[#0077b5]" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
