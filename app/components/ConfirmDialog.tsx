'use client';

import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from '@mui/material';
import { FiAlertTriangle, FiTrash2, FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import '../../app/styles/dialog.css';

type ConfirmVariant = 'danger' | 'warning' | 'success' | 'info';

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: ConfirmVariant;
  loading?: boolean;
}

const variantConfig: Record<ConfirmVariant, { color: string; muiColor: 'error' | 'warning' | 'success' | 'info'; icon: React.ReactNode }> = {
  danger: { color: '#EF4444', muiColor: 'error', icon: <FiTrash2 className="w-6 h-6 text-red-500" /> },
  warning: { color: '#F59E0B', muiColor: 'warning', icon: <FiAlertTriangle className="w-6 h-6 text-amber-500" /> },
  success: { color: '#22C55E', muiColor: 'success', icon: <FiCheckCircle className="w-6 h-6 text-green-500" /> },
  info: { color: '#3B82F6', muiColor: 'info', icon: <FiArrowRight className="w-6 h-6 text-blue-500" /> },
};

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirmer',
  cancelText = 'Annuler',
  variant = 'warning',
  loading = false,
}: ConfirmDialogProps) {
  const cfg = variantConfig[variant];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ pb: 1 }}>
        <div className="flex items-center gap-3 relative mb-1">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: cfg.color + '15' }}>
            {cfg.icon}
          </div>
          <Typography sx={{ fontSize: '0.95rem', fontWeight: 700 }}>{title}</Typography>
        </div>
      </DialogTitle>
      <DialogContent>
        <Typography sx={{ fontSize: '0.82rem', color: '#6B7280', mt: 0.5 }}>{message}</Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} size="small" disabled={loading} sx={{ textTransform: 'capitalize', fontWeight: 600, fontSize: '0.78rem' }}>
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          size="small"
          color={cfg.muiColor}
          disabled={loading}
          sx={{ textTransform: 'capitalize', fontWeight: 600, fontSize: '0.78rem' }}
        >
          {loading ? 'En cours...' : confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
