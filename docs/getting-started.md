# Getting Started with @revenue-digital/internal-component-library

A step-by-step guide to integrating the NSW DDS component library into your Revenue Digital frontend.

---

## Step 1 — Install the package

### 1a. Get the GitLab Project ID

Open the [internal-component-library project](https://gitlab.com/nsw-department-of-customer-service/nsw-dcs/nswrevenue/revenuedigital/payments-and-finance/internal-component-library) in GitLab. The numeric Project ID is shown below the project name (or under Settings → General).

### 1b. Configure your `.npmrc`

Add to your project's `.npmrc`, replacing `<PROJECT_ID>`:

```
@revenue-digital:registry=https://gitlab.com/api/v4/projects/<PROJECT_ID>/packages/npm/
//gitlab.com/api/v4/projects/<PROJECT_ID>/packages/npm/:_authToken=${CI_JOB_TOKEN}
```

For local dev, create a GitLab Personal Access Token (scope: `read_api`) and add:

```
//gitlab.com/api/v4/projects/<PROJECT_ID>/packages/npm/:_authToken=<YOUR_PAT>
```

### 1c. Install

```bash
npm install @revenue-digital/internal-component-library
```

Ensure these peer dependencies are already in your project:

```bash
npm install react react-dom antd @ant-design/icons @ant-design/pro-table @ant-design/pro-provider styled-components dayjs
```

> `@ant-design/pro-table` and `@ant-design/pro-provider` are only needed if you use `NswProTable`.

---

## Step 2 — Apply the NSW theme

Wrap your app root with antd's `ConfigProvider` using the provided `nswTheme`. This applies all NSW DDS design tokens (colours, typography, spacing, etc.) to every antd component — including the Nsw wrappers.

```tsx
import { ConfigProvider } from 'antd';
import { nswTheme } from '@revenue-digital/internal-component-library/theme';

const App = () => (
  <ConfigProvider theme={nswTheme}>
    {/* Your app here — all antd/Nsw components are now NSW DDS themed */}
  </ConfigProvider>
);
```

That's it. Every `Nsw*` component and every raw `antd` component inside this provider will pick up the NSW DDS tokens.

---

## Step 3 — Use components

Import what you need from the root package:

```tsx
import { NswButton, NswAlert, NswTable } from '@revenue-digital/internal-component-library';
```

### Buttons

```tsx
<NswButton variant="primary">Submit</NswButton>
<NswButton variant="secondary">Cancel</NswButton>
<NswButton variant="danger">Delete</NswButton>
<NswButton variant="ghost">Learn more</NswButton>
```

### Alerts

Always renders with an icon (NSW DDS requirement — never rely on colour alone):

```tsx
<NswAlert type="success" message="Record saved successfully" />
<NswAlert type="error" message="Validation failed" description="Please check the highlighted fields." />
<NswAlert type="warning" message="This action cannot be undone" />
<NswAlert type="info" message="Processing may take up to 24 hours" />
```

### Status badges

```tsx
import { StatusBadge } from '@revenue-digital/internal-component-library';

<StatusBadge type="success">Active</StatusBadge>
<StatusBadge type="error">Overdue</StatusBadge>
<StatusBadge type="pending">Awaiting review</StatusBadge>
```

### Tags with variants

```tsx
import { NswTag } from '@revenue-digital/internal-component-library';

<NswTag variant="success">Approved</NswTag>
<NswTag variant="error">Rejected</NswTag>
<NswTag variant="warning">Pending</NswTag>
<NswTag variant="info">In Progress</NswTag>
```

---

## Step 4 — Build forms

Form controls include built-in `label`, `helperText`, `error`, and `required` props with full ARIA support. You don't need to manually wire up labels or error messages.

### Standalone form controls

```tsx
import { NswInput, NswSelect, NswDatePicker } from '@revenue-digital/internal-component-library';

<NswInput
  label="Business name"
  required
  helperText="As registered with ASIC"
  placeholder="Enter business name"
/>

<NswSelect
  label="State"
  required
  options={[
    { value: 'nsw', label: 'New South Wales' },
    { value: 'vic', label: 'Victoria' },
  ]}
/>

<NswDatePicker label="Effective date" required />
```

### With error state

```tsx
<NswInput
  label="ABN"
  required
  error="Please enter a valid 11-digit ABN"
  value="123"
/>
```

This renders the error with `role="alert"` and links it to the input via `aria-describedby` + `aria-invalid` automatically.

### Using NswForm

`NswForm` defaults to vertical layout with NSW-styled required marks:

```tsx
import { NswForm, NswInput, NswSelect, NswButton } from '@revenue-digital/internal-component-library';

const MyForm = () => {
  const [form] = NswForm.useForm();

  return (
    <NswForm form={form} onFinish={(values) => console.log(values)}>
      <NswForm.Item name="name" rules={[{ required: true, message: 'Name is required' }]}>
        <NswInput label="Full name" required />
      </NswForm.Item>
      <NswForm.Item name="email" rules={[{ type: 'email', message: 'Invalid email' }]}>
        <NswInput label="Email" required />
      </NswForm.Item>
      <NswButton variant="primary" htmlType="submit">Submit</NswButton>
    </NswForm>
  );
};
```

---

## Step 5 — Display data

### Basic table

```tsx
import { NswTable } from '@revenue-digital/internal-component-library';

const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Status', dataIndex: 'status', key: 'status' },
];

<NswTable
  caption="Client list"
  dataSource={[{ key: '1', name: 'Jane Smith', status: 'Active' }]}
  columns={columns}
/>
```

### ProTable (with search, pagination, toolbar)

```tsx
import { NswProTable } from '@revenue-digital/internal-component-library';
import type { ProColumns } from '@revenue-digital/internal-component-library';

type Property = { id: string; address: string; spaces: number; status: string };

const columns: ProColumns<Property>[] = [
  { title: 'Address', dataIndex: 'address' },
  { title: 'Spaces', dataIndex: 'spaces', valueType: 'digit' },
  { title: 'Status', dataIndex: 'status', valueEnum: { active: { text: 'Active' }, inactive: { text: 'Inactive' } } },
];

<NswProTable<Property>
  headerTitle="Properties"
  columns={columns}
  request={async (params) => {
    const data = await fetchProperties(params);
    return { data: data.items, total: data.total, success: true };
  }}
  rowKey="id"
/>
```

### Descriptions (key-value display)

```tsx
import { NswDescriptions } from '@revenue-digital/internal-component-library';
import { Descriptions } from 'antd';

<NswDescriptions title="Property Details" bordered column={1}>
  <Descriptions.Item label="Address">123 George St, Sydney</Descriptions.Item>
  <Descriptions.Item label="Parking spaces">42</Descriptions.Item>
  <Descriptions.Item label="Status"><StatusBadge type="success">Active</StatusBadge></Descriptions.Item>
</NswDescriptions>
```

---

## Step 6 — Build page layouts

```tsx
import { NswLayout, NswMenu, NswBreadcrumb } from '@revenue-digital/internal-component-library';

const { Header, Content, Footer, Sider } = NswLayout;

const Page = () => (
  <NswLayout>
    <Header>
      <NswMenu
        mode="horizontal"
        items={[
          { key: 'home', label: 'Home' },
          { key: 'properties', label: 'Properties' },
        ]}
      />
    </Header>
    <Content style={{ padding: 24 }}>
      <NswBreadcrumb items={[{ title: 'Home' }, { title: 'Properties' }]} />
      {/* Page content */}
    </Content>
    <Footer>© NSW Government</Footer>
  </NswLayout>
);
```

The Layout sub-components automatically add ARIA roles (`banner`, `main`, `contentinfo`, `complementary`).

---

## Step 7 — Use modals and drawers

### Modal

```tsx
import { NswModal, NswButton } from '@revenue-digital/internal-component-library';
import { useState } from 'react';

const [open, setOpen] = useState(false);

<NswButton variant="primary" onClick={() => setOpen(true)}>Open</NswButton>

<NswModal
  title="Confirm deletion"
  open={open}
  onOk={() => { handleDelete(); setOpen(false); }}
  onCancel={() => setOpen(false)}
>
  <p>Are you sure you want to delete this record?</p>
</NswModal>
```

Modals default to `centered` and `destroyOnClose`.

### Drawer

```tsx
import { NswDrawer } from '@revenue-digital/internal-component-library';

<NswDrawer title="Property details" open={open} onClose={() => setOpen(false)}>
  {/* Detail content */}
</NswDrawer>
```

---

## Step 8 — Use design tokens for custom styling

When you need to style something that isn't covered by a component, use `nswTokens` directly to stay on-brand:

```tsx
import { nswTokens } from '@revenue-digital/internal-component-library/theme';

const CustomCard = styled.div`
  padding: ${nswTokens.spacing.lg}px;
  border: ${nswTokens.borders.width}px solid ${nswTokens.grey['03']};
  border-radius: ${nswTokens.borders.radius}px;
  font-family: ${nswTokens.typography.fontFamily};
  box-shadow: ${nswTokens.elevation.sm};
`;
```

Available token categories: `brand`, `grey`, `status`, `interactive`, `spacing`, `typography`, `borders`, `elevation`, `breakpoints`, `transition`, `layout`.

---

## Step 9 — Browse Storybook

Every component has a Storybook story with interactive controls. To explore:

- **Live** — Storybook is auto-deployed to GitLab Pages on every push to `main`
- **Local** — Clone the repo and run:

```bash
cd internal-component-library
npm install
npm run storybook
```

Opens on `http://localhost:6006`.

---

## Quick reference

| I want to... | Use |
|---|---|
| Theme my whole app | `<ConfigProvider theme={nswTheme}>` |
| Show a status label | `<StatusBadge type="success">Active</StatusBadge>` |
| Build a form with validation | `NswForm` + `NswForm.Item` + `NswInput`/`NswSelect`/etc. |
| Show a data table | `NswTable` (basic) or `NswProTable` (search + pagination) |
| Display key-value pairs | `NswDescriptions` |
| Build a page shell | `NswLayout` + `NswLayout.Header` / `.Content` / `.Footer` |
| Show a confirmation dialog | `NswModal` or `NswPopconfirm` |
| Use NSW colours in custom CSS | `nswTokens.brand.dark`, `nswTokens.status.error`, etc. |
| Check available components | Run Storybook or see the [Component Inventory](../README.md#component-inventory) |

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| `401 Unauthorized` on install | Ensure `.npmrc` has a valid PAT with `read_api` scope |
| `404 Not Found` on install | Use the project-level registry URL, not instance-level |
| `ERR_PACKAGE_PATH_NOT_EXPORTED` for `./theme` | Update to ≥ 0.3.0, or import from root: `import { nswTheme } from '@revenue-digital/internal-component-library'` |
| Peer dependency warnings | Install the required peer deps (see Step 1c) |
| `CI_JOB_TOKEN` auth fails in pipeline | Add this project to the consuming project's CI/CD Token Access allowlist |
| Components render unstyled | Ensure `<ConfigProvider theme={nswTheme}>` wraps your app root |
