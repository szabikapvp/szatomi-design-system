import type { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";

/** A Remix Icon glyph (remixicon@4.9.1), inheriting `currentColor`. */
export interface IconProps {
  name: string;          // Remix name without the style suffix, e.g. "folder", "terminal-box"; or a full "ri-…" class used as is, e.g. "ri-folder-fill" or "ri-list-unordered" (editor icons have no line/fill pair)
  fill?: boolean;        // use the -fill style (selected / current states); default -line
  size?: number | string;// px; default inherits font-size (16–20px in components)
  label?: string;        // accessible name; omit for decorative icons next to text
}

/** Actions. One `primary` per screen. */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger"; // default "secondary"
  size?: "sm" | "md" | "lg";                                // 32 / 36 / 48px tall (padding 6/12, 8/16, 12/24); default "md"
  kbd?: string;                                             // shortcut hint shown in mono, e.g. "⏎" or "⌘K"
  icon?: string;                                            // Remix name before the label; alone = square icon button (give it aria-label)
  iconEnd?: string;                                         // Remix name after the label, e.g. "arrow-right"
  href?: string;                                            // renders an <a> styled as a button
  children?: ReactNode;
}

/** A labelled single-line text field, set in mono. */
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  label?: string;
  hint?: string;      // muted helper line under the field
  error?: string;     // replaces hint, fills the field accent-subtle, the message itself is set in accent-text
  prefix?: string;    // fixed mono text before the value, e.g. "~/" or "https://"
}

/** The command line: a sigil, a mono input and filtered command hints. */
export interface PromptProps {
  sigil?: string;                                  // default "szatomi"; render the tool name here
  placeholder?: string;
  label?: string;                                  // accessible name; default "Command"
  defaultValue?: string;
  hints?: { cmd: string; desc?: string }[];        // filtered by prefix as the user types
  onSubmit?: (value: string) => void;              // Enter; ↑/↓ choose a hint, Tab completes it
  autoFocus?: boolean;
}

/** A surface that groups related content, with an optional caption header. */
export interface PanelProps {
  title?: string;           // a sentence-case mono caption (never uppercase)
  actions?: ReactNode;      // small buttons on the right of the header
  flush?: boolean;          // 4px body padding, for a List inside
  children?: ReactNode;
}

/** A short mono label for status or category. */
export interface TagProps {
  tone?: "neutral" | "accent" | "warn" | "ok";   // non-neutral tones get a dot
  dot?: boolean;
  children?: ReactNode;
}

/** One row in a List: an index or › marker, a title, mono metadata, trailing content. */
export interface ListRowProps {
  title: ReactNode;
  meta?: ReactNode;
  index?: number | string;   // shown in the lead column; replaced by › when selected
  icon?: string;             // Remix name for the lead column instead of an index
  danger?: boolean;          // destructive row: red text, accent-subtle hover, accent-subtle-active pressed
  trailing?: ReactNode;      // tags, sizes, a key hint
  selected?: boolean;        // current / keyboard-focused item
  href?: string;
  onClick?: () => void;
}
export interface ListProps { children?: ReactNode }

/** The top bar of every szatomi tool. */
export interface NavBarProps {
  logoSrc?: string;                                      // the szatomi wordmark (assets/Logos)
  tool?: string;                                         // the current tool's name, shown as "/ notes"
  homeHref?: string;
  links?: { label: string; href?: string; active?: boolean }[];
  actions?: ReactNode;                                   // right-hand buttons, e.g. the theme switch
}

/** A one-line, terminal-style result message. The message itself takes the tone's colour: ok green, info default text, warn amber, error red. */
export interface StatusLineProps {
  tone?: "ok" | "info" | "warn" | "error";
  action?: ReactNode;
  onDismiss?: () => void;
  children?: ReactNode;
}

/** A group of 2+ mutually exclusive options shown as connected segments; behaves like radio buttons (arrow keys move and select). */
export interface ToggleProps {
  options: (string | { value: string; label: string; icon?: string; disabled?: boolean })[]; // plain strings use the string as value and label
  value?: string;                    // controlled value
  defaultValue?: string;             // uncontrolled start value; default is the first option
  onChange?: (value: string) => void;
  label?: string;                    // accessible name of the group, e.g. "Difficulty"
  size?: "sm" | "md";                // 32 / 36px segments (padding 6/12, 8/16); default "md"
  block?: boolean;                   // fill the width, segments equal
  disabled?: boolean;
}

/** An entity name (hostname, file name, ID) set in bold mono, wherever it appears. */
export interface NameProps { children?: ReactNode }

type Opt = string | { value: string; label: ReactNode; hint?: string; disabled?: boolean };

/** Multi-line mono field; same states as Input. */
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  rows?: number;            // default 4
}

/** Native select styled as a filled field; value in Space Mono Bold. */
export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: Opt[];
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;     // starts empty with this muted, unselectable first option
}

/** A filled 20px box: control off, inverse with a check on. */
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;        // Bold, clickable
  hint?: string;
  indeterminate?: boolean;
}

