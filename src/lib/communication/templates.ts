export type AnnouncementAudience = "students" | "parents" | "both";
export type SampleTemplateId = "school_announcement" | "event_reminder" | "schedule_update";

export interface SampleTemplateField {
  key: string;
  label: string;
  placeholder: string;
  initialValue: string;
  multiline?: boolean;
}

export interface SampleTemplate {
  id: SampleTemplateId;
  label: string;
  category: string;
  body: string;
  fields: SampleTemplateField[];
}

export interface SampleClassOption {
  id: string;
  label: string;
  counts: Record<AnnouncementAudience, number>;
}

export const SAMPLE_TEMPLATES: SampleTemplate[] = [
  {
    id: "school_announcement",
    label: "School announcement · example",
    category: "General",
    body: "Dear {{recipient_name}},\n\n{{announcement}}\n\n— {{school_name}}",
    fields: [
      {
        key: "announcement",
        label: "Announcement",
        placeholder: "Write the school update",
        initialValue: "Classes resume on Monday. We look forward to welcoming everyone back.",
        multiline: true,
      },
      {
        key: "school_name",
        label: "School name",
        placeholder: "School name",
        initialValue: "Aibinu Flexiprep",
      },
    ],
  },
  {
    id: "event_reminder",
    label: "Event reminder · example",
    category: "Events",
    body: "Hello {{recipient_name}},\n\nA reminder that {{event_title}} takes place on {{event_date}} at {{event_time}}. We hope to see you there.\n\n— {{school_name}}",
    fields: [
      {
        key: "event_title",
        label: "Event name",
        placeholder: "e.g. Inter-house sports",
        initialValue: "Inter-house sports",
      },
      {
        key: "event_date",
        label: "Date",
        placeholder: "e.g. Friday",
        initialValue: "Friday",
      },
      {
        key: "event_time",
        label: "Time",
        placeholder: "e.g. 10:00 a.m.",
        initialValue: "10:00 a.m.",
      },
      {
        key: "school_name",
        label: "School name",
        placeholder: "School name",
        initialValue: "Aibinu Flexiprep",
      },
    ],
  },
  {
    id: "schedule_update",
    label: "Schedule update · example",
    category: "School updates",
    body: "Hello {{recipient_name}},\n\nPlease note this change: {{details}}\n\n— {{school_name}}",
    fields: [
      {
        key: "details",
        label: "Schedule change",
        placeholder: "Describe the change",
        initialValue: "The school closing time has changed to 1:30 p.m.",
        multiline: true,
      },
      {
        key: "school_name",
        label: "School name",
        placeholder: "School name",
        initialValue: "Aibinu Flexiprep",
      },
    ],
  },
];

export const SAMPLE_CLASS_OPTIONS: SampleClassOption[] = [
  {
    id: "all",
    label: "All classes · sample",
    counts: { students: 24, parents: 18, both: 36 },
  },
  {
    id: "jss3",
    label: "JSS 3 · sample",
    counts: { students: 8, parents: 7, both: 13 },
  },
  {
    id: "ss2a",
    label: "SS 2 A · sample",
    counts: { students: 6, parents: 5, both: 10 },
  },
];

export function getSampleTemplate(templateId: SampleTemplateId): SampleTemplate {
  const selected = SAMPLE_TEMPLATES.find((template) => template.id === templateId);
  if (selected) return selected;

  const fallback = SAMPLE_TEMPLATES.at(0);
  if (!fallback) throw new Error("At least one sample template is required.");
  return fallback;
}

export function getSampleRecipientCount(audience: AnnouncementAudience, classId: string): number {
  const classOption =
    SAMPLE_CLASS_OPTIONS.find((option) => option.id === classId) ?? SAMPLE_CLASS_OPTIONS[0];
  return classOption?.counts[audience] ?? 0;
}

export function getInitialTemplateValues(template: SampleTemplate): Record<string, string> {
  return Object.fromEntries(template.fields.map((field) => [field.key, field.initialValue]));
}

export function renderSampleTemplate(
  template: SampleTemplate,
  values: Record<string, string>,
): string {
  return template.body.replace(/\{\{([a-z0-9_]+)\}\}/g, (placeholder, key: string) => {
    if (key === "recipient_name") return values[key]?.trim() || "Amina (sample)";
    return values[key]?.trim() || placeholder;
  });
}
