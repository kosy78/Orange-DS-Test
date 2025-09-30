import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  args: {
    label: 'Click me',
    variant: 'primary',
    state: 'default',
  },
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: ['primary', 'secondary'],
    },
    state: {
      control: { type: 'radio' },
      options: ['default', 'hover', 'selected'],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const PrimaryStates: Story = {
  args: {
    variant: 'primary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Button {...args} label="Default" state="default" />
      <Button {...args} label="Hover" state="hover" />
      <Button {...args} label="Selected" state="selected" />
    </div>
  ),
};

export const SecondaryStates: Story = {
  args: {
    variant: 'secondary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Button {...args} label="Default" state="default" />
      <Button {...args} label="Hover" state="hover" />
      <Button {...args} label="Selected" state="selected" />
    </div>
  ),
};
