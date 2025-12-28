/**
 * Data Table Utilities
 * Export/import utilities for DataTableAdvanced
 */

export interface ExportOptions {
  filename?: string;
  includeHeaders?: boolean;
  delimiter?: string;
}

/**
 * Export data to CSV format
 */
export function exportToCSV<TData extends Record<string, unknown>>(
  data: TData[],
  columns: Array<{ id?: string; header?: string; accessorKey?: string }>,
  options: ExportOptions = {}
): void {
  const {
    filename = 'export',
    includeHeaders = true,
    delimiter = ',',
  } = options;

  // Get column headers
  const headers = columns
    .map((col) => {
      const header = col.header || col.id || col.accessorKey || '';
      return escapeCSVValue(header);
    })
    .join(delimiter);

  // Convert data rows to CSV
  const rows = data.map((row) => {
    return columns
      .map((col) => {
        const key = col.id || col.accessorKey;
        if (!key) return '';
        const value = row[key];
        return escapeCSVValue(String(value ?? ''));
      })
      .join(delimiter);
  });

  // Combine headers and rows
  const csvContent = includeHeaders
    ? [headers, ...rows].join('\n')
    : rows.join('\n');

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Escape CSV value (handle quotes, commas, newlines)
 */
function escapeCSVValue(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/**
 * Import data from CSV file
 */
export function importFromCSV<TData extends Record<string, unknown>>(
  file: File,
  columnMapping?: Record<string, string>
): Promise<TData[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const lines = text.split('\n').filter((line) => line.trim());

        if (lines.length === 0) {
          resolve([]);
          return;
        }

        // Parse CSV (simple implementation - doesn't handle all edge cases)
        const parseCSVLine = (line: string): string[] => {
          const result: string[] = [];
          let current = '';
          let inQuotes = false;

          for (let i = 0; i < line.length; i++) {
            const char = line[i];
            const nextChar = line[i + 1];

            if (char === '"') {
              if (inQuotes && nextChar === '"') {
                current += '"';
                i++; // Skip next quote
              } else {
                inQuotes = !inQuotes;
              }
            } else if (char === ',' && !inQuotes) {
              result.push(current);
              current = '';
            } else {
              current += char;
            }
          }
          result.push(current);
          return result;
        };

        // First line is headers
        const headers = parseCSVLine(lines[0]);
        const data: TData[] = [];

        // Parse data rows
        for (let i = 1; i < lines.length; i++) {
          const values = parseCSVLine(lines[i]);
          const row: Record<string, unknown> = {};

          headers.forEach((header, index) => {
            const key = columnMapping?.[header] || header;
            row[key] = values[index] ?? '';
          });

          data.push(row as TData);
        }

        resolve(data);
      } catch (error) {
        reject(new Error(`Failed to parse CSV: ${error}`));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsText(file);
  });
}

