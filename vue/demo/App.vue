<!--
  A one-page tour of every component. Run it with `npm run dev`.
-->
<script setup lang="ts">
import { ref } from "vue";
import {
  SzAccordion,
  SzBreadcrumbs,
  SzButton,
  SzCheckbox,
  SzCodeBlock,
  SzEmptyState,
  SzGlyph,
  SzIcon,
  SzInput,
  SzKbd,
  SzKeyValue,
  SzList,
  SzListRow,
  SzMenu,
  SzModal,
  SzName,
  SzNavBar,
  SzPagination,
  SzPanel,
  SzProgress,
  SzPrompt,
  SzRadioGroup,
  SzSelect,
  SzSpinner,
  SzStatusLine,
  SzSwitch,
  SzTable,
  SzTabs,
  SzTag,
  SzTextarea,
  SzThemeToggle,
  SzToastRegion,
  SzToggle,
  SzTooltip,
  type SortState,
  type TableColumn,
} from "../src";

interface Host {
  id: string;
  name: string;
  ip: string;
  status: "online" | "stale" | "offline";
  uptime: string;
  days: number;
}

const hosts: Host[] = [
  { id: "h1", name: "homelab-01", ip: "192.168.1.20", status: "online", uptime: "14 d", days: 14 },
  { id: "h2", name: "nas", ip: "192.168.1.30", status: "online", uptime: "61 d", days: 61 },
  { id: "h3", name: "vps-fra-1", ip: "49.12.80.4", status: "stale", uptime: "2 d", days: 2 },
  { id: "h4", name: "pi-garage", ip: "192.168.1.44", status: "offline", uptime: "0 d", days: 0 },
];

const columns: TableColumn<Host>[] = [
  { key: "name", label: "Name", sortable: true },
  { key: "ip", label: "Address" },
  { key: "status", label: "Status" },
  {
    key: "uptime",
    label: "Uptime",
    align: "right",
    sortable: true,
    sortValue: (h) => h.days,
  },
];

const toneOf = { online: "ok", stale: "warn", offline: "accent" } as const;

const tab = ref("overview");
const sort = ref<SortState | null>({ key: "name", dir: "asc" });
const selectedHost = ref("h1");
const page = ref(5);
const difficulty = ref("easy");
const host = ref("homelab-01");
const policy = ref("oldest");
const keepSnapshots = ref(true);
const hidden = ref(false);
const autoSync = ref(true);
const notes = ref("milk\neggs\ncoffee beans");
const folder = ref("notes/2026");
const port = ref("80800");
const openSections = ref(["net"]);
const modalOpen = ref(false);
const toasts = ref([1, 2]);
const lastCommand = ref("");

function dismissToast(id: number) {
  toasts.value = toasts.value.filter((t) => t !== id);
}
</script>

