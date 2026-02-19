import type { Meta, StoryObj } from '@storybook/react';
import { NswTypography, NswTitle, NswText, NswParagraph, NswLink } from './NswTypography';
import { Divider } from 'antd';

const meta: Meta<typeof NswTypography> = {
  title: 'NSW Components/Typography',
  component: NswTypography,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
NSW DDS typography using Public Sans font family.

Typography is configured via the Ant Design theme to use NSW DDS tokens:
- Font family: Public Sans
- Heading sizes follow NSW DDS scale
- Colors use NSW grey palette
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof NswTypography>;

export const Headings: Story = {
  render: () => (
    <div>
      <NswTitle>h1. NSW Design System</NswTitle>
      <NswTitle level={2}>h2. Section Heading</NswTitle>
      <NswTitle level={3}>h3. Subsection Heading</NswTitle>
      <NswTitle level={4}>h4. Card Heading</NswTitle>
      <NswTitle level={5}>h5. Small Heading</NswTitle>
    </div>
  ),
};

export const BodyText: Story = {
  render: () => (
    <div style={{ maxWidth: 600 }}>
      <NswParagraph>
        This is standard body text using Public Sans font. The NSW Design System
        recommends using 16px (1rem) as the base font size for optimal readability
        across devices.
      </NswParagraph>
      <NswParagraph>
        <NswText strong>Bold text</NswText> is used for emphasis.{' '}
        <NswText type="secondary">Secondary text</NswText> is used for less important information.
      </NswParagraph>
    </div>
  ),
};

export const TextVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <NswText>Default text</NswText>
      <NswText strong>Strong/Bold text</NswText>
      <NswText type="secondary">Secondary text</NswText>
      <NswText type="success">Success text</NswText>
      <NswText type="warning">Warning text</NswText>
      <NswText type="danger">Danger text</NswText>
      <NswText disabled>Disabled text</NswText>
      <NswText mark>Marked/Highlighted text</NswText>
      <NswText code>Code text</NswText>
      <NswText keyboard>Keyboard text</NswText>
      <NswText underline>Underlined text</NswText>
      <NswText delete>Deleted text</NswText>
    </div>
  ),
};

export const Links: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <NswLink href="#">Default link</NswLink>
      <NswLink href="#" type="secondary">Secondary link</NswLink>
      <NswParagraph>
        Links can also appear <NswLink href="#">inline within text</NswLink> like this.
      </NswParagraph>
    </div>
  ),
};

export const CompleteExample: Story = {
  render: () => (
    <div style={{ maxWidth: 700 }}>
      <NswTitle>Payment Summary</NswTitle>
      <NswParagraph type="secondary">
        Review your payment details before submitting.
      </NswParagraph>
      
      <Divider />
      
      <NswTitle level={3}>Transaction Details</NswTitle>
      <NswParagraph>
        <NswText strong>PRN:</NswText> PRN-001234<br />
        <NswText strong>Amount:</NswText> $1,250.00<br />
        <NswText strong>Status:</NswText> <NswText type="success">Completed</NswText>
      </NswParagraph>
      
      <NswTitle level={3}>Notes</NswTitle>
      <NswParagraph>
        This transaction was automatically allocated to account{' '}
        <NswText code>ACC-789456</NswText>. For questions, please{' '}
        <NswLink href="#">contact support</NswLink>.
      </NswParagraph>
    </div>
  ),
};
