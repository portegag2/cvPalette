import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, User, EyeOff, RotateCcw, ChevronUp, ChevronDown } from "lucide-react";
import InlineEdit from "@/components/ui/inline-edit";
import { useAuth0 } from "@auth0/auth0-react";
import { getPhotoUrl } from "@/utils/photoImports";
import { getLabels } from "@/constants/labels";
import { SectionToggle, sectionClass, type SectionKey } from "@/components/ui/section-toggle";
import type { CVLang } from "@/data/cvDataRegistry";

interface CVAtsProps {
  data: any;
  lang?: CVLang;
  onUpdate?: (field: string, value: string) => void;
  onDeleteExperience?: (index: number) => void;
  onRestoreExperiences?: () => void;
  onToggleSection?: (key: SectionKey) => void;
  editable?: boolean;
  pageBreakIndex?: number;
  onPageBreakIndexChange?: (index: number) => void;
  styles?: {
    font: string;
    fontSize: number;
    headingSize: number;
    sectionOrder: "experience-first" | "education-first";
  };
}

const CVAts = ({ data, lang = "es", onUpdate, onDeleteExperience, onRestoreExperiences, onToggleSection, editable, pageBreakIndex: propPageBreakIndex, onPageBreakIndexChange, styles = { font: 'arial', fontSize: 11, headingSize: 14.6, sectionOrder: "experience-first" } }: CVAtsProps) => {
  const { isAuthenticated } = useAuth0();
  const t = getLabels(lang);
  const sc = (key: SectionKey) => sectionClass(data, key, editable);
  const toggle = (key: SectionKey) => (
    <SectionToggle sectionKey={key} data={data} editable={editable} onToggle={onToggleSection} lang={lang} />
  );
  const [localPageBreakIndex, setLocalPageBreakIndex] = useState(2); // Default: after third experience (index 2)
  
  // Use prop if provided, otherwise use local state
  const pageBreakIndex = propPageBreakIndex !== undefined ? propPageBreakIndex : localPageBreakIndex;
  const setPageBreakIndex = onPageBreakIndexChange || setLocalPageBreakIndex;
  
  // Adjust pageBreakIndex if it's out of bounds (e.g., after deleting experiences)
  useEffect(() => {
    const maxIndex = data.experiencia_laboral.length - 1;
    if (pageBreakIndex > maxIndex && maxIndex >= 0) {
      setPageBreakIndex(maxIndex);
    }
  }, [data.experiencia_laboral.length, pageBreakIndex, setPageBreakIndex]);
  
  const movePageBreakUp = () => {
    if (pageBreakIndex > 0) {
      setPageBreakIndex(pageBreakIndex - 1);
    }
  };
  
  const movePageBreakDown = () => {
    if (pageBreakIndex < data.experiencia_laboral.length - 1) {
      setPageBreakIndex(pageBreakIndex + 1);
    }
  };
  
  const renderExperienceSection = () => (
    <section className={`mb-8 ${sc("experience")}`}>
      <div className="flex justify-between items-center mb-4">
        <h2 style={{ fontSize: `${styles.headingSize}pt` }} className="font-bold uppercase">{t.experience}{toggle("experience")}</h2>
        {editable && onRestoreExperiences && (
          <button
            onClick={onRestoreExperiences}
            className="flex items-center gap-1 text-sm transition-colors hover:text-[var(--cv-primary)]"
            style={{ color: 'var(--cv-accent, #2563eb)' }}
            title={t.restoreExperiences}
          >
            <RotateCcw className="w-4 h-4" />
            {t.restoreExperiences}
          </button>
        )}
      </div>
      <div className="space-y-6">
        {data.experiencia_laboral.map((exp: any, index: number) => (
          <>
            <div key={index} className="relative border-b pb-2">
              {editable && onDeleteExperience && (
                <button
                  onClick={() => onDeleteExperience(index)}
                  className="absolute -right-8 top-0 text-red-500 hover:text-red-700 transition-colors"
                  title="Ocultar experiencia"
                >
                  <EyeOff className="w-4 h-4" />
                </button>
              )}
              <div className="flex flex-wrap gap-2 items-center mb-1">
                <span className="font-bold">
                  {editable ? (
                    <InlineEdit value={exp.titulo} onSave={value => onUpdate?.(`experiencia_laboral[${index}].titulo`, value)} className="inline-block" textClassName="font-bold" />
                  ) : exp.titulo}
                </span>
                <span className="text-sm text-gray-500">
                  {editable ? (
                    <InlineEdit value={exp.fecha} onSave={value => onUpdate?.(`experiencia_laboral[${index}].fecha`, value)} className="inline-block" textClassName="text-sm text-gray-500" />
                  ) : exp.fecha}
                </span>
              </div>
              <div className="mb-1">
                <span className="font-semibold">
                  {editable ? (
                    <InlineEdit value={exp.entidad} onSave={value => onUpdate?.(`experiencia_laboral[${index}].entidad`, value)} className="inline-block" textClassName="font-semibold" />
                  ) : exp.entidad}
                </span>
              </div>
              {editable ? (
                <InlineEdit
                  value={exp.descripcion}
                  onSave={value => onUpdate?.(`experiencia_laboral[${index}].descripcion`, value)}
                  className="relative"
                  textClassName="text-gray-700 text-justify"
                  multiline={true}
                />
              ) : (
                <p className="text-justify whitespace-pre-line">{exp.descripcion}</p>
              )}
            </div>
            {index === pageBreakIndex && (
              <>
                {/* Row to move page-break up */}
                {pageBreakIndex > 0 && (
                  <div 
                    onClick={movePageBreakUp}
                    className="page-break-control page-break-control-up print:hidden cursor-pointer hover:bg-blue-50 transition-colors"
                    title="Mover salto de página hacia arriba"
                  >
                    <div className="flex items-center justify-center gap-2 text-blue-600 text-xs font-medium">
                      <ChevronUp className="w-4 h-4" />
                      <span>{t.movePageBreakUp}</span>
                    </div>
                  </div>
                )}
                <div className="page-break"></div>
                {/* Row to move page-break down */}
                {pageBreakIndex < data.experiencia_laboral.length - 1 && (
                  <div 
                    onClick={movePageBreakDown}
                    className="page-break-control page-break-control-down print:hidden cursor-pointer hover:bg-blue-50 transition-colors"
                    title="Mover salto de página hacia abajo"
                  >
                    <div className="flex items-center justify-center gap-2 text-blue-600 text-xs font-medium">
                      <ChevronDown className="w-4 h-4" />
                      <span>{t.movePageBreakDown}</span>
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        ))}
      </div>
    </section>
  );

  const renderEducationSection = () => (
    <section className={`mb-8 ${sc("education")}`}>
      <h2 style={{ fontSize: `${styles.headingSize}pt` }} className="font-bold mb-4 uppercase">{t.education}{toggle("education")}</h2>
      <div className="space-y-4">
        {data.formacion.map((edu: any, index: number) => (
          <div key={index} className="border-b pb-2">
            <div className="flex flex-wrap gap-2 items-center mb-1">
              <span className="font-bold">
                {editable ? (
                  <InlineEdit value={edu.titulo} onSave={value => onUpdate?.(`formacion[${index}].titulo`, value)} className="inline-block" textClassName="font-bold" />
                ) : edu.titulo}
              </span>
              <span className="text-sm text-gray-500">
                {editable ? (
                  <InlineEdit value={edu.fecha} onSave={value => onUpdate?.(`formacion[${index}].fecha`, value)} className="inline-block" textClassName="text-sm text-gray-500" />
                ) : edu.fecha}
              </span>
            </div>
            <div className="mb-1">
              <span className="font-semibold">
                {editable ? (
                  <InlineEdit value={edu.entidad} onSave={value => onUpdate?.(`formacion[${index}].entidad`, value)} className="inline-block" textClassName="font-semibold" />
                ) : edu.entidad}
              </span>
            </div>
            {editable ? (
              <InlineEdit
                value={edu.descripcion}
                onSave={value => onUpdate?.(`formacion[${index}].descripcion`, value)}
                className="relative"
                textClassName="text-gray-700"
                multiline={true}
              />
            ) : (
              <p className="text-gray-700 whitespace-pre-line">{edu.descripcion}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  const renderTeachingSection = () => (
    <section className={`mb-8 ${sc("teaching")}`}>
      <h2 style={{ fontSize: `${styles.headingSize}pt` }} className="font-bold mb-4 uppercase">{t.teaching}{toggle("teaching")}</h2>
      <div className="space-y-6">
        {(data.experiencia_docente || []).map((exp: any, index: number) => (
          <div key={index} className="relative border-b pb-2">
            <div className="flex flex-wrap gap-2 items-center mb-1">
              <span className="font-bold">
                {editable ? (
                  <InlineEdit value={exp.titulo} onSave={value => onUpdate?.(`experiencia_docente[${index}].titulo`, value)} className="inline-block" textClassName="font-bold" />
                ) : exp.titulo}
              </span>
              {exp.fecha && (
                <span className="text-sm text-gray-500">
                  {editable ? (
                    <InlineEdit value={exp.fecha} onSave={value => onUpdate?.(`experiencia_docente[${index}].fecha`, value)} className="inline-block" textClassName="text-sm text-gray-500" />
                  ) : exp.fecha}
                </span>
              )}
            </div>
            {exp.entidad && (
              <div className="mb-1">
                <span className="font-semibold">
                  {editable ? (
                    <InlineEdit value={exp.entidad} onSave={value => onUpdate?.(`experiencia_docente[${index}].entidad`, value)} className="inline-block" textClassName="font-semibold" />
                  ) : exp.entidad}
                </span>
              </div>
            )}
            {editable ? (
              <InlineEdit
                value={exp.descripcion}
                onSave={value => onUpdate?.(`experiencia_docente[${index}].descripcion`, value)}
                className="relative"
                textClassName="text-gray-700 text-justify"
                multiline={true}
              />
            ) : (
              <p className="text-justify whitespace-pre-line">{exp.descripcion}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div 
      id="CvAts"
      className="bg-white p-8 w-[210mm] mx-auto print:p-[20mm] print:w-auto print:m-0" 
      style={{ 
        lineHeight: '1.6',
        fontFamily: styles.font,
        fontSize: `${styles.fontSize}pt`,
      }}
    >
      {/* Información de contacto */}
      <header className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex-1">
            {isAuthenticated && data.datos_personales.foto ? (
              <img 
                src={getPhotoUrl(data.datos_personales.foto)}
                alt={data.datos_personales.nombre}
                onError={(e) => {
                  const img = e.target as HTMLImageElement;
                  img.style.display = 'none';
                  const placeholder = document.createElement('div');
                  placeholder.className = 'w-24 h-32 bg-gray-300 rounded border border-gray-300 mb-2 flex items-center justify-center text-gray-500 text-xs';
                  placeholder.textContent = 'FOTO';
                  img.parentElement?.appendChild(placeholder);
                }}
                className="w-24 h-32 object-cover rounded border border-gray-300 mb-2"
              />
            ) : (
              <div className="w-24 h-32 bg-gray-300 rounded border border-gray-300 mb-2 flex items-center justify-center text-gray-500 text-xs">
                FOTO
              </div>
            )}
          </div>
          <h1 style={{ fontSize: `${styles.headingSize}pt` }} className="font-bold mb-2">
            {editable ? (
              <InlineEdit
                value={data.datos_personales.nombre}
                onSave={value => onUpdate?.('datos_personales.nombre', value)}
                className="inline-block"
                textClassName="text-2xl font-bold"
              />
            ) : (
              data.datos_personales.nombre
            )}
          </h1>
          {editable && (
            <span className="text-xs text-gray-400">{t.birthDate}: <InlineEdit value={data.datos_personales.fecha_nacimiento} onSave={value => onUpdate?.('datos_personales.fecha_nacimiento', value)} className="inline-block" textClassName="text-xs text-gray-500" /></span>
          )}
        </div>
        <p className="text-lg mb-4">
          {editable ? (
            <InlineEdit
              value={data.datos_personales.rol_profesional}
              onSave={value => onUpdate?.('datos_personales.rol_profesional', value)}
              className="inline-block"
              textClassName="text-lg font-medium"
            />
          ) : (
            data.datos_personales.rol_profesional
          )}
        </p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            {editable ? (
              <InlineEdit value={data.datos_personales.email} onSave={value => onUpdate?.('datos_personales.email', value)} className="inline-block" textClassName="" />
            ) : (
              <span>{data.datos_personales.email}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            {editable ? (
              <InlineEdit value={data.datos_personales.telefono} onSave={value => onUpdate?.('datos_personales.telefono', value)} className="inline-block" textClassName="" />
            ) : (
              <span>{data.datos_personales.telefono}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            {editable ? (
              <InlineEdit value={data.datos_personales.ciudad} onSave={value => onUpdate?.('datos_personales.ciudad', value)} className="inline-block" textClassName="" />
            ) : (
              <span>{data.datos_personales.ciudad}</span>
            )}
          </div>
        </div>
      </header>

      {/* Resumen Profesional */}
      <section className={`mb-8 ${sc("profile")}`}>
        <h2 style={{ fontSize: `${styles.headingSize}pt` }} className="font-bold mb-4 uppercase">{t.summary}{toggle("profile")}</h2>
        {editable ? (
          <InlineEdit
            value={data.perfil_profesional}
            onSave={(value) => onUpdate?.('perfil_profesional', value)}
            className="relative"
            textClassName="text-gray-700 text-justify"
            multiline={true}
          />
        ) : (
          <p style={{ fontSize: `${styles.fontSize}pt` }} className="text-justify whitespace-pre-line">
            {data.perfil_profesional}
          </p>
        )}
      </section>

      {/* Experiencia y Formación en el orden especificado */}
      {styles.sectionOrder === "experience-first" ? (
        <>
          {(data.experiencia_docente?.length ?? 0) > 0 && renderTeachingSection()}
          {renderExperienceSection()}
          {renderEducationSection()}
        </>
      ) : (
        <>
          {(data.experiencia_docente?.length ?? 0) > 0 && renderTeachingSection()}
          {renderEducationSection()}
          {renderExperienceSection()}
        </>
      )}

      {/* Habilidades Técnicas */}
      <section className={`mb-8 ${sc("skills")}`}>
        <h2 style={{ fontSize: `${styles.headingSize}pt` }} className="font-bold mb-4 uppercase">{t.skills}{toggle("skills")}</h2>
        {data.habilidades_tecnicas.map((skill: any, index: number) => (
          <div key={index} className="space-y-2">
            <p><strong>{t.programmingLanguages}:</strong> {editable ? (
              <InlineEdit value={skill.lenguaje_programacion} onSave={value => onUpdate?.(`habilidades_tecnicas[${index}].lenguaje_programacion`, value)} className="inline-block" textClassName="" />
            ) : skill.lenguaje_programacion}</p>
            <p><strong>{t.tools}:</strong> {editable ? (
              <InlineEdit value={skill.herramientas} onSave={value => onUpdate?.(`habilidades_tecnicas[${index}].herramientas`, value)} className="inline-block" textClassName="" />
            ) : skill.herramientas}</p>
            {Object.entries(skill).map(([key, value]) => {
              if (key === "lenguaje_programacion" || key === "herramientas") return null;
              if (typeof value !== "string" || !value.trim()) return null;
              return <p key={key}><strong>{key}:</strong> {value}</p>;
            })}
          </div>
        ))}
      </section>

      {/* Idiomas */}
      <section className={`mb-8 ${sc("languages")}`}>
        <h2 style={{ fontSize: `${styles.headingSize}pt` }} className="font-bold mb-4 uppercase">{t.languages}{toggle("languages")}</h2>
        {data.idiomas.map((lang: any, index: number) => (
          <div key={index}>
            <p>
              <strong>{editable ? (
                <InlineEdit value={lang.idioma} onSave={value => onUpdate?.(`idiomas[${index}].idioma`, value)} className="inline-block" textClassName="font-bold" />
              ) : lang.idioma}:</strong> {editable ? (
                <InlineEdit value={lang.nivel} onSave={value => onUpdate?.(`idiomas[${index}].nivel`, value)} className="inline-block" textClassName="" />
              ) : lang.nivel}
            </p>
          </div>
        ))}
      </section>

      {/* Carta de Presentación - Siempre visible para editar, oculta en PDF si está vacía */}
      <section className={`mb-8 carta-presentacion-section ${sc("coverLetter")}`} data-has-content={(data.carta_presentacion && data.carta_presentacion.trim() !== "") ? 'true' : 'false'}>
        <h2 style={{ fontSize: `${styles.headingSize}pt` }} className="font-bold mb-4 uppercase">{t.coverLetter}{toggle("coverLetter")}</h2>
        {editable ? (
          <InlineEdit
            value={data.carta_presentacion || ""}
            onSave={(value) => onUpdate?.('carta_presentacion', value)}
            className="relative"
            textClassName="text-justify"
            multiline={true}
          />
        ) : (
          data.carta_presentacion && data.carta_presentacion.trim() !== "" && (
            <p className="text-justify whitespace-pre-line">{data.carta_presentacion}</p>
          )
        )}
      </section>
    </div>
  );
};

export default CVAts;
