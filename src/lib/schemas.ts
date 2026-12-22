// The fields of every kind of content. A missing or wrong field stops the build with a clear message.
import { z } from 'zod';
import { getVideoEmbedUrl } from './video.ts';

const day = z.iso.date('Use a real date written like 2027-03-14');
const time = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24-hour time in quotes, like '13:30'");
const link = z.url({ protocol: /^https$/, error: 'Use a full link starting with https://' });
const image = z
  .string()
  .regex(/^\/images\/.+\.(png|jpe?g|webp)$/, 'Use a path like /images/blog/photo.jpg');
const status = z.enum(['draft', 'published']);

export const postSchema = z.strictObject({
  title: z.string().max(100),
  date: day,
  author: z.string().max(60),
  coverImage: image,
  coverImageAlt: z.string().max(150),
  summary: z.string().max(200),
  videoLink: link
    .refine((url) => getVideoEmbedUrl(url) !== null, 'Use a YouTube or Facebook video link')
    .optional(),
  status,
});

export const eventSchema = z.strictObject({
  title: z.string().max(100),
  date: day,
  time,
  venue: z.string().max(100),
  registrationLink: link.optional(),
  status,
});

export const announcementSchema = z
  .strictObject({
    message: z.string().max(200),
    link: link.optional(),
    startDate: day,
    endDate: day,
  })
  .refine((data) => data.startDate <= data.endDate, 'endDate is before startDate');

export const settingsSchema = z.strictObject({
  headline: z.string().max(80),
  tagline: z.string().max(200),
  mission: z.string().max(300),
  commitments: z.array(z.strictObject({ title: z.string().max(40), text: z.string().max(160) })),
  contactEmail: z.email(),
  socialLinks: z.array(z.strictObject({ label: z.string().max(30), url: link })),
});
