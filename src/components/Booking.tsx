"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";

const SERVICE_OPTIONS = [
  "Consultation",
  "Cleaning",
  "Smile Assessment",
  "Other",
];

const TIME_OPTIONS = [
  "10:00 AM",
  "11:30 AM",
  "1:00 PM",
  "3:30 PM",
  "5:00 PM",
  "6:30 PM",
];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAY_NAMES = ["S", "M", "T", "W", "T", "F", "S"];

const STEP_LABELS = ["Service", "Date", "Time", "Details"];

const TEXT_FIELDS = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Your full name",
    autoComplete: "name",
  },
  {
    name: "phone",
    label: "Phone",
    type: "tel",
    placeholder: "+20 ___ ___ ____",
    autoComplete: "tel",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "your@email.com",
    autoComplete: "email",
  },
] as const;

const FIELD_CLASS =
  "w-full border-0 border-b border-solid border-ink/18 bg-transparent pt-2 pb-3 font-sans text-[16px] text-ink outline-none transition-colors duration-500 placeholder:text-ink/25 hover:border-ink/35 focus:border-accent";

const FIELD_LABEL_CLASS =
  "mb-1 block text-[10px] font-medium uppercase tracking-[0.22em] text-ink-muted";

type PatientDetails = {
  name: string;
  phone: string;
  email: string;
  notes: string;
};

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export default function Booking() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState("");
  const [viewYear, setViewYear] = useState(() => new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(() => new Date().getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [details, setDetails] = useState<PatientDetails>({
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const calendarCells = useMemo(() => {
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const leadingBlanks = new Date(viewYear, viewMonth, 1).getDay();
    const cellCount = Math.ceil((leadingBlanks + daysInMonth) / 7) * 7;
    return Array.from({ length: cellCount }, (_, index) => {
      const day = index - leadingBlanks + 1;
      return day >= 1 && day <= daysInMonth ? day : null;
    });
  }, [viewYear, viewMonth]);

  const isPastDay = (day: number) =>
    new Date(viewYear, viewMonth, day) < startOfToday();

  const goToPreviousMonth = () => {
    setSelectedDay(null);
    if (viewMonth === 0) {
      setViewYear((year) => year - 1);
      setViewMonth(11);
      return;
    }
    setViewMonth((month) => month - 1);
  };

  const goToNextMonth = () => {
    setSelectedDay(null);
    if (viewMonth === 11) {
      setViewYear((year) => year + 1);
      setViewMonth(0);
      return;
    }
    setViewMonth((month) => month + 1);
  };

  const canContinue =
    (step === 1 && service !== "") ||
    (step === 2 && selectedDay !== null) ||
    (step === 3 && selectedTime !== "") ||
    (step === 4 &&
      details.name.trim() !== "" &&
      details.phone.trim() !== "" &&
      details.email.trim() !== "");

  const updateDetail = (field: keyof PatientDetails, value: string) =>
    setDetails((previous) => ({ ...previous, [field]: value }));

  const resetFlow = () => {
    setStep(1);
    setService("");
    setSelectedDay(null);
    setSelectedTime("");
    setDetails({ name: "", phone: "", email: "", notes: "" });
  };

  const summary = [
    { label: "Service", value: service },
    {
      label: "Date",
      value:
        selectedDay === null
          ? ""
          : `${MONTH_NAMES[viewMonth]} ${selectedDay}, ${viewYear}`,
    },
    { label: "Time", value: selectedTime },
  ];

  return (
    <section id="book" className="scroll-mt-24 py-24 md:py-36">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>Appointments</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-8 font-serif text-[clamp(34px,4.6vw,60px)] leading-[1.02] tracking-[-0.025em] text-ink">
                Booking your visit <em className="italic">should be simple.</em>
              </h2>
            </Reveal>

            <Reveal delay={200}>
              <dl className="mt-12 hidden lg:block">
                {summary.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-6 border-t border-solid border-ink/12 py-4"
                  >
                    <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-ink-muted">
                      {label}
                    </dt>
                    <dd
                      className={`text-right font-serif text-[17px] tracking-[-0.01em] ${
                        value ? "text-ink" : "text-ink/25"
                      }`}
                    >
                      {value || "—"}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={280}>
              <p className="mt-10 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Prototype booking experience — clinic opening soon.
              </p>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-7 lg:col-start-6">
            <div className="border border-solid border-ink/12 bg-card px-6 py-10 md:px-12 md:py-14">
              {step < 5 && (
                <div className="mb-12">
                  <ol className="flex justify-between">
                    {STEP_LABELS.map((label, index) => {
                      const stepNumber = index + 1;
                      const isCurrent = stepNumber === step;
                      const isDone = stepNumber < step;
                      return (
                        <li
                          key={label}
                          className={`flex items-baseline gap-2 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors duration-500 ${
                            isCurrent
                              ? "text-accent"
                              : isDone
                                ? "text-ink"
                                : "text-ink/30"
                          }`}
                        >
                          <span className="font-serif text-[11px] tracking-normal">
                            {String(stepNumber).padStart(2, "0")}
                          </span>
                          <span className="hidden sm:inline">{label}</span>
                        </li>
                      );
                    })}
                  </ol>
                  <div className="relative mt-4 h-px w-full bg-ink/12">
                    <span
                      className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ width: `${((step - 1) / 3) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <div key={step} className="step-in">
                {step === 1 && (
                  <fieldset className="border-none p-0">
                    <legend className="mb-8 font-serif text-[26px] tracking-[-0.01em] text-ink">
                      Choose a service
                    </legend>
                    <div>
                      {SERVICE_OPTIONS.map((option) => {
                        const isSelected = service === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setService(option)}
                            aria-pressed={isSelected}
                            className={`flex w-full cursor-pointer items-center justify-between gap-4 border-0 border-b border-solid bg-transparent py-5 text-left font-sans transition-colors duration-500 ${
                              isSelected
                                ? "border-accent/40"
                                : "border-ink/12 hover:border-ink/30"
                            }`}
                          >
                            <span
                              className={`font-serif text-[21px] tracking-[-0.01em] transition-colors duration-500 ${
                                isSelected ? "text-accent" : "text-ink"
                              }`}
                            >
                              {option}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`size-1.5 shrink-0 rounded-full transition-all duration-500 ${
                                isSelected
                                  ? "bg-accent shadow-[0_0_0_4px_rgba(135,67,75,0.14)]"
                                  : "bg-ink/15"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="mb-8 font-serif text-[26px] tracking-[-0.01em] text-ink">
                      Choose a date
                    </h3>
                    <div className="mb-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={goToPreviousMonth}
                        aria-label="Previous month"
                        className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-solid border-ink/12 bg-transparent transition-colors duration-500 hover:border-ink/35"
                      >
                        <ChevronLeft
                          aria-hidden="true"
                          strokeWidth={1.2}
                          className="size-4 text-ink"
                        />
                      </button>
                      <p
                        aria-live="polite"
                        className="font-serif text-[20px] tracking-[-0.01em] text-ink"
                      >
                        {MONTH_NAMES[viewMonth]} {viewYear}
                      </p>
                      <button
                        type="button"
                        onClick={goToNextMonth}
                        aria-label="Next month"
                        className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-solid border-ink/12 bg-transparent transition-colors duration-500 hover:border-ink/35"
                      >
                        <ChevronRight
                          aria-hidden="true"
                          strokeWidth={1.2}
                          className="size-4 text-ink"
                        />
                      </button>
                    </div>

                    <div aria-hidden="true" className="mt-8 grid grid-cols-7">
                      {WEEKDAY_NAMES.map((weekday, index) => (
                        <span
                          key={index}
                          className="pb-3 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted"
                        >
                          {weekday}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-y-1">
                      {calendarCells.map((day, index) => (
                        <div
                          key={index}
                          className="flex aspect-square items-center justify-center"
                        >
                          {day !== null && (
                            <button
                              type="button"
                              onClick={() => setSelectedDay(day)}
                              disabled={isPastDay(day)}
                              aria-pressed={selectedDay === day}
                              aria-label={`${MONTH_NAMES[viewMonth]} ${day}, ${viewYear}`}
                              className={`flex size-10 items-center justify-center rounded-full border-none font-sans text-[14px] transition-all duration-300 ${
                                selectedDay === day
                                  ? "cursor-pointer bg-accent text-bg"
                                  : isPastDay(day)
                                    ? "cursor-not-allowed bg-transparent text-ink/15"
                                    : "cursor-pointer bg-transparent text-ink hover:bg-champagne/35"
                              }`}
                            >
                              {day}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3 className="mb-8 font-serif text-[26px] tracking-[-0.01em] text-ink">
                      Choose a time
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {TIME_OPTIONS.map((time) => {
                        const isSelected = selectedTime === time;
                        return (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            aria-pressed={isSelected}
                            className={`cursor-pointer rounded-full border border-solid px-6 py-3 font-sans text-[13px] tracking-[0.06em] transition-all duration-500 ${
                              isSelected
                                ? "border-accent bg-accent text-bg"
                                : "border-ink/15 bg-transparent text-ink hover:border-ink/40"
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h3 className="mb-8 font-serif text-[26px] tracking-[-0.01em] text-ink">
                      Your information
                    </h3>
                    <div className="flex flex-col gap-8">
                      {TEXT_FIELDS.map(
                        ({ name, label, type, placeholder, autoComplete }) => (
                          <div key={name}>
                            <label
                              htmlFor={`booking-${name}`}
                              className={FIELD_LABEL_CLASS}
                            >
                              {label}
                              <span aria-hidden="true" className="ml-1 text-accent">
                                *
                              </span>
                            </label>
                            <input
                              id={`booking-${name}`}
                              name={name}
                              type={type}
                              required
                              autoComplete={autoComplete}
                              placeholder={placeholder}
                              value={details[name]}
                              onChange={(event) =>
                                updateDetail(name, event.target.value)
                              }
                              className={FIELD_CLASS}
                            />
                          </div>
                        ),
                      )}

                      <div>
                        <label htmlFor="booking-notes" className={FIELD_LABEL_CLASS}>
                          Notes <span className="text-ink/30">(optional)</span>
                        </label>
                        <textarea
                          id="booking-notes"
                          name="notes"
                          rows={3}
                          placeholder="Anything we should know?"
                          value={details.notes}
                          onChange={(event) =>
                            updateDetail("notes", event.target.value)
                          }
                          className={`${FIELD_CLASS} resize-none`}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="py-6 text-center">
                    <span
                      aria-hidden="true"
                      className="mx-auto block h-px w-16 bg-champagne"
                    />
                    <h3 className="mt-10 font-serif text-[clamp(28px,3.4vw,40px)] leading-[1.05] tracking-[-0.02em] text-ink">
                      Appointment request <em className="italic">received.</em>
                    </h3>
                    <p className="mx-auto mt-7 max-w-[42ch] text-[16px] leading-[1.75] text-ink-muted">
                      We&apos;ll contact you to confirm the appointment once the
                      clinic schedule is available.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={resetFlow}
                      className="mt-12"
                    >
                      Start a new request
                    </Button>
                  </div>
                )}
              </div>

              {step < 5 && (
                <div className="mt-12 flex items-center justify-between border-t border-solid border-ink/12 pt-8">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((current) => current - 1)}
                      className="group flex cursor-pointer items-center gap-2.5 border-none bg-transparent font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted transition-colors duration-500 hover:text-ink"
                    >
                      <ArrowLeft
                        aria-hidden="true"
                        strokeWidth={1.3}
                        className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1"
                      />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}
                  <Button
                    type="button"
                    size="sm"
                    disabled={!canContinue}
                    onClick={() => setStep((current) => current + 1)}
                  >
                    {step === 4 ? "Submit Request" : "Continue"}
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/button:translate-x-1"
                    />
                  </Button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
