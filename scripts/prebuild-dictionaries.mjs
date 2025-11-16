import fs from 'fs/promises';
import path from 'path';

const locales = ['pt-BR', 'es-ES', 'en-US'];
const messagesBaseDir = path.resolve('apps/frontend/src/messages');
const outputDir = path.resolve('apps/frontend/src/dictionaries');

const dictionaryStructure = [
  { key: 'header', path: 'header' },
  { key: 'hero', path: 'homepage.hero' },
  { key: 'footer', path: 'footer' },
  { key: 'map', path: 'homepage.map' },
  { key: 'language_switcher', path: 'language_switcher' },
];

function setNestedValue(obj, pathStr, value) {
  const keys = pathStr.split('.');
  let current = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!current[key]) {
      current[key] = {};
    }
    current = current[key];
  }
  const lastKey = keys[keys.length - 1];
  current[lastKey] = { ...current[lastKey], ...value };
}

async function assembleDictionaries() {
  console.log('🚀 [Pre-build] Iniciando ensamblaje de diccionarios...');
  try {
    await fs.rm(outputDir, { recursive: true, force: true }).catch(() => {});
    await fs.mkdir(outputDir, { recursive: true });

    for (const locale of locales) {
      const finalDictionary = {};
      console.log(`\n🔎 Procesando idioma: ${locale}`);

      for (const mapping of dictionaryStructure) {
        const filePath = path.join(messagesBaseDir, locale, `${mapping.key}.json`);
        try {
          const fileContent = await fs.readFile(filePath, 'utf-8');
          const messageObject = JSON.parse(fileContent);
          setNestedValue(finalDictionary, mapping.path, messageObject);
          console.log(`  ✅ Ensamblado: ${mapping.key}.json -> ${mapping.path}`);
        } catch (e) {
          if (e.code === 'ENOENT') {
            console.warn(`  ⚠️  Advertencia: Archivo no encontrado ${filePath}. Saltando.`);
          } else {
            console.error(`  ❌ Error: No se pudo leer o parsear el archivo ${filePath}.`);
            throw e;
          }
        }
      }
      const outputPath = path.join(outputDir, `${locale}.json`);
      await fs.writeFile(outputPath, JSON.stringify(finalDictionary, null, 2));
      const relativePath = path.relative(process.cwd(), outputPath);
      console.log(`  ✨ Diccionario para '${locale}' generado en: ${relativePath}`);
    }
    console.log('\n🎉 [Pre-build] ¡Todos los diccionarios generados con éxito!');
  } catch (error) {
    console.error('\n💥 [Pre-build] Error crítico durante el ensamblaje.', error.message);
    process.exit(1);
  }
}

assembleDictionaries();
