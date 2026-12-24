/* ====================================
   МОДУЛЬ КАЛЬКУЛЯТОРА - РАСЧЕТЫ УГЛОВ
   ==================================== */

/**
 * Класс для расчета углов конусов и конусности
 * Формулы:
 *   α = arctan((D - d) / (2L)) — угол поворота верхней каретки (в градусах)
 *   K = 2L / (D - d) — конусность (1:K)
 *   tan(α) = (D - d) / (2L)
 */
class ConeCalculator {
  /**
   * Валидация входных данных
   */
  static validate(diamLarge, diamSmall, coneLength) {
    const errors = [];

    if (!diamLarge || diamLarge <= 0) {
      errors.push('Большой диаметр должен быть > 0');
    }
    if (!diamSmall || diamSmall <= 0) {
      errors.push('Малый диаметр должен быть > 0');
    }
    if (!coneLength || coneLength <= 0) {
      errors.push('Длина конуса должна быть > 0');
    }
    if (diamLarge <= diamSmall) {
      errors.push('Большой диаметр должен быть больше малого');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * Расчет угла поворота каретки (в градусах)
   * α = arctan((D - d) / (2L))
   * @param {number} diamLarge - большой диаметр (мм)
   * @param {number} diamSmall - малый диаметр (мм)
   * @param {number} coneLength - длина конуса (мм)
   * @returns {number} угол в градусах
   */
  static calculateAngle(diamLarge, diamSmall, coneLength) {
    const radiusDiff = (diamLarge - diamSmall) / 2;
    const angleRad = Math.atan(radiusDiff / coneLength);
    return this.radToDeg(angleRad);
  }

  /**
   * Расчет конусности 1:K
   * K = 2L / (D - d)
   * @param {number} diamLarge - большой диаметр (мм)
   * @param {number} diamSmall - малый диаметр (мм)
   * @param {number} coneLength - длина конуса (мм)
   * @returns {number} значение K в отношении 1:K
   */
  static calculateTaper(diamLarge, diamSmall, coneLength) {
    const diamDiff = diamLarge - diamSmall;
    return (2 * coneLength) / diamDiff;
  }

  /**
   * Конвертация радиан в градусы
   */
  static radToDeg(radians) {
    return radians * (180 / Math.PI);
  }

  /**
   * Конвертация градусов в радианы
   */
  static degToRad(degrees) {
    return degrees * (Math.PI / 180);
  }

  /**
   * Форматирование результата с округлением
   */
  static formatResult(value, decimals = 3) {
    return Number(value.toFixed(decimals));
  }

  /**
   * Расчет всех параметров конуса
   * @returns {Object} объект с результатами
   */
  static calculateAll(diamLarge, diamSmall, coneLength) {
    const validation = this.validate(diamLarge, diamSmall, coneLength);

    if (!validation.valid) {
      return {
        valid: false,
        errors: validation.errors
      };
    }

    const angle = this.calculateAngle(diamLarge, diamSmall, coneLength);
    const taper = this.calculateTaper(diamLarge, diamSmall, coneLength);
    const diamDiff = diamLarge - diamSmall;

    return {
      valid: true,
      angle: this.formatResult(angle, 3),
      taper: this.formatResult(taper, 2),
      diamDiff: this.formatResult(diamDiff, 2),
      errors: []
    };
  }
}

// Экспортируем класс для использования в других модулях