<template>
  <SzNavBar
    tool="hosts"
    :links="[{ label: 'Overview', active: true }, { label: 'Backups' }, { label: 'Settings' }]"
  >
    <template #actions>
      <SzTooltip content="Search">
        <SzButton variant="ghost" size="sm" icon="search" aria-label="Search" />
      </SzTooltip>
      <SzThemeToggle />
    </template>
  </SzNavBar>

  <main class="sz-page demo">
    <SzBreadcrumbs
      :items="[
        { label: 'szatomi', href: '#' },
        { label: 'hosts', href: '#' },
        { label: 'overview' },
      ]"
    />

    <h1 class="h1">Hosts</h1>

    <SzPrompt
      sigil="hosts"
      :hints="[
        { cmd: 'ssh', desc: 'Open a shell on a host' },
        { cmd: 'scan', desc: 'Look for new machines' },
        { cmd: 'status', desc: 'Check every host now' },
      ]"
      @submit="lastCommand = $event"
    />

    <SzStatusLine v-if="lastCommand" tone="info" dismissible @dismiss="lastCommand = ''">
      Ran <SzName>{{ lastCommand }}</SzName> on <SzName>homelab-01</SzName>.
    </SzStatusLine>

    <section class="demo-section">
      <h2 class="body-sm">Actions</h2>
      <div class="sz-row">
        <SzButton variant="primary" icon="play" kbd="⏎">Run</SzButton>
        <SzButton icon="folder-open">Open</SzButton>
        <SzButton variant="ghost">Cancel</SzButton>
        <SzButton variant="danger" icon="delete-bin" @click="modalOpen = true">Delete</SzButton>
        <SzButton disabled>Disabled</SzButton>
        <SzMenu
          label="Actions"
          :items="[
            { label: 'Open', icon: 'folder-open', kbd: '⏎' },
            { label: 'Rename', icon: 'pencil', kbd: 'r' },
            { separator: true },
            { label: 'Delete', icon: 'delete-bin', danger: true },
          ]"
        />
      </div>
      <p class="body-sm">
        Press <SzKbd>⌘</SzKbd> <SzKbd>k</SzKbd> to search. Links read
        <a class="sz-link" href="#">like this</a>. <SzIcon name="terminal-box" />
      </p>
    </section>

    <section class="demo-section">
      <h2 class="body-sm">Navigation and data</h2>
      <SzTabs
        v-model="tab"
        label="Host"
        :tabs="[
          { value: 'overview', label: 'Overview' },
          { value: 'hosts', label: 'Hosts', count: hosts.length },
          { value: 'empty', label: 'Archived' },
        ]"
      >
        <template #overview>
          <SzPanel title="homelab-01">
            <SzKeyValue
              :items="[
                { label: 'Address', value: '192.168.1.20' },
                { label: 'System', value: 'Debian 13' },
                { label: 'Last backup', value: 'today at 03:00' },
              ]"
            />
          </SzPanel>
        </template>
        <template #hosts>
          <SzPanel title="Hosts" flush>
            <SzTable
              v-model:sort="sort"
              :columns="columns"
              :rows="hosts"
              clickable
              :selected-key="selectedHost"
              @row-click="selectedHost = $event.id"
            >
              <template #cell-status="{ row }">
                <SzTag :tone="toneOf[row.status]">{{ row.status }}</SzTag>
              </template>
            </SzTable>
          </SzPanel>
        </template>
        <template #empty>
          <SzPanel>
            <SzEmptyState icon="archive" title="No archived hosts yet">
              Hosts you archive keep their backups.
              <template #action>
                <SzButton variant="primary" icon="add">Add host</SzButton>
              </template>
            </SzEmptyState>
          </SzPanel>
        </template>
      </SzTabs>
      <SzPagination v-model:page="page" :page-count="12" />
      <SzPanel title="Recent" flush>
        <SzList>
          <SzListRow title="groceries.md" meta="edited 2 min ago" :index="1" trailing="1.2 KB" />
          <SzListRow title="homelab-setup.md" meta="edited yesterday" :index="2" selected>
            <template #trailing><SzTag tone="warn">stale</SzTag></template>
          </SzListRow>
          <SzListRow title="Empty trash" meta="14 files · 2.1 MB" icon="delete-bin" danger />
        </SzList>
      </SzPanel>
      <SzPanel flush>
        <SzAccordion
          v-model="openSections"
          :items="[
            {
              value: 'net',
              title: 'Network',
              meta: '2 interfaces',
              content: 'eth0 192.168.1.20 · wg0 10.0.0.2',
            },
            {
              value: 'disks',
              title: 'Disks',
              meta: '3',
              content: 'nvme0 512 GB · sda 4 TB · sdb 4 TB',
            },
          ]"
        />
      </SzPanel>
    </section>

    <section class="demo-section">
      <h2 class="body-sm">Glyphs</h2>
      <SzPanel>
        <div class="sz-row demo-glyphs">
          <SzGlyph name="music-2" />
          <SzGlyph name="moon" />
          <SzGlyph name="notification-3" />
        </div>
      </SzPanel>
    </section>

    <section class="demo-section">
      <h2 class="body-sm">Forms</h2>
      <div class="demo-grid">
        <SzInput v-model="folder" label="Folder" prefix="~/" hint="Relative to your home folder." />
        <SzInput v-model="port" label="Port" error="Must be between 1 and 65535." />
        <SzSelect
          v-model="host"
          label="Host"
          :options="['homelab-01', 'nas', 'vps-fra-1', 'pi-garage']"
        />
        <SzTextarea v-model="notes" label="Notes" :rows="3" />
      </div>
      <div>
        <SzToggle v-model="difficulty" label="Difficulty" :options="['easy', 'medium', 'hard']" />
      </div>
      <SzRadioGroup
        v-model="policy"
        label="When the disk is full"
        :options="[
          { value: 'oldest', label: 'Delete the oldest snapshot', hint: 'Keeps the newest 7.' },
          { value: 'stop', label: 'Stop and warn me' },
        ]"
      />
      <SzCheckbox v-model="keepSnapshots" label="Keep 7 daily snapshots" />
      <SzCheckbox v-model="hidden" label="Include hidden files" hint="Files starting with a dot." />
      <SzSwitch v-model="autoSync" label="Sync automatically" />
    </section>

    <section class="demo-section">
      <h2 class="body-sm">Status</h2>
      <SzStatusLine tone="ok">Saved 3 files.</SzStatusLine>
      <SzStatusLine tone="warn">Backup is 3 days old.</SzStatusLine>
      <SzStatusLine tone="error">
        Couldn’t reach <SzName>homelab-01</SzName>.
        <template #action><SzButton size="sm">Retry</SzButton></template>
      </SzStatusLine>
      <SzProgress label="Syncing notes" :value="12" :max="40" value-text="12 of 40 files" />
      <SzProgress label="Upload to nas" :value="64" tone="error" value-text="Failed at 64%" />
      <SzSpinner label="Connecting to homelab-01" />
      <SzCodeBlock
        title="backup.sh"
        lang="bash"
        line-numbers
        code="restic -r sftp:nas:/backups backup ~/notes&#10;restic forget --keep-daily 7 --prune"
      />
    </section>
  </main>

  <SzModal v-model:open="modalOpen" title="Delete groceries.md?" alert>
    The note and its 3 attachments go to the trash.
    <template #actions>
      <SzButton variant="ghost" @click="modalOpen = false">Cancel</SzButton>
      <SzButton variant="danger" @click="modalOpen = false">Delete</SzButton>
    </template>
  </SzModal>

  <SzToastRegion>
    <SzStatusLine v-if="toasts.includes(1)" tone="ok" dismissible @dismiss="dismissToast(1)">
      Saved <SzName>groceries.md</SzName>.
    </SzStatusLine>
    <SzStatusLine v-if="toasts.includes(2)" tone="error" dismissible @dismiss="dismissToast(2)">
      Couldn’t reach <SzName>nas</SzName>.
    </SzStatusLine>
  </SzToastRegion>
</template>

<style>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  padding-top: var(--space-5);
  padding-bottom: var(--space-8);
}
.demo .h1 {
  margin: 0;
}
.demo-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.demo-section > .body-sm {
  margin: 0;
  color: var(--muted);
}
.demo-glyphs {
  gap: var(--space-6);
}
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space-4);
}
</style>
