import fs from 'fs'
import { parse } from 'csv-parse/sync';

export class DataProvider {

    static getTestDataFromJson(filePath: string): any {
        try {
            let data: any = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
            return data;
        } catch (error) {
            console.error('Error parsing JSON file:', error);
            throw new Error(`Invalid JSON file at ${filePath}. If this is a CSV file, use getTestDataFromCsv() instead.`);
        }
    }

    static getTestDataFromCsv(csvPath: string): any {
        let fileContent = fs.readFileSync(csvPath, 'utf-8');
        let records = parse(fileContent, { columns: true, skip_empty_lines: true, relax_column_count: true});
        return records;
    }
}
