/** Shared types for the szatomi Vue components. */

/** An option for Select, RadioGroup and Toggle. A plain string is used as both value and label. */
export type Option =
  | string
  | {
      value: string;
      label: string;
      hint?: string;
      icon?: string;
      disabled?: boolean;
    };

/** The normalised form of an Option. */
export interface NormalisedOption {
  value: string;
  label: string;
  hint?: string;
  icon?: string;
  disabled?: boolean;
}

export type Tone = "ok" | "info" | "warn" | "error";

export interface SortState {
  key: string;
  dir: "asc" | "desc";
}

export interface TableColumn<Row = Record<string, unknown>> {
  key: string;
  label: string;
  /** Set the column in Space Mono (addresses, sizes, times). */
  mono?: boolean;
  align?: "left" | "right" | "center";
  width?: string;
  sortable?: boolean;
  /** The value to sort by, when it differs from what is shown. */
  sortValue?: (row: Row) => unknown;
  /** Bold. Defaults to the first column when rows are clickable. */
  primary?: boolean;
}

export interface MenuItem {
  label: string;
  icon?: string;
  kbd?: string;
  danger?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface MenuSeparator {
  separator: true;
}

export interface TabItem {
  value: string;
  label: string;
  icon?: string;
  count?: number | string;
  disabled?: boolean;
}

export interface Crumb {
  label: string;
  href?: string;
}

export interface NavLink {
  label: string;
  href?: string;
  active?: boolean;
}

export interface PromptHint {
  cmd: string;
  desc?: string;
}

export interface AccordionItem {
  value: string;
  title: string;
  meta?: string;
  /** Plain text content. For rich content use the slot named after `value`. */
  content?: string;
}

export interface KeyValueItem {
  label: string;
  value: string | number;
  mono?: boolean;
}
