/**
 * Types pour les composants UI
 */

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ComponentType<any>;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface DialogState {
  isOpen: boolean;
  data?: any;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export interface DataTableColumn<T> {
  key: keyof T | 'actions';
  header: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  render?: (row: T) => React.ReactNode;
}
