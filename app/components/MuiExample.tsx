'use client';

import React from 'react';
import {
  Button,
  Card,
  CardContent,
  Typography,
  Stack,
  Box,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import DeleteIcon from '@mui/icons-material/Delete';
import { Input } from '@/app/components/ui/input';
import { Textarea } from '@/app/components/ui/textarea';

export default function MuiExample() {
  return (
    <Box sx={{ p: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h3" component="h1" gutterBottom>
          Material-UI Demo
        </Typography>
        
        <Card>
          <CardContent>
            <Typography variant="h5" component="h2" gutterBottom>
              Welcome to MUI
            </Typography>
            <Typography color="text.secondary" paragraph>
              Material-UI a été installé avec succès dans votre projet Next.js !
            </Typography>
            
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Button variant="contained" endIcon={<SendIcon />}>
                Envoyer
              </Button>
              <Button variant="outlined" startIcon={<DeleteIcon />}>
                Supprimer
              </Button>
              <Button variant="text">Annuler</Button>
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Formulaire exemple
            </Typography>
            <Stack spacing={2}>
              <Input label="Nom" />
              <Input label="Email" type="email" />
              <Textarea label="Message" rows={4} />
              <Button variant="contained" color="primary">
                Soumettre
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
