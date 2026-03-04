#!/usr/bin/env node

/**
 * Script de vérification des fonts Matter
 * Vérifie que tous les fichiers de font sont présents
 */

const fs = require('fs');
const path = require('path');

const FONT_DIR = path.join(__dirname, '../public/assets/font');

const REQUIRED_FONTS = [
  'Matter-TRIAL-Light.otf',
  'Matter-TRIAL-Regular.otf',
  'Matter-TRIAL-Medium.otf',
  'Matter-TRIAL-SemiBold.otf',
  'Matter-TRIAL-Bold.otf',
  'Matter-TRIAL-Heavy.otf',
  'Matter-TRIAL-Black.otf',
];

const FONT_WEIGHTS = {
  'Matter-TRIAL-Light.otf': 300,
  'Matter-TRIAL-Regular.otf': 400,
  'Matter-TRIAL-Medium.otf': 500,
  'Matter-TRIAL-SemiBold.otf': 600,
  'Matter-TRIAL-Bold.otf': 700,
  'Matter-TRIAL-Heavy.otf': 800,
  'Matter-TRIAL-Black.otf': 900,
};

console.log('🔍 Vérification des fonts Matter...\n');

let allPresent = true;
let totalSize = 0;

REQUIRED_FONTS.forEach((font) => {
  const fontPath = path.join(FONT_DIR, font);
  
  if (fs.existsSync(fontPath)) {
    const stats = fs.statSync(fontPath);
    const sizeKB = (stats.size / 1024).toFixed(2);
    totalSize += stats.size;
    
    console.log(`✅ ${font}`);
    console.log(`   Poids: ${FONT_WEIGHTS[font]}`);
    console.log(`   Taille: ${sizeKB} KB\n`);
  } else {
    console.log(`❌ ${font} - MANQUANT\n`);
    allPresent = false;
  }
});

const totalSizeMB = (totalSize / 1024 / 1024).toFixed(2);

console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log(`📊 Taille totale: ${totalSizeMB} MB`);
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

if (allPresent) {
  console.log('✨ Toutes les fonts Matter sont présentes !\n');
  console.log('📝 Prochaines étapes:');
  console.log('   1. npm run dev');
  console.log('   2. Visitez http://localhost:3000');
  console.log('   3. Consultez FONT_INDEX.md pour la documentation\n');
  process.exit(0);
} else {
  console.log('⚠️  Certaines fonts sont manquantes !');
  console.log('   Assurez-vous que tous les fichiers .otf sont dans:');
  console.log(`   ${FONT_DIR}\n`);
  process.exit(1);
}
