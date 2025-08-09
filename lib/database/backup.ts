// Database backup and recovery utilities

import { executeQuery, getConnection } from './connection';
import { promises as fs } from 'fs';
import path from 'path';

export interface BackupOptions {
  includeData?: boolean;
  includeTables?: string[];
  excludeTables?: string[];
  outputPath?: string;
}

export interface BackupResult {
  success: boolean;
  filePath?: string;
  size?: number;
  error?: string;
}

// Create database backup
export const createBackup = async (options: BackupOptions = {}): Promise<BackupResult> => {
  try {
    const {
      includeData = true,
      includeTables = [],
      excludeTables = [],
      outputPath = path.join(process.cwd(), 'backups')
    } = options;

    // Ensure backup directory exists
    await fs.mkdir(outputPath, { recursive: true });

    // Generate backup filename
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `backup-${timestamp}.sql`;
    const filePath = path.join(outputPath, filename);

    let backupContent = '';

    // Get all tables
    const tables = await executeQuery<{ TABLE_NAME: string }>(`
      SELECT TABLE_NAME 
      FROM information_schema.TABLES 
      WHERE TABLE_SCHEMA = DATABASE()
    `);

    const tablesToBackup = tables
      .map(t => t.TABLE_NAME)
      .filter(table => {
        if (includeTables.length > 0 && !includeTables.includes(table)) {
          return false;
        }
        if (excludeTables.includes(table)) {
          return false;
        }
        return true;
      });

    // Add header
    backupContent += `-- School of Dropouts Database Backup\n`;
    backupContent += `-- Generated on: ${new Date().toISOString()}\n`;
    backupContent += `-- Tables: ${tablesToBackup.join(', ')}\n\n`;

    backupContent += `SET FOREIGN_KEY_CHECKS = 0;\n\n`;

    // Backup each table
    for (const tableName of tablesToBackup) {
      // Get table structure
      const createTableResult = await executeQuery<{ 'Create Table': string }>(`
        SHOW CREATE TABLE \`${tableName}\`
      `);

      if (createTableResult.length > 0) {
        backupContent += `-- Table structure for ${tableName}\n`;
        backupContent += `DROP TABLE IF EXISTS \`${tableName}\`;\n`;
        backupContent += createTableResult[0]['Create Table'] + ';\n\n';

        // Backup data if requested
        if (includeData) {
          const rows = await executeQuery(`SELECT * FROM \`${tableName}\``);
          
          if (rows.length > 0) {
            backupContent += `-- Data for table ${tableName}\n`;
            
            // Get column names
            const columns = Object.keys(rows[0]);
            const columnList = columns.map(col => `\`${col}\``).join(', ');
            
            backupContent += `INSERT INTO \`${tableName}\` (${columnList}) VALUES\n`;
            
            const valueRows = rows.map(row => {
              const values = columns.map(col => {
                const value = row[col];
                if (value === null) return 'NULL';
                if (typeof value === 'string') {
                  return `'${value.replace(/'/g, "''")}'`;
                }
                if (value instanceof Date) {
                  return `'${value.toISOString().slice(0, 19).replace('T', ' ')}'`;
                }
                return String(value);
              });
              return `(${values.join(', ')})`;
            });
            
            backupContent += valueRows.join(',\n') + ';\n\n';
          }
        }
      }
    }

    backupContent += `SET FOREIGN_KEY_CHECKS = 1;\n`;

    // Write backup file
    await fs.writeFile(filePath, backupContent, 'utf8');

    // Get file size
    const stats = await fs.stat(filePath);

    return {
      success: true,
      filePath,
      size: stats.size
    };

  } catch (error) {
    console.error('Backup creation error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Restore database from backup
export const restoreBackup = async (backupFilePath: string): Promise<BackupResult> => {
  try {
    // Read backup file
    const backupContent = await fs.readFile(backupFilePath, 'utf8');

    // Split into individual statements
    const statements = backupContent
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

    const connection = await getConnection();

    try {
      // Execute each statement
      for (const statement of statements) {
        if (statement.trim()) {
          await connection.execute(statement);
        }
      }

      return {
        success: true
      };

    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('Backup restoration error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// List available backups
export const listBackups = async (backupPath?: string): Promise<Array<{
  filename: string;
  path: string;
  size: number;
  created: Date;
}>> => {
  try {
    const backupDir = backupPath || path.join(process.cwd(), 'backups');
    
    try {
      const files = await fs.readdir(backupDir);
      const backupFiles = files.filter(file => file.endsWith('.sql'));
      
      const backups = await Promise.all(
        backupFiles.map(async (filename) => {
          const filePath = path.join(backupDir, filename);
          const stats = await fs.stat(filePath);
          
          return {
            filename,
            path: filePath,
            size: stats.size,
            created: stats.birthtime
          };
        })
      );

      return backups.sort((a, b) => b.created.getTime() - a.created.getTime());
    } catch (error) {
      // Directory doesn't exist or is empty
      return [];
    }

  } catch (error) {
    console.error('List backups error:', error);
    return [];
  }
};

// Delete old backups (keep only the most recent N backups)
export const cleanupBackups = async (keepCount: number = 5, backupPath?: string): Promise<{
  success: boolean;
  deletedCount: number;
  error?: string;
}> => {
  try {
    const backups = await listBackups(backupPath);
    
    if (backups.length <= keepCount) {
      return {
        success: true,
        deletedCount: 0
      };
    }

    const backupsToDelete = backups.slice(keepCount);
    let deletedCount = 0;

    for (const backup of backupsToDelete) {
      try {
        await fs.unlink(backup.path);
        deletedCount++;
      } catch (error) {
        console.error(`Failed to delete backup ${backup.filename}:`, error);
      }
    }

    return {
      success: true,
      deletedCount
    };

  } catch (error) {
    console.error('Backup cleanup error:', error);
    return {
      success: false,
      deletedCount: 0,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Schedule automatic backups (this would typically be called from a cron job or similar)
export const scheduleBackup = async (): Promise<void> => {
  try {
    console.log('Starting scheduled backup...');
    
    const result = await createBackup({
      includeData: true,
      excludeTables: ['analytics'] // Exclude large analytics table from regular backups
    });

    if (result.success) {
      console.log(`Backup created successfully: ${result.filePath} (${result.size} bytes)`);
      
      // Cleanup old backups
      const cleanup = await cleanupBackups(7); // Keep 7 most recent backups
      if (cleanup.success && cleanup.deletedCount > 0) {
        console.log(`Cleaned up ${cleanup.deletedCount} old backups`);
      }
    } else {
      console.error('Backup failed:', result.error);
    }

  } catch (error) {
    console.error('Scheduled backup error:', error);
  }
};