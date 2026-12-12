import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/petsData';

type Species = 'Cão' | 'Gato';
type Sector = 'Clínica Veterinária' | 'Banho & Tosa' | 'Loja & Rações';
type Shift = 'Manhã (08h–12h)' | 'Tarde (12h–18h)' | 'Noite (18h–22h)' | 'Domingo (09h–14h)';

export function QuickTriageForm() {
  const [petName, setPetName] = useState('');
  const [species, setSpecies] = useState<Species>('Cão');
  const [sector, setSector] = useState<Sector>('Clínica Veterinária');
  const [shift, setShift] = useState<Shift>('Tarde (12h–18h)');
  const [petNameInvalid, setPetNameInvalid] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const petNameInputRef = useRef<HTMLInputElement | null>(null);

  const trimmedName = petName.trim();
  const previewMessage = `Olá, Pets Geisel! Gostaria de solicitar um atendimento:\n• Pet: ${
    trimmedName || '[Nome do Pet]'
  } (${species})\n• Setor: ${sector}\n• Turno de preferência: ${shift}`;

  const handlePetNameBlur = () => {
    if (petNameInputRef.current) {
      const valid = petNameInputRef.current.checkValidity() && petName.trim().length > 0;
      setPetNameInvalid(!valid);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = petNameInputRef.current;

    if (!input || !input.checkValidity() || petName.trim().length === 0) {
      setPetNameInvalid(true);
      input?.focus();
      return;
    }

    setPetNameInvalid(false);
    const whatsappUrl = buildWhatsAppUrl(previewMessage);
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="triagem" className="bg-[#FAF9F6] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#0F5C54]/15 bg-white shadow-lg">
          <div className="bg-[#0F5C54] px-6 py-7 text-white sm:px-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Atendimento Sem Filas</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
              Triagem Rápida de Agendamento
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">
              Preencha os dados do seu pet em 30 segundos. Montamos a mensagem pronta para o setor
              certo no nosso WhatsApp.
            </p>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            aria-label="Triagem Rápida de Agendamento"
            className="space-y-6 p-6 sm:p-10"
          >
            {/* Pet Name Field */}
            <div>
              <label
                htmlFor="pet-name"
                className="block text-sm font-bold text-[#1C2526]"
              >
                Nome do seu pet <span aria-hidden="true" className="text-[#E07A3F]">*</span>
              </label>
              <span id="pet-name-hint" className="mt-0.5 block text-xs text-[#526063]">
                Ex.: Thor, Luna, Mel, Bob...
              </span>
              <input
                ref={petNameInputRef}
                id="pet-name"
                name="petName"
                type="text"
                required
                minLength={2}
                maxLength={50}
                autoComplete="off"
                enterKeyHint="next"
                value={petName}
                aria-invalid={petNameInvalid}
                aria-describedby={petNameInvalid ? 'pet-name-hint pet-name-error' : 'pet-name-hint'}
                onChange={(e) => {
                  setPetName(e.target.value);
                  if (petNameInvalid && e.target.value.trim().length >= 2) {
                    setPetNameInvalid(false);
                  }
                }}
                onBlur={handlePetNameBlur}
                className={`triage-input mt-2 w-full rounded-xl border px-4 py-3 text-[#1C2526] transition-colors focus:border-[#0F5C54] focus:outline-none ${
                  petNameInvalid
                    ? 'user-invalid-fallback border-[#C53030] bg-[#FFF5F5]'
                    : 'border-[#0F5C54]/25 bg-[#FAF9F6]'
                }`}
                placeholder="Digite o nome do seu pet"
              />
              <div
                id="pet-name-error"
                role="alert"
                className={`field-error-msg mt-2 items-center gap-1.5 text-xs font-medium text-[#C53030] ${
                  petNameInvalid ? '!flex' : ''
                }`}
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Por favor, informe o nome do seu pet (mínimo de 2 letras).</span>
              </div>
            </div>

            {/* Species Radio Group */}
            <fieldset>
              <legend className="text-sm font-bold text-[#1C2526]">Espécie</legend>
              <div className="mt-2 grid grid-cols-2 gap-3">
                {(['Cão', 'Gato'] as Species[]).map((item) => {
                  const checked = species === item;
                  return (
                    <label
                      key={item}
                      className={`flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                        checked
                          ? 'border-[#0F5C54] bg-[#0F5C54]/8 text-[#0F5C54] ring-1 ring-[#0F5C54]'
                          : 'border-[#0F5C54]/20 bg-[#FAF9F6] text-[#526063] hover:border-[#0F5C54]/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="species"
                        value={item}
                        checked={checked}
                        onChange={() => setSpecies(item)}
                        className="accent-[#0F5C54]"
                      />
                      <span>{item === 'Cão' ? '🐶 Cão' : '🐱 Gato'}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Sector Radio Group */}
            <fieldset>
              <legend className="text-sm font-bold text-[#1C2526]">Setor desejado</legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {(
                  ['Clínica Veterinária', 'Banho & Tosa', 'Loja & Rações'] as Sector[]
                ).map((item) => {
                  const checked = sector === item;
                  return (
                    <label
                      key={item}
                      className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                        checked
                          ? 'border-[#0F5C54] bg-[#0F5C54]/8 text-[#0F5C54] ring-1 ring-[#0F5C54]'
                          : 'border-[#0F5C54]/20 bg-[#FAF9F6] text-[#526063] hover:border-[#0F5C54]/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="sector"
                        value={item}
                        checked={checked}
                        onChange={() => setSector(item)}
                        className="accent-[#0F5C54]"
                      />
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Shift Radio Group */}
            <fieldset>
              <legend className="text-sm font-bold text-[#1C2526]">Turno de preferência</legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {(
                  [
                    'Manhã (08h–12h)',
                    'Tarde (12h–18h)',
                    'Noite (18h–22h)',
                    'Domingo (09h–14h)',
                  ] as Shift[]
                ).map((item) => {
                  const checked = shift === item;
                  return (
                    <label
                      key={item}
                      className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                        checked
                          ? 'border-[#0F5C54] bg-[#0F5C54]/8 text-[#0F5C54] ring-1 ring-[#0F5C54]'
                          : 'border-[#0F5C54]/20 bg-[#FAF9F6] text-[#526063] hover:border-[#0F5C54]/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="shift"
                        value={item}
                        checked={checked}
                        onChange={() => setShift(item)}
                        className="accent-[#0F5C54]"
                      />
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Live Message Preview */}
            <div className="rounded-2xl border border-[#0F5C54]/15 bg-[#FAF9F6] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F5C54]">
                Prévia da mensagem para o WhatsApp:
              </p>
              <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#1C2526]">
                {previewMessage}
              </pre>
            </div>

            <button
              type="submit"
              className="flex min-h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#E07A3F] px-6 py-4 text-base font-bold text-white shadow-md transition-all hover:bg-[#C6652E] active:scale-[0.99]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Enviar Solicitação no WhatsApp</span>
            </button>

            {submittedUrl && (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
              >
                <span className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  Solicitação pronta! Se o WhatsApp não abriu automaticamente, clique ao lado:
                </span>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline hover:text-emerald-700"
                >
                  Abrir WhatsApp agora
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
