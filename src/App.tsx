import { useState } from "react";
import { ArrowUpRight, FileText, Mail, Phone } from "lucide-react";
import {
  HENRIQUE_PROFILE,
  LANGUAGE_OPTIONS,
  type LanguageCode,
} from "./data/henriqueProfile";
import {
  useVoiceAssistant,
  type VoicePersona,
} from "./hooks/useVoiceAssistant";
import { VoiceStudio } from "./components/VoiceStudio";
import { CurriculumModal } from "./components/CurriculumModal";

const VOICE_PERSONAS: { id: VoicePersona; label: string }[] = [
  { id: "Kore", label: "Kore · Posée & Élégante" },
  { id: "Zephyr", label: "Zephyr · Lumineuse & Chaleureuse" },
];

export default function App() {
  const [selectedLang, setSelectedLang] = useState<LanguageCode>("fr");
  const [selectedVoice, setSelectedVoice] = useState<VoicePersona>("Kore");
  const [isCvOpen, setIsCvOpen] = useState(false);

  const currentLangOption =
    LANGUAGE_OPTIONS.find((item) => item.code === selectedLang) ??
    LANGUAGE_OPTIONS[0];

  const {
    connectionState,
    isMuted,
    isAssistantSpeaking,
    audioLevel,
    errorMessage,
    transcript,
    connect,
    disconnect,
    sendTextMessage,
    updateSessionLanguage,
    toggleMute,
    clearTranscript,
  } = useVoiceAssistant(selectedLang, selectedVoice);

  const handleLanguageChange = (nextLang: LanguageCode) => {
    setSelectedLang(nextLang);
    updateSessionLanguage(nextLang);
  };

  return (
    <div className="min-h-screen bg-[#FCF7F5] text-[#2B1F22] flex flex-col">
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#FCF7F5]/92 backdrop-blur-sm border-b border-[#E8D6D1]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#assistante"
            className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#2B1F22] whitespace-nowrap shrink-0"
          >
            Henrique Ferreira
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm text-[#6E5A5E]"
          >
            <a
              href="#assistante"
              className="hover:text-[#2B1F22] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Assistante
            </a>
            <a
              href="#parcours"
              className="hover:text-[#2B1F22] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Parcours
            </a>
            <a
              href="#formation"
              className="hover:text-[#2B1F22] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Formation
            </a>
            <a
              href="#contact"
              className="hover:text-[#2B1F22] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsCvOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#FFFDFC] bg-[#A45D6D] hover:bg-[#8D4B5A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A45D6D]"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Consulter le CV
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Split */}
        <section
          id="assistante"
          className="max-w-6xl mx-auto px-6 sm:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Editorial Introduction & Language / Voice Controls */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <p className="text-xs tracking-wide text-[#8C6E74]">
                  Ingénierie d&apos;Affaires · ESCE La Défense · Alternance KONE
                </p>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.08] tracking-tight text-[#2B1F22]">
                  L&apos;assistante vocale de{" "}
                  <span className="italic text-[#A45D6D]">Henrique Ferreira</span>
                </h1>

                <p className="text-base text-[#5C494D] leading-relaxed max-w-xl font-light">
                  Une voix féminine professionnelle et chaleureuse à votre écoute
                  pour présenter le parcours commercial de Henrique, ses expériences
                  chez KONE et OSSIAM / Groupe BPCE, ainsi que ses ambitions en
                  vente et négociation B2B.
                </p>
              </div>

              {/* Interactive Controls: 6 Languages + Timbre */}
              <div className="space-y-6 border-t border-[#E8D6D1] pt-6">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#6E5A5E]">
                    <span>Langue de conversation</span>
                    <span>6 langues parlées couramment</span>
                  </div>
                  <div
                    role="group"
                    aria-label="Sélectionner la langue de l'assistante"
                    className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 p-1.5 rounded-xl bg-[#F6ECE9] border border-[#EAD9D4]"
                  >
                    {LANGUAGE_OPTIONS.map((lang) => {
                      const active = lang.code === selectedLang;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => handleLanguageChange(lang.code)}
                          className={`px-2.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? "bg-[#FFFDFC] text-[#A45D6D] border border-[#E5CECA]"
                              : "text-[#6E5A5E] hover:text-[#2B1F22]"
                          }`}
                        >
                          {lang.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <span className="block text-xs text-[#6E5A5E]">
                    Timbre de voix féminine
                  </span>
                  <div
                    role="group"
                    aria-label="Choisir le timbre de la voix féminine"
                    className="inline-flex items-center gap-1.5 p-1.5 rounded-xl bg-[#F6ECE9] border border-[#EAD9D4]"
                  >
                    {VOICE_PERSONAS.map((persona) => {
                      const active = persona.id === selectedVoice;
                      const disabled = connectionState === "connected";
                      return (
                        <button
                          key={persona.id}
                          type="button"
                          disabled={disabled}
                          onClick={() => setSelectedVoice(persona.id)}
                          title={
                            disabled
                              ? "Terminez la session en cours pour changer de timbre"
                              : undefined
                          }
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
                            active
                              ? "bg-[#FFFDFC] text-[#2B1F22] border border-[#E5CECA]"
                              : "text-[#6E5A5E] hover:text-[#2B1F22]"
                          }`}
                        >
                          {persona.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Live Voice Studio */}
            <div className="lg:col-span-6">
              <VoiceStudio
                languageOption={currentLangOption}
                voice={selectedVoice}
                connectionState={connectionState}
                isMuted={isMuted}
                isAssistantSpeaking={isAssistantSpeaking}
                audioLevel={audioLevel}
                errorMessage={errorMessage}
                transcript={transcript}
                onConnect={connect}
                onDisconnect={disconnect}
                onToggleMute={toggleMute}
                onSendText={sendTextMessage}
                onClearTranscript={clearTranscript}
              />
            </div>
          </div>

          {/* 4-Column Summary Strip below Hero Split */}
          <div className="mt-14 pt-8 border-t border-[#E8D6D1] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="space-y-1">
              <p className="font-serif text-2xl font-medium text-[#2B1F22] tabular-nums">
                6 langues
              </p>
              <p className="text-xs text-[#6E5A5E] leading-relaxed">
                Français · Anglais · Espagnol · Portugais · Créole · Coréen
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-serif text-2xl font-medium text-[#2B1F22]">
                KONE Trappes
              </p>
              <p className="text-xs text-[#6E5A5E] leading-relaxed">
                Chargé d&apos;Affaires Ascenseurs · Alternance en cours
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-serif text-2xl font-medium text-[#2B1F22]">
                ESCE La Défense
              </p>
              <p className="text-xs text-[#6E5A5E] leading-relaxed tabular-nums">
                Master Ingénierie d&apos;Affaires · 2025 – 2027
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-serif text-2xl font-medium text-[#2B1F22]">
                CRM &amp; Négociation
              </p>
              <p className="text-xs text-[#6E5A5E] leading-relaxed">
                Salesforce · SAP · Prospection B2B · Pilotage KPI
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Parcours Professionnel */}
        <section
          id="parcours"
          className="border-t border-[#E8D6D1] bg-[#FBF4F2]"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs text-[#8C6E74]">01. Expériences</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1F22]">
                Parcours professionnel
              </h2>
              <p className="text-sm text-[#5C494D] leading-relaxed font-light">
                {HENRIQUE_PROFILE.summary}
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E8D6D1] border-t border-b border-[#E8D6D1]">
              {HENRIQUE_PROFILE.experiences.map((exp) => (
                <article
                  key={`${exp.company}-${exp.period}`}
                  className="py-6 first:pt-5 last:pb-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="font-serif text-2xl font-normal text-[#2B1F22]">
                      {exp.role}
                    </h3>
                    <span className="text-xs text-[#6E5A5E] tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-[#A45D6D] mb-3">
                    {exp.company} · {exp.location} · {exp.contract}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#4D3D40] font-light">
                    {exp.highlights.map((item) => (
                      <li key={item} className="leading-relaxed">
                        — {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Formation & Compétences */}
        <section id="formation" className="border-t border-[#E8D6D1]">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs text-[#8C6E74]">02. Académique</p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1F22]">
                  Formation
                </h2>
              </div>

              <div className="divide-y divide-[#E8D6D1] border-t border-b border-[#E8D6D1]">
                {HENRIQUE_PROFILE.education.map((edu) => (
                  <div key={edu.degree} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#2B1F22]">
                        {edu.degree}
                      </h3>
                      <span className="text-xs text-[#6E5A5E] tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs text-[#A45D6D] mb-2">
                      {edu.school} · {edu.location}
                    </p>
                    <p className="text-sm text-[#4D3D40] font-light leading-relaxed">
                      {edu.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <p className="text-xs text-[#8C6E74]">03. Savoir-faire</p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1F22]">
                  Compétences &amp; Langues
                </h2>
              </div>

              <div className="bg-[#FFFDFC] border border-[#E8D6D1] rounded-2xl p-6 space-y-6">
                <div className="space-y-3">
                  <h3 className="font-serif text-xl text-[#2B1F22]">
                    Langues du candidat
                  </h3>
                  <div className="divide-y divide-[#F1E4E0] border-t border-b border-[#F1E4E0]">
                    {HENRIQUE_PROFILE.cvLanguages.map((lang) => (
                      <div
                        key={lang.language}
                        className="py-2.5 flex items-center justify-between text-sm"
                      >
                        <span className="text-[#2B1F22]">{lang.language}</span>
                        <span className="text-xs text-[#6E5A5E] tabular-nums">
                          {lang.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-serif text-xl text-[#2B1F22]">
                    Outils &amp; Maîtrise digitale
                  </h3>
                  <ul className="space-y-2 text-sm text-[#4D3D40] font-light">
                    {HENRIQUE_PROFILE.skills.map((skill) => (
                      <li key={skill}>— {skill}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-[#F1E4E0]">
                  <button
                    type="button"
                    onClick={() => setIsCvOpen(true)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#A45D6D] hover:text-[#8D4B5A] transition-colors cursor-pointer"
                  >
                    Ouvrir le CV complet (PDF)
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Contact */}
        <section
          id="contact"
          className="border-t border-[#E8D6D1] bg-[#F6ECE9]"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-8 py-14 lg:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="space-y-2 max-w-lg">
              <p className="text-xs text-[#8C6E74]">04. Coordonnées</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1F22]">
                Entrer en relation avec Henrique
              </h2>
              <p className="text-sm text-[#5C494D] font-light">
                Mobilité : {HENRIQUE_PROFILE.contact.license} · LinkedIn :{" "}
                {HENRIQUE_PROFILE.contact.linkedin}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <a
                href={`tel:${HENRIQUE_PROFILE.contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#FFFDFC] border border-[#E5CECA] text-sm text-[#2B1F22] hover:border-[#A45D6D] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#A45D6D]" aria-hidden="true" />
                {HENRIQUE_PROFILE.contact.phone}
              </a>

              <a
                href={`mailto:${HENRIQUE_PROFILE.contact.email}`}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#A45D6D] hover:bg-[#8D4B5A] text-sm text-[#FFFDFC] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {HENRIQUE_PROFILE.contact.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E8D6D1] bg-[#FCF7F5]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E5A5E]">
          <span>Henrique Ferreira · Master en Ingénierie d&apos;Affaires</span>
          <span>Assistante vocale multilingue · Français · EN · ES · PT · Créole · 한국어</span>
        </div>
      </footer>

      <CurriculumModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </div>
  );
}
