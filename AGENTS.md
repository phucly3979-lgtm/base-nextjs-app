# UI guidelines

- Use the existing shadcn components in `@/shadcn/components/ui` instead of
  raw HTML elements when a suitable component exists. Preserve semantic HTML
  for structure and content where there is no suitable component.
- Use Tailwind CSS's built-in sizing and spacing utilities instead of custom
  CSS sizes or arbitrary values.
- Use semantic theme colors defined in `src/app/globals.css`, such as
  `bg-background`, `text-foreground`, and `text-muted-foreground`. Do not
  hardcode colors or use Tailwind palette colors directly.
- Use `next-intl` for user-facing text, including labels, placeholders, image
  alt text, and accessibility text. Add matching keys to both
  `src/translation/messages/en.json` and `src/translation/messages/vi.json`;
  use `getTranslations` or `useTranslations` as appropriate.
