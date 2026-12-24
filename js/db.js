/* ====================================
   МОДУЛЬ БД - ЗАГРУЗКА И УПРАВЛЕНИЕ ДАННЫМИ
   ==================================== */

/**
 * Класс Database для работы с данными резьб
 * Данные загружаются из JSON или используют встроенные значения
 */
class Database {
  constructor() {
    this.data = {
      metric: [],
      british: [],
      american: [],
      tapered: [],
      standardTapers: []
    };
    this.initialized = false;
  }

  /**
   * Инициализация БД - загрузка данных
   */
  async initialize() {
    try {
      // Сначала загружаем встроенные данные: они останутся резервными,
      // если один из JSON-файлов недоступен или содержит ошибку.
      this.loadDefaultData();
      await this.loadFromFiles();

      this.initialized = true;
      console.log('[DB] База данных инициализирована');
      return true;
    } catch (error) {
      console.error('[DB] Ошибка инициализации:', error);
      return false;
    }
  }

  /**
   * Загрузка данных из JSON файлов
   */
  async loadFromFiles() {
    const files = {
      metric: 'data/metric.json',
      british: 'data/british.json',
      american: 'data/american.json',
      tapered: 'data/tapered.json'
    };

    for (const [key, filePath] of Object.entries(files)) {
      try {
        const response = await fetch(filePath);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const jsonData = await response.json();
        if (!Array.isArray(jsonData) || jsonData.length === 0) {
          throw new Error('Ожидался непустой JSON-массив');
        }

        this.data[key] = jsonData;
        console.log(`[DB] Загружено записей (${key}): ${jsonData.length}`);
      } catch (error) {
        // Не затираем встроенный набор: он уже загружен как резервный.
        console.warn(`[DB] Используются встроенные данные для ${key}. Файл ${filePath} недоступен или некорректен:`, error);
      }
    }
  }

