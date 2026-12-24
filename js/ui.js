/* ====================================
   МОДУЛЬ UI - УПРАВЛЕНИЕ ИНТЕРФЕЙСОМ
   ==================================== */

/**
 * Класс для управления интерфейсом приложения
 */
class UI {
  constructor() {
    this.currentTab = 'metric';
    this.tabButtonsMap = {
      'metric': { button: '[data-tab="metric"]', content: '#metric' },
      'british': { button: '[data-tab="british"]', content: '#british' },
      'american': { button: '[data-tab="american"]', content: '#american' },
      'tapered': { button: '[data-tab="tapered"]', content: '#tapered' },
      'calculator': { button: '[data-tab="calculator"]', content: '#calculator' }
    };
  }

  /**
   * Инициализация UI компонентов
   */
  initialize() {
    this.setupTabNavigation();
    this.setupSearch();
    this.setupCalculator();
    this.setupShareButton();
    this.setupInstallButton();
    console.log('[UI] Инициализация завершена');
  }

  /**
   * Навигация по вкладкам
   */
  setupTabNavigation() {
    document.querySelectorAll('.tabs__btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tabName = e.currentTarget.dataset.tab;
        this.switchTab(tabName);
      });
    });
  }

  /**
   * Переключение вкладки
   */
  switchTab(tabName) {
    // Удаляем активный класс со всех кнопок
    document.querySelectorAll('.tabs__btn').forEach(btn => {
      btn.classList.remove('tabs__btn--active');
    });

    // Скрываем все содержимое
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('tab-content--active');
    });

    // Показываем нужную вкладку
    const tabMap = this.tabButtonsMap[tabName];
    if (tabMap) {
      document.querySelector(tabMap.button).classList.add('tabs__btn--active');
      document.querySelector(tabMap.content).classList.add('tab-content--active');
      this.currentTab = tabName;
    }
  }

  /**
   * Генерирование таблицы HTML из данных
   */
  renderTable(data, containerSelector, columns) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    if (!data || data.length === 0) {
      container.innerHTML = '<p style="padding: 1rem; color: #b0b0b0;">Нет данных</p>';
      return;
    }

    // Создаем таблицу
    const table = document.createElement('table');
    table.className = 'table';

    // Заголовок
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    columns.forEach(col => {
      const th = document.createElement('th');
      th.textContent = col.label;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Данные
    const tbody = document.createElement('tbody');
    data.forEach(item => {
      const row = document.createElement('tr');
      columns.forEach(col => {
        const td = document.createElement('td');
        const value = item[col.key];
        td.textContent = value !== undefined && value !== null ? value : '—';
        if (col.className) td.className = col.className;
        row.appendChild(td);
      });
      tbody.appendChild(row);
    });
    table.appendChild(tbody);

    container.innerHTML = '';
    container.appendChild(table);
  }

  /**
   * Поиск в таблицах
   */
  setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim();

      if (query.length === 0) {
        this.renderAllTables();
      } else {
        this.searchInTables(query);
      }
    });
  }

  /**
   * Поиск во всех таблицах
   */
  searchInTables(query) {
    const tableTypes = ['metric', 'british', 'american', 'tapered'];

    tableTypes.forEach(type => {
      const results = db.search(type, query);
      this.renderTableByType(type, results);
    });
  }

  /**
   * Отрисовка всех таблиц по умолчанию
   */
  renderAllTables() {
    this.renderTableByType('metric', db.getTableData('metric'));
    this.renderTableByType('british', db.getTableData('british'));
    this.renderTableByType('american', db.getTableData('american'));
    this.renderTableByType('tapered', db.getTableData('tapered'));
  }

  /**
   * Отрисовка таблицы по типу
   */
  renderTableByType(type, data) {
    const configs = {
      metric: {
        container: '#metricTable',
        columns: [
          { key: 'diameter', label: 'Диаметр' },
          { key: 'pitch', label: 'Шаг (мм)', className: 'table-mono' },
          { key: 'fine', label: 'Мелкий', className: 'table-mono' },
          { key: 'coredia', label: 'Ø сердцевины', className: 'table-mono' },
          { key: 'middia', label: 'Ø средний', className: 'table-mono' },
          { key: 'depth', label: 'Глубина (мм)', className: 'table-mono' },
          { key: 'drillbit', label: 'Сверло (мм)', className: 'table-mono' }
        ]
      },
      british: {
        container: '#britishTable',
        columns: [
          { key: 'designation', label: 'Обозначение' },
          { key: 'tpi', label: 'TPI', className: 'table-mono' },
          { key: 'pitch', label: 'Шаг (мм)', className: 'table-mono' },
          { key: 'diameter', label: 'Диаметр (мм)', className: 'table-mono' },
          { key: 'depth', label: 'Глубина (мм)', className: 'table-mono' }
        ]
      },
      american: {
        container: '#americanTable',
        columns: [
          { key: 'designation', label: 'Обозначение' },
          { key: 'tpi', label: 'TPI', className: 'table-mono' },
          { key: 'pitch', label: 'Шаг (мм)', className: 'table-mono' },
          { key: 'diameter', label: 'Диаметр (мм)', className: 'table-mono' },
          { key: 'drillbit', label: 'Сверло (мм)', className: 'table-mono' }
        ]
      },
      tapered: {
        container: '#taperedTable',
        columns: [
          { key: 'name', label: 'Название' },
          { key: 'type', label: 'Тип' },
          { key: 'taper', label: 'Конусность', className: 'table-mono' },
          { key: 'pitch', label: 'Шаг (мм)', className: 'table-mono' },
          { key: 'threads', label: 'Нитки', className: 'table-mono' }
        ]
      }
    };

    const config = configs[type];
    if (config) {
      this.renderTable(data, config.container, config.columns);
    }
  }

  /**
   * Калькулятор углов конусов
   */
  setupCalculator() {
    const calculateBtn = document.getElementById('calculateBtn');
    const resultsDiv = document.getElementById('calcResults');

    if (!calculateBtn) return;

    calculateBtn.addEventListener('click', () => {
      const diamLarge = parseFloat(document.getElementById('diamLarge').value);
      const diamSmall = parseFloat(document.getElementById('diamSmall').value);
      const coneLength = parseFloat(document.getElementById('coneLength').value);

      const result = ConeCalculator.calculateAll(diamLarge, diamSmall, coneLength);

      if (!result.valid) {
        resultsDiv.innerHTML = `
          <div style="color: #ff6b35; font-weight: bold;">
            ${result.errors.map(e => `<p>❌ ${e}</p>`).join('')}
          </div>
        `;
      } else {
        resultsDiv.innerHTML = `
          <div class="calculator__result-item">
            <span class="calculator__result-label">Угол поворота каретки (α):</span>
            <span class="calculator__result-value">${result.angle}°</span>
          </div>
          <div class="calculator__result-item">
            <span class="calculator__result-label">Конусность:</span>
            <span class="calculator__result-value">1:${result.taper}</span>
          </div>
          <div class="calculator__result-item">
            <span class="calculator__result-label">Разница диаметров:</span>
            <span class="calculator__result-value">${result.diamDiff} мм</span>
          </div>
        `;
      }
    });

    // Рендерим стандартные конусности
    this.renderStandardTapers();
  }

  /**
   * Отрисовка стандартных конусностей
   */
  renderStandardTapers() {
    const container = document.getElementById('standardTapers');
    if (!container) return;

    const tapers = db.getTableData('standardTapers');

    container.innerHTML = tapers.map(taper => `
      <div class="taper-card" onclick="ui.useTaperValue('${taper.name}', ${taper.angle})">
        <div class="taper-card__title">${taper.name}</div>
        <div class="taper-card__value">α = ${taper.angle.toFixed(3)}°</div>
      </div>
    `).join('');
  }

  /**
   * Использование значения стандартной конусности
   */
  useTaperValue(name, angle) {
    const resultsDiv = document.getElementById('calcResults');
    resultsDiv.innerHTML = `
      <div class="calculator__result-item">
        <span class="calculator__result-label">Стандартная конусность:</span>
        <span class="calculator__result-value">${name}</span>
      </div>
      <div class="calculator__result-item">
        <span class="calculator__result-label">Угол поворота каретки (α):</span>
        <span class="calculator__result-value">${angle.toFixed(3)}°</span>
      </div>
    `;
  }

  /**
   * Кнопка поделиться (Share API для мобильных)
   */
  setupShareButton() {
    const shareBtn = document.getElementById('shareBtn');
    if (!shareBtn) return;

    shareBtn.addEventListener('click', async () => {
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'Справочник токаря',
            text: 'Справочник по токарной обработке: таблицы резьб, калькулятор углов',
            url: window.location.href
          });
        } catch (error) {
          if (error.name !== 'AbortError') {
            console.error('[UI] Ошибка при поделиться:', error);
          }
        }
      } else {
        // Fallback для браузеров без Share API
        const url = window.location.href;
        const text = `Справочник токаря: ${url}`;

        if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(() => {
            alert('Ссылка скопирована в буфер обмена');
          });
        }
      }
    });
  }

  /**
   * Кнопка установки приложения (Install Prompt)
   */
  setupInstallButton() {
    const installBtn = document.getElementById('installBtn');
    if (!installBtn) return;

    let deferredPrompt;

    // Перехватываем beforeinstallprompt событие
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.style.display = 'inline-block';
    });

    installBtn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`[UI] Выбор пользователя для установки: ${outcome}`);
        deferredPrompt = null;
        installBtn.style.display = 'none';
      }
    });

    // Скрываем кнопку, если приложение уже установлено
    window.addEventListener('appinstalled', () => {
      console.log('[UI] Приложение установлено');
      installBtn.style.display = 'none';
      deferredPrompt = null;
    });
  }
}

// Экспортируем глобальный экземпляр UI
const ui = new UI();
