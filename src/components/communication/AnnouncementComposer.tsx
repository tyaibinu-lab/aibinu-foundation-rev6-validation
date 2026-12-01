import { useState } from "react";
import { MessageCircle, Send, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  getInitialTemplateValues,
  getSampleRecipientCount,
  getSampleTemplate,
  renderSampleTemplate,
  SAMPLE_CLASS_OPTIONS,
  SAMPLE_TEMPLATES,
  type AnnouncementAudience,
  type SampleTemplateId,
} from "@/lib/communication/templates";

const AUDIENCE_OPTIONS: { value: AnnouncementAudience; label: string }[] = [
  { value: "students", label: "Students" },
  { value: "parents", label: "Parents" },
  { value: "both", label: "Both" },
];

export function AnnouncementComposer() {
  const [audience, setAudience] = useState<AnnouncementAudience>("students");
  const [classId, setClassId] = useState("all");
  const [templateId, setTemplateId] = useState<SampleTemplateId>("school_announcement");
  const [values, setValues] = useState<Record<string, string>>(() =>
    getInitialTemplateValues(getSampleTemplate("school_announcement")),
  );

  const template = getSampleTemplate(templateId);
  const recipientCount = getSampleRecipientCount(audience, classId);
  const message = renderSampleTemplate(template, values);

  function chooseTemplate(value: string) {
    const nextTemplate = SAMPLE_TEMPLATES.find((candidate) => candidate.id === value);
    if (!nextTemplate) return;
    setTemplateId(nextTemplate.id);
    setValues(getInitialTemplateValues(nextTemplate));
  }

  function updateField(key: string, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="space-y-6">
      <section
        role="status"
        className="flex items-start gap-3 border-l-4 border-accent bg-muted p-4"
        aria-label="WhatsApp setup status"
      >
        <MessageCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
        <div>
          <p className="font-semibold text-foreground">WhatsApp sending is off</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            The organisation-profile number field and WhatsApp Business connection are not set up
            yet.
          </p>
        </div>
      </section>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
        <section
          aria-labelledby="announcement-heading"
          className="rounded-md border border-border p-4 sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 id="announcement-heading" className="text-lg font-semibold text-foreground">
                New announcement
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose an audience and prepare the message.
              </p>
            </div>
            <Badge variant="outline">Preview only</Badge>
          </div>

          <div className="mt-6 space-y-5">
            <div className="space-y-2">
              <Label>Audience</Label>
              <div role="group" aria-label="Message audience" className="flex flex-wrap gap-2">
                {AUDIENCE_OPTIONS.map((option) => (
                  <Button
                    key={option.value}
                    type="button"
                    size="sm"
                    variant={audience === option.value ? "default" : "outline"}
                    aria-pressed={audience === option.value}
                    onClick={() => setAudience(option.value)}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="announcement-class">Class</Label>
              <Select value={classId} onValueChange={setClassId}>
                <SelectTrigger id="announcement-class" aria-label="Class">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SAMPLE_CLASS_OPTIONS.map((option) => (
                    <SelectItem key={option.id} value={option.id}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-start gap-3 border-y border-border py-3">
              <UsersRound aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  {recipientCount} sample {recipientCount === 1 ? "recipient" : "recipients"}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  Illustrative count only. No student or parent contact records are loaded.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label htmlFor="announcement-template">Template</Label>
                <Badge variant="secondary">Example · not WhatsApp-approved</Badge>
              </div>
              <Select value={templateId} onValueChange={chooseTemplate}>
                <SelectTrigger id="announcement-template" aria-label="Template">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SAMPLE_TEMPLATES.map((sample) => (
                    <SelectItem key={sample.id} value={sample.id}>
                      {sample.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {template.fields.map((field) => (
              <div key={field.key} className="space-y-2">
                <Label htmlFor={`template-field-${field.key}`}>{field.label}</Label>
                {field.multiline ? (
                  <Textarea
                    id={`template-field-${field.key}`}
                    value={values[field.key] ?? ""}
                    placeholder={field.placeholder}
                    rows={4}
                    maxLength={1200}
                    onChange={(event) => updateField(field.key, event.target.value)}
                  />
                ) : (
                  <Input
                    id={`template-field-${field.key}`}
                    value={values[field.key] ?? ""}
                    placeholder={field.placeholder}
                    maxLength={120}
                    onChange={(event) => updateField(field.key, event.target.value)}
                  />
                )}
              </div>
            ))}

            <div className="space-y-2 border-t border-border pt-4">
              <Button
                type="button"
                disabled
                aria-describedby="announcement-send-status"
                title="WhatsApp sending is not set up yet."
              >
                <Send aria-hidden="true" />
                Send announcement
              </Button>
              <p id="announcement-send-status" className="text-xs text-muted-foreground">
                Sending stays off until the organisation number, WhatsApp connection, and message
                tracking are set up.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="preview-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="preview-heading" className="text-lg font-semibold text-foreground">
                Message preview
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {template.category} · example text
              </p>
            </div>
            <Badge variant="outline">Sample</Badge>
          </div>

          <div className="rounded-md border border-border bg-muted p-4 sm:p-5">
            <p className="text-xs font-medium text-muted-foreground">WhatsApp message</p>
            <p
              aria-label="Rendered message preview"
              className="mt-3 whitespace-pre-wrap break-words rounded-md border border-border bg-card p-4 text-sm leading-relaxed text-card-foreground"
            >
              {message}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              This preview uses sample content and does not send or save a message.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
