// Fixed Component Library - Central Export
// This file exports all allowed components for the AI agent

export { Button, type ButtonProps } from './Button';
export { Card, type CardProps } from './Card';
export { Input, type InputProps } from './Input';
export { Table, type TableProps, type TableColumn } from './Table';
export { Modal, type ModalProps } from './Modal';
export { Sidebar, type SidebarProps, type SidebarItem } from './Sidebar';
export { Navbar, type NavbarProps } from './Navbar';
export { Chart, type ChartProps, type ChartDataPoint } from './Chart';

// Component whitelist for validation
export const ALLOWED_COMPONENTS = [
  'Button',
  'Card',
  'Input',
  'Table',
  'Modal',
  'Sidebar',
  'Navbar',
  'Chart',
] as const;

export type AllowedComponent = typeof ALLOWED_COMPONENTS[number];