  /**
   * Загрузка встроенных данных по умолчанию
   */
  loadDefaultData() {
    // Метрические резьбы (ISO 68-1, ГОСТ 8724-2002)
    this.data.metric = [
      { diameter: 'M1', pitch: 0.25, fine: '-', coredia: 0.729, middia: 0.8637, depth: 0.1083, drillbit: 0.75 },
      { diameter: 'M1.2', pitch: 0.25, fine: '-', coredia: 0.929, middia: 1.0637, depth: 0.1083, drillbit: 0.95 },
      { diameter: 'M1.6', pitch: 0.35, fine: '-', coredia: 1.205, middia: 1.3817, depth: 0.1443, drillbit: 1.25 },
      { diameter: 'M2', pitch: 0.4, fine: '-', coredia: 1.509, middia: 1.7094, depth: 0.1651, drillbit: 1.6 },
      { diameter: 'M2.5', pitch: 0.45, fine: '-', coredia: 1.838, middia: 2.1588, depth: 0.1859, drillbit: 2.05 },
      { diameter: 'M3', pitch: 0.5, fine: '-', coredia: 2.387, middia: 2.675, depth: 0.2061, drillbit: 2.5 },
      { diameter: 'M4', pitch: 0.7, fine: 0.5, coredia: 3.141, middia: 3.725, depth: 0.2887, drillbit: 3.3 },
      { diameter: 'M5', pitch: 0.8, fine: 0.5, coredia: 4.019, middia: 4.675, depth: 0.3299, drillbit: 4.2 },
      { diameter: 'M6', pitch: 1.0, fine: 0.75, coredia: 4.917, middia: 5.675, depth: 0.4125, drillbit: 5.0 },
      { diameter: 'M8', pitch: 1.25, fine: 1.0, coredia: 6.647, middia: 7.675, depth: 0.5156, drillbit: 6.8 },
      { diameter: 'M10', pitch: 1.5, fine: 1.25, coredia: 8.376, middia: 9.675, depth: 0.6186, drillbit: 8.5 },
      { diameter: 'M12', pitch: 1.75, fine: 1.25, coredia: 10.106, middia: 11.675, depth: 0.7217, drillbit: 10.2 },
      { diameter: 'M14', pitch: 2.0, fine: 1.5, coredia: 11.835, middia: 13.675, depth: 0.8247, drillbit: 12.0 },
      { diameter: 'M16', pitch: 2.0, fine: 1.5, coredia: 13.835, middia: 15.675, depth: 0.8247, drillbit: 14.0 },
      { diameter: 'M18', pitch: 2.5, fine: 1.5, coredia: 15.294, middia: 17.675, depth: 1.0309, drillbit: 15.5 },
      { diameter: 'M20', pitch: 2.5, fine: 1.5, coredia: 17.294, middia: 19.675, depth: 1.0309, drillbit: 17.5 }
    ];

    // Британские дюймовые резьбы (Whitworth, BSF, BSP)
    this.data.british = [
      { designation: '1/16" BSW', tpi: 24, pitch: 1.058, diameter: 1.588, depth: 0.46 },
      { designation: '3/32" BSW', tpi: 24, pitch: 1.058, diameter: 2.381, depth: 0.46 },
      { designation: '1/8" BSW', tpi: 20, pitch: 1.270, diameter: 3.175, depth: 0.56 },
      { designation: '5/32" BSW', tpi: 20, pitch: 1.270, diameter: 3.969, depth: 0.56 },
      { designation: '3/16" BSW', tpi: 16, pitch: 1.588, diameter: 4.762, depth: 0.71 },
      { designation: '1/4" BSW', tpi: 20, pitch: 1.270, diameter: 6.350, depth: 0.56 },
      { designation: '5/16" BSW', tpi: 18, pitch: 1.411, diameter: 7.938, depth: 0.61 },
      { designation: '3/8" BSW', tpi: 16, pitch: 1.588, diameter: 9.525, depth: 0.71 },
      { designation: '1/2" BSW', tpi: 12, pitch: 2.117, diameter: 12.700, depth: 0.94 },
      { designation: '1/4" BSF', tpi: 26, pitch: 0.977, diameter: 6.350, depth: 0.46 },
      { designation: '5/16" BSF', tpi: 22, pitch: 1.154, diameter: 7.938, depth: 0.56 },
      { designation: '3/8" BSF', tpi: 20, pitch: 1.270, diameter: 9.525, depth: 0.61 }
    ];

    // Американские дюймовые резьбы (UNC, UNF)
    this.data.american = [
      { designation: '1/4"-20 UNC', tpi: 20, pitch: 1.270, diameter: 6.350, drillbit: 5.3 },
      { designation: '1/4"-28 UNF', tpi: 28, pitch: 0.907, diameter: 6.350, drillbit: 5.6 },
      { designation: '5/16"-18 UNC', tpi: 18, pitch: 1.411, diameter: 7.938, drillbit: 6.6 },
      { designation: '5/16"-24 UNF', tpi: 24, pitch: 1.058, diameter: 7.938, drillbit: 7.1 },
      { designation: '3/8"-16 UNC', tpi: 16, pitch: 1.588, diameter: 9.525, drillbit: 7.9 },
      { designation: '3/8"-24 UNF', tpi: 24, pitch: 1.058, diameter: 9.525, drillbit: 8.4 },
      { designation: '1/2"-13 UNC', tpi: 13, pitch: 1.953, diameter: 12.700, drillbit: 10.3 },
      { designation: '1/2"-20 UNF', tpi: 20, pitch: 1.270, diameter: 12.700, drillbit: 11.1 },
      { designation: '5/8"-11 UNC', tpi: 11, pitch: 2.309, diameter: 15.875, drillbit: 13.1 },
      { designation: '5/8"-18 UNF', tpi: 18, pitch: 1.411, diameter: 15.875, drillbit: 14.3 },
      { designation: '3/4"-10 UNC', tpi: 10, pitch: 2.540, diameter: 19.050, drillbit: 15.9 },
      { designation: '3/4"-16 UNF', tpi: 16, pitch: 1.588, diameter: 19.050, drillbit: 17.5 }
    ];

    // Конические резьбы и конусы Морзе
    this.data.tapered = [
      { name: 'NPT 1/4"', type: 'NPT', designation: '1/4" NPT', profileAngle: 60, taper: '1:16', pitch: 1.814, threads: 18 },
      { name: 'NPT 3/8"', type: 'NPT', designation: '3/8" NPT', profileAngle: 60, taper: '1:16', pitch: 1.814, threads: 18 },
      { name: 'NPT 1/2"', type: 'NPT', designation: '1/2" NPT', profileAngle: 60, taper: '1:16', pitch: 2.117, threads: 14 },
      { name: 'MT0 (Морзе)', type: 'Morse', taper: '1:19.212', angle: '1.4305°', bigEnd: 9.045, smallEnd: 7.938, length: 44.45 },
      { name: 'MT1 (Морзе)', type: 'Morse', taper: '1:20.047', angle: '1.4305°', bigEnd: 12.065, smallEnd: 10.287, length: 53.975 },
      { name: 'MT2 (Морзе)', type: 'Morse', taper: '1:20.047', angle: '1.4305°', bigEnd: 17.780, smallEnd: 14.864, length: 63.500 },
      { name: 'MT3 (Морзе)', type: 'Morse', taper: '1:19.922', angle: '1.4305°', bigEnd: 23.876, smallEnd: 20.638, length: 80.645 },
      { name: 'MT4 (Морзе)', type: 'Morse', taper: '1:20.047', angle: '1.4305°', bigEnd: 31.267, smallEnd: 27.783, length: 101.600 },
      { name: 'MT5 (Морзе)', type: 'Morse', taper: '1:20.047', angle: '1.4305°', bigEnd: 44.450, smallEnd: 39.624, length: 127.000 },
      { name: 'MT6 (Морзе)', type: 'Morse', taper: '1:19.922', angle: '1.4305°', bigEnd: 63.348, smallEnd: 56.388, length: 177.800 },
      { name: 'Метр. конус 1:20', type: 'Metric', taper: '1:20', angle: '0.0500°', pitch: 1.0, threads: 'н/д' }
    ];

    // Стандартные конусности с углами поворота каретки
    this.data.standardTapers = [
      { name: '1:10', K: 10, angle: 2.864 },
      { name: '1:12', K: 12, angle: 2.387 },
      { name: '1:16', K: 16, angle: 1.790 },
      { name: '1:20', K: 20, angle: 1.432 },
      { name: '1:30', K: 30, angle: 0.955 },
      { name: '1:50', K: 50, angle: 0.573 },
      { name: 'MT (Морзе)', K: 19.5, angle: 1.431 },
      { name: 'Дюйм', K: 8, angle: 3.576 }
    ];
  }

  /**
   * Получить данные по типу таблицы
   */
  getTableData(tableType) {
    return this.data[tableType] || [];
  }

  /**
   * Поиск в таблице
   */
  search(tableType, query) {
    const data = this.getTableData(tableType);
    const lowerQuery = query.toLowerCase();

    return data.filter(item => {
      return Object.values(item).some(val =>
        String(val).toLowerCase().includes(lowerQuery)
      );
    });
  }
}

// Экспортируем глобальный экземпляр БД
const db = new Database();
