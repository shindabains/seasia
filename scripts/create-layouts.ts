import * as fs from 'fs';
import * as path from 'path';

const APP_DIR = path.join(process.cwd(), 'src', 'app');
const EXCLUDED_DIRS = ['api', 'admin', 'data', 'components'];

// Generate layout template with service slug
function generateLayoutTemplate(serviceSlug: string): string {
  return `import { ServiceMetadataLayout } from "@/app/components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
  const { generateServiceMetadata } = await import("@/app/components/layout/ServiceMetadataLayout");
  return generateServiceMetadata('${serviceSlug}');
}

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ServiceMetadataLayout serviceSlug="${serviceSlug}">
      {children}
    </ServiceMetadataLayout>
  );
}
`;
}

function getAllDirectories(dir: string, baseDir: string = dir): string[] {
  const directories: string[] = [];
  
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const relativePath = path.relative(baseDir, fullPath);
      const dirName = entry.name;
      
      // Skip excluded directories
      if (EXCLUDED_DIRS.includes(dirName)) {
        continue;
      }
      
      // Skip hidden files/directories
      if (dirName.startsWith('.')) {
        continue;
      }
      
      if (entry.isDirectory()) {
        directories.push(fullPath);
        // Recursively get subdirectories
        directories.push(...getAllDirectories(fullPath, baseDir));
      }
    }
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error);
  }
  
  return directories;
}

function getServiceSlug(dirPath: string): string {
  // Get the relative path from APP_DIR
  const relativePath = path.relative(APP_DIR, dirPath);
  const dirName = path.basename(relativePath);
  
  // If the directory name is a dynamic route (starts with [), use the parent directory
  if (dirName.startsWith('[') && dirName.endsWith(']')) {
    const parentPath = path.dirname(relativePath);
    const parentDir = path.basename(parentPath);
    // If parent is not empty and not the root, use parent, otherwise use the dynamic route name without brackets
    if (parentDir && parentDir !== '.') {
      return parentDir;
    }
    // Remove brackets from dynamic route name
    return dirName.slice(1, -1);
  }
  
  // Return the directory name as the slug
  return dirName;
}

function createLayoutFile(dirPath: string, updateExisting: boolean = false): void {
  const layoutPath = path.join(dirPath, 'layout.tsx');
  const layoutJsPath = path.join(dirPath, 'layout.js');
  const layoutJsxPath = path.join(dirPath, 'layout.jsx');
  
  // Check if layout.js or layout.jsx exists (we'll skip these to avoid conflicts)
  if (fs.existsSync(layoutJsPath) || fs.existsSync(layoutJsxPath)) {
    console.log(`⏭️  Skipping ${path.relative(APP_DIR, dirPath)} - layout.js/jsx already exists`);
    return;
  }
  
  // Check if layout.tsx already exists
  if (fs.existsSync(layoutPath) && !updateExisting) {
    console.log(`⏭️  Skipping ${path.relative(APP_DIR, dirPath)} - layout.tsx already exists`);
    return;
  }
  
  // Check if directory has a page file (only create layout for directories with pages)
  const hasPageFile = 
    fs.existsSync(path.join(dirPath, 'page.tsx')) ||
    fs.existsSync(path.join(dirPath, 'page.ts')) ||
    fs.existsSync(path.join(dirPath, 'page.jsx')) ||
    fs.existsSync(path.join(dirPath, 'page.js'));
  
  if (!hasPageFile) {
    // Check subdirectories - if any subdirectory has a page, we should create layout
    const hasSubPage = checkForSubPages(dirPath);
    if (!hasSubPage) {
      return; // Skip directories without pages
    }
  }
  
  // Get the service slug from the directory name
  const serviceSlug = getServiceSlug(dirPath);
  const template = generateLayoutTemplate(serviceSlug);
  
  try {
    fs.writeFileSync(layoutPath, template, 'utf-8');
    const action = updateExisting ? 'Updated' : 'Created';
    console.log(`✅ ${action} ${path.relative(APP_DIR, layoutPath)}`);
  } catch (error) {
    console.error(`❌ Error creating/updating layout.tsx in ${dirPath}:`, error);
  }
}

function checkForSubPages(dirPath: string): boolean {
  try {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const subDirPath = path.join(dirPath, entry.name);
        if (checkForSubPages(subDirPath)) {
          return true;
        }
      } else if (entry.isFile()) {
        const fileName = entry.name;
        if (fileName.startsWith('page.')) {
          return true;
        }
      }
    }
  } catch (error) {
    // Ignore errors
  }
  return false;
}

function main() {
  // Check if --update flag is passed
  const updateExisting = process.argv.includes('--update') || process.argv.includes('-u');
  
  console.log('🚀 Starting layout.tsx creation script...\n');
  console.log(`📁 Scanning directory: ${APP_DIR}`);
  console.log(`🚫 Excluding directories: ${EXCLUDED_DIRS.join(', ')}`);
  console.log(`🔄 Update existing: ${updateExisting ? 'Yes' : 'No'}\n`);
  
  if (!fs.existsSync(APP_DIR)) {
    console.error(`❌ Error: ${APP_DIR} does not exist!`);
    process.exit(1);
  }
  
  const directories = getAllDirectories(APP_DIR);
  console.log(`📊 Found ${directories.length} directories to process\n`);
  
  let createdCount = 0;
  let updatedCount = 0;
  let skippedCount = 0;
  
  for (const dir of directories) {
    const layoutPath = path.join(dir, 'layout.tsx');
    const layoutJsPath = path.join(dir, 'layout.js');
    const layoutJsxPath = path.join(dir, 'layout.jsx');
    
    // Skip if layout.js/jsx exists
    if (fs.existsSync(layoutJsPath) || fs.existsSync(layoutJsxPath)) {
      skippedCount++;
      continue;
    }
    
    const existedBefore = fs.existsSync(layoutPath);
    createLayoutFile(dir, updateExisting);
    
    if (fs.existsSync(layoutPath)) {
      if (existedBefore && updateExisting) {
        updatedCount++;
      } else if (!existedBefore) {
        createdCount++;
      } else {
        skippedCount++;
      }
    } else {
      skippedCount++;
    }
  }
  
  console.log(`\n✨ Script completed!`);
  if (updateExisting) {
    console.log(`✅ Created: ${createdCount} layout files`);
    console.log(`🔄 Updated: ${updatedCount} layout files`);
    console.log(`⏭️  Skipped: ${skippedCount} directories`);
  } else {
    console.log(`✅ Created: ${createdCount} layout files`);
    console.log(`⏭️  Skipped: ${skippedCount} directories`);
    console.log(`\n💡 Tip: Run with --update flag to update existing layouts`);
  }
}

main();