/** One choice out of a stacked list of native radios. */
export interface RadioGroupProps {
  options: Opt[];
  label?: string;           // group label
  value?: string; defaultValue?: string; onChange?: (value: string) => void;
  inline?: boolean;         // one row
  disabled?: boolean;
  name?: string;
}

/** An on/off setting that applies immediately. 36 × 20 track, radius-sm. */
export interface SwitchProps {
  label?: ReactNode; hint?: string;
  checked?: boolean; defaultChecked?: boolean; onChange?: (on: boolean) => void;
  disabled?: boolean;
}

/** Views of one thing; current tab filled with surface-active. Arrow keys move. */
export interface TabsProps {
  tabs: { value: string; label: string; icon?: string; count?: number | string; content?: ReactNode; disabled?: boolean }[];
  value?: string; defaultValue?: string; onChange?: (value: string) => void;
  label?: string;           // accessible name of the tab list
}

/** A mono path: "szatomi / notes / groceries.md". The last item is the current page. */
export interface BreadcrumbsProps { items: { label: string; href?: string; onClick?: () => void }[]; label?: string }

/** Page numbers with prev/next; collapses to "3 / 12" below 600px. */
export interface PaginationProps {
  pageCount: number;
  page?: number; defaultPage?: number; onChange?: (page: number) => void;
  siblings?: number;        // pages shown each side of the current one; default 1
}

/** A button that opens a floating action list (control fill, 1px border-strong edge). */
export interface MenuProps {
  items: ({ label: string; icon?: string; kbd?: string; onSelect?: () => void; danger?: boolean; disabled?: boolean } | { separator: true })[];
  label?: string;           // text button; omit for a ghost "more" icon button
  icon?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  align?: "start" | "end";
  defaultOpen?: boolean;
  "aria-label"?: string;
}

/** Records in rows; 1px border dividers between rows, caption-style headers. */
export interface TableColumn<R = any> {
  key: string; label: ReactNode;
  mono?: boolean; align?: "left" | "right" | "center"; width?: number | string;
  sortable?: boolean; sortValue?: (row: R) => any;
  primary?: boolean;        // Bold; defaults to the first column when rows are clickable
  render?: (value: any, row: R) => ReactNode;
}
export interface TableProps<R = any> {
  columns: TableColumn<R>[];
  rows: R[];
  rowKey?: string;          // default "id"
  sort?: { key: string; dir: "asc" | "desc" } | null; defaultSort?: { key: string; dir: "asc" | "desc" }; onSort?: (s: { key: string; dir: "asc" | "desc" }) => void; // with onSort you sort the rows yourself
  onRowClick?: (row: R) => void;
  selectedKey?: string | number;
  empty?: ReactNode;        // shown when rows is empty
  dense?: boolean;
  caption?: string;
}

/** Label/value pairs; two columns from 600px. */
export interface KeyValueProps { items: { label: string; value: ReactNode; mono?: boolean }[] }

/** Headings that open secondary detail in place. */
export interface AccordionProps {
  items: { value: string; title: ReactNode; meta?: ReactNode; content: ReactNode }[];
  defaultOpen?: string | string[];
  multiple?: boolean;
}

/** A blocking dialog on surface over the solid scrim. Focus is trapped; Esc closes. */
export interface ModalProps {
  open: boolean;
  onClose?: () => void;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;      // Buttons, main action last
  size?: "sm" | "md" | "lg"; // 360 / 480 / 720px
  alert?: boolean;          // role="alertdialog" for confirmations
  dismissable?: boolean;    // default true: scrim click and Esc close
}

/** A small inverse label for icon-only controls; instant, on hover and focus. */
export interface TooltipProps { content: ReactNode; side?: "top" | "bottom"; open?: boolean; children: ReactNode }

/** Fixed corner stack for StatusLine toasts. */
export interface ToastRegionProps { children?: ReactNode; inline?: boolean }

/** A flat 8px bar with a label and a mono value. */
export interface ProgressProps {
  value: number; max?: number;
  label?: string; valueText?: string; showValue?: boolean;
  tone?: "ok" | "error";
}

/** Terminal spinner (| / - \) with a mono label. Holds still with reduced motion. */
export interface SpinnerProps { label?: string }

/** Centred message for an empty list or panel. */
export interface EmptyStateProps { title?: string; icon?: string; action?: ReactNode; children?: ReactNode }

/** A single key, e.g. <Kbd>esc</Kbd>. */
export interface KbdProps { children?: ReactNode }

/** Code or output in Space Mono on a control fill, with a Copy button. */
export interface CodeBlockProps { code: string; title?: string; lang?: string; lineNumbers?: boolean; wrap?: boolean; copy?: boolean }

/** Ghost icon button that flips between dark and light (ri-sun-line / ri-moon-line). */
export interface ThemeToggleProps { size?: "sm" | "md" | "lg" }

/** Sets data-theme on <html> and remembers it. */
export function setTheme(theme: "dark" | "light"): void;
