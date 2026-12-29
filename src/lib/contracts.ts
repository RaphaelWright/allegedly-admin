import { z } from "zod";

// What /v1/admin answers. The API lives in the allegedly repository, in
// apps/api/src/admin.ts. Change both together.
const at = z.iso.datetime();
const page = <T extends z.ZodType>(item: T) =>
  z.object({
    page: z.number().int(),
    more: z.boolean(),
    items: z.array(item),
  });

export const me = z.object({
  name: z.string().nullable(),
  openReports: z.number().int(),
});
const n = z.number().int();
export const overview = z.object({
  accounts: n,
  newAccounts: n,
  suspended: n,
  stories: n,
  published: n,
  newVersions: n,
  takenDown: n,
  workingLinks: n,
  guests: n,
  newGuests: n,
  comments: n,
  cases: n,
  openReports: n,
  newReports: n,
  files: n,
  bytes: z.number(),
});
export const action = z.object({
  id: z.uuid(),
  by: z.string(),
  kind: z.string(),
  why: z.string().nullable(),
  note: z.string(),
  story: z.uuid().nullable(),
  account: z.uuid().nullable(),
  report: z.uuid().nullable(),
  at,
});
export type Action = z.infer<typeof action>;
export const log = page(action);

const person = {
  id: z.uuid(),
  username: z.string().nullable(),
  displayName: z.string().nullable(),
};
export const accounts = page(
  z.object({
    ...person,
    agreedAt: at.nullable(),
    suspendedAt: at.nullable(),
    stories: n,
  }),
);
/** Never a title. Titles only come with an opened story. */
export const story = z.object({
  id: z.uuid(),
  slides: n,
  updatedAt: at,
  owner: z.object({ ...person, suspended: z.boolean() }),
  publishedAt: at.nullable(),
  version: n.nullable(),
  openable: z.boolean(),
  removedAt: at.nullable(),
  removedReason: z.string().nullable(),
  workingLinks: n,
  guests: n,
  comments: n,
  openReports: n,
});
export type Story = z.infer<typeof story>;
export const account = z.object({
  ...person,
  subject: z.string(),
  aesthetic: z.string().nullable(),
  agreedAt: at.nullable(),
  suspendedAt: at.nullable(),
  suspendedReason: z.string().nullable(),
  admin: z.boolean(),
  cases: n,
  files: n,
  bytes: z.number(),
  storyCount: n,
  stories: z.array(story),
  actions: z.array(action),
});
const report = z.object({
  id: z.uuid(),
  story: z.uuid().nullable(),
  version: n,
  reason: z.string(),
  aboutMe: z.boolean(),
  urgent: z.boolean(),
  wantsReply: z.boolean(),
  outcome: z.string().nullable(),
  closedAt: at.nullable(),
  createdAt: at,
  takenDown: z.boolean(),
  suspended: z.boolean(),
});
export type Report = z.infer<typeof report>;
export const reports = page(report);
export const reportDetail = report.extend({
  details: z.string(),
  email: z.string().nullable(),
  /** Leaks only: where the copy was, its code, and the guest it belongs to. */
  place: z.string().nullable().default(null),
  code: z.string().nullable().default(null),
  guest: z
    .object({
      name: z.string().nullable(),
      removed: z.boolean(),
      account: z.object({ ...person, suspended: z.boolean() }).nullable(),
    })
    .nullable()
    .default(null),
  about: story.nullable(),
  actions: z.array(action),
});
export const storyDetail = story.extend({
  reports: z.array(report),
  actions: z.array(action),
});

export const exhibit = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("text"), text: z.string() }),
  z.object({ kind: z.literal("sticker"), text: z.string() }),
  z.object({
    kind: z.literal("hidden"),
    text: z.string(),
    effect: z.string(),
  }),
  z.object({ kind: z.literal("person"), name: z.string(), role: z.string() }),
  z.object({ kind: z.literal("poll"), options: z.array(z.string()) }),
  z.object({ kind: z.literal("image"), asset: z.uuid(), text: z.string() }),
  z.object({
    kind: z.literal("voice"),
    asset: z.uuid(),
    title: z.string(),
    text: z.string(),
  }),
  z.object({
    kind: z.literal("drawing"),
    text: z.string(),
    width: z.number(),
    height: z.number(),
    strokes: z.array(
      z.object({
        color: z.string(),
        size: z.number(),
        points: z.array(z.number()),
      }),
    ),
  }),
]);
export type Exhibit = z.infer<typeof exhibit>;
export const opened = z.object({
  version: n,
  publishedAt: at,
  title: z.string(),
  slides: z.array(z.object({ number: n, items: z.array(exhibit) })),
  comments: z.array(
    z.object({
      id: z.uuid(),
      name: z.string(),
      text: z.string(),
      createdAt: at,
      creator: z.boolean(),
    }),
  ),
});
export type Opened = z.infer<typeof opened>;
export const found = z.object({ id: z.uuid() });
