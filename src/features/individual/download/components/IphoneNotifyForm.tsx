import { useId, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import ActionIcon from "../../../../shared/components/ui/ActionIcon";
import { Check, LoaderCircle } from "../../../../shared/components/ui/icons";
import { joinWaitlist } from "../../../../shared/lib/landingApi";

const consentText = "Email me once when Ontiver is ready on the App Store.";

// Reuses the waitlist endpoint, which stores the email address only.
const IphoneNotifyForm = () => {
  const formId = useId();
  const submitting = useRef(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || state === "done" || !consent) return;
    submitting.current = true;
    setState("sending");
    setErrorMessage("");
    try {
      await joinWaitlist(email);
      setState("done");
    } catch (error) {
      setState("error");
      setErrorMessage(
        `We couldn't save your email. Please try again.${error instanceof Error ? ` ${error.message}` : ""}`,
      );
    } finally {
      submitting.current = false;
    }
  }

  const locked = state === "sending" || state === "done";

  return (
    <form className="iphone-notify-form" onSubmit={submit} aria-busy={state === "sending"}>
      <fieldset disabled={locked} className="min-w-0">
        <legend className="sr-only">Get an email when the iPhone app is ready</legend>
        <label htmlFor={`${formId}-email`} className="sr-only">
          Email
        </label>
        <div className="iphone-notify-row">
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            required
            maxLength={320}
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (state === "error") setState("idle");
            }}
            placeholder="you@example.com"
            className="iphone-notify-input"
          />
          <button type="submit" className="button-primary button-on-dark iphone-notify-button">
            {state === "sending" ? (
              <>
                <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
                Saving...
              </>
            ) : state === "done" ? (
              <>
                <Check size={18} aria-hidden="true" />
                Saved
              </>
            ) : (
              <>
                Notify me
                <ActionIcon size={17} aria-hidden="true" />
              </>
            )}
          </button>
        </div>
        <label
          htmlFor={`${formId}-consent`}
          className="mt-4 flex items-start gap-3 text-meta leading-relaxed text-white/75"
        >
          <input
            id={`${formId}-consent`}
            name="consent"
            type="checkbox"
            required
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            className="mt-0.5 size-5 shrink-0 accent-[#22d760]"
          />
          <span>
            {consentText} Read our{" "}
            <Link to="/privacy" className="font-medium text-white underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
      </fieldset>
      <div aria-live="polite">
        {state === "done" ? (
          <p className="mt-3 text-body text-[#9ff0b9]">
            Thank you. We'll email you as soon as the iPhone app is live.
          </p>
        ) : null}
      </div>
      {state === "error" && errorMessage ? (
        <p className="mt-3 text-body text-[#ffb4a8]" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </form>
  );
};

export default IphoneNotifyForm;
