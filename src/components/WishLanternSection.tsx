import {Sparkles} from 'lucide-react';
import {type FormEvent, useRef, useState} from 'react';
import {MAX_WISH_LENGTH, validateWishText} from '../utils/newYear';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = 'ad8fe785-7fb8-4e68-b7d4-95aa293ee3e5';

interface WishLanternSectionProps {
  onLaunchWish: (text: string) => void;
}

export function WishLanternSection({onLaunchWish}: WishLanternSectionProps) {
  const hiddenFormRef = useRef<HTMLFormElement | null>(null);
  const hiddenWishInputRef = useRef<HTMLInputElement | null>(null);

  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'pending' | 'done'>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateWishText(draft);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    const wishText = result.text;
    setError(null);
    setStatus('pending');

    // Launch the purple-blue lantern animation immediately (nothing accumulates below)
    onLaunchWish(wishText);
    setDraft('');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'Afra — 2027 Dileği',
          from_name: 'Afra 2027',
          message: wishText,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
      } | null;

      if (!response.ok || data?.success === false) {
        throw new Error('relay_failed');
      }
    } catch {
      if (hiddenWishInputRef.current && hiddenFormRef.current) {
        hiddenWishInputRef.current.value = wishText;
        hiddenFormRef.current.submit();
      }
    } finally {
      setStatus('done');
    }
  };

  const isPending = status === 'pending';

  return (
    <section
      id="dilekler"
      aria-labelledby="wish-heading"
      className="mx-auto w-full max-w-2xl px-6 py-24 sm:py-28"
    >
      {/* Hidden iframe + native form fallback (never navigates away or reveals recipient) */}
      <iframe
        name="wish-silent-frame"
        title="wish-silent-frame"
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
      />
      <form
        ref={hiddenFormRef}
        action={WEB3FORMS_ENDPOINT}
        method="POST"
        target="wish-silent-frame"
        className="hidden"
        aria-hidden="true"
      >
        <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
        <input type="hidden" name="subject" value="Afra — 2027 Dileği" />
        <input type="hidden" name="from_name" value="Afra 2027" />
        <input ref={hiddenWishInputRef} type="hidden" name="message" value="" />
      </form>

      <div className="border-t border-[#93C5FD]/20 pt-16 text-center">
        <p className="text-xs tracking-[0.14em] text-[#93C5FD]">
          2027
        </p>
        <h2
          id="wish-heading"
          className="mt-3 font-serif text-3xl font-medium text-[#F1F5FF] sm:text-5xl [text-wrap:balance]"
        >
          Bir dilek tut
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#AEB9D8]">
          2027 için aklından geçen bir şeyi yaz.
        </p>

        <form onSubmit={handleSubmit} className="mt-9 text-left" noValidate>
          <label htmlFor="wish-input" className="sr-only">
            Dileğin
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              id="wish-input"
              type="text"
              value={draft}
              maxLength={MAX_WISH_LENGTH}
              disabled={isPending}
              onChange={(e) => {
                setDraft(e.target.value);
                if (error) setError(null);
                if (status === 'done') setStatus('idle');
              }}
              placeholder="Yeni yılda ne olsun?"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'wish-error' : undefined}
              className="min-h-[50px] flex-1 rounded-full border border-[#93C5FD]/28 bg-[#11162E] px-5 py-3 text-sm text-[#F1F5FF] placeholder:text-[#7482AA] transition-colors focus:border-[#60A5FA]/75 focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex min-h-[50px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] px-7 py-3 text-sm font-medium text-[#F8FAFF] shadow-[0_8px_24px_rgba(99,102,241,0.3)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] disabled:cursor-wait disabled:opacity-70"
            >
              <Sparkles className="h-4 w-4" />
              <span>{isPending ? 'Tutuluyor…' : 'Dilek tut'}</span>
            </button>
          </div>

          <div className="mt-3 flex min-h-[22px] items-center justify-between gap-4 px-2">
            {error ? (
              <p id="wish-error" role="alert" className="text-xs text-[#FCA5A5]">
                {error}
              </p>
            ) : status === 'done' ? (
              <p role="status" className="text-xs text-[#93C5FD]">
                Dileğin tutuldu ✨
              </p>
            ) : (
              <span />
            )}
            <span className="tabular-lining text-xs text-[#7482AA]">
              {draft.length}/{MAX_WISH_LENGTH}
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
