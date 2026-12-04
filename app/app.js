const PHONE = "48572394937";

const translations = {
  pl: {
    eyebrow: "PLANOWANIE INSTALACJI",
    heading: "Zaplanuj trasę.<br /><span>Policz materiały.</span>",
    intro: "Dodaj zdjęcie, wpisz podstawowe wymiary i przygotuj wstępne zestawienie materiałów.",
    steps: "FOTO · POMIAR · WYCENA",
    photoTitle: "Zdjęcie instalacji",
    photoSubtitle: "Zrób zdjęcie rur lub wybierz je z galerii.",
    photoPrompt: "Dodaj zdjęcie",
    photoHelp: "Zdjęcie pozostaje na tym urządzeniu",
    photoDisclaimer: "Zdjęcie nie jest analizowane ani wysyłane. Trasę i wymiary wpisujesz samodzielnie.",
    photoReady: "Zdjęcie dodane",
    measureTitle: "Dane instalacji",
    measureSubtitle: "Wprowadź przybliżone wymiary.",
    systemLabel: "Rodzaj instalacji",
    waterOption: "Woda — PEX / PPR",
    sewerOption: "Kanalizacja — PVC",
    heatingOption: "Ogrzewanie — PEX",
    lengthLabel: "Długość trasy",
    bendsLabel: "Kolana / załamania",
    diameterLabel: "Średnica nominalna",
    calculateButton: "Oblicz materiały",
    lengthError: "Podaj długość od 1 do 100 m.",
    bendsError: "Podaj liczbę załamań od 0 do 30.",
    resultTitle: "Wstępne zestawienie",
    resultSubtitle: "Orientacyjna ilość i koszt materiałów.",
    routeCaption: "SCHEMAT TRASY",
    totalLabel: "Szacunkowy koszt materiałów",
    estimateDisclaimer: "Ceny są przykładowe i można je zmienić w cenniku. To nie są bieżące ceny Leroy Merlin ani oferta sklepu. Robocizna nie jest wliczona; sprawdź wymiary i ceny przed zakupem.",
    whatsappButton: "Wyślij zapytanie do hydraulika",
    capabilityNote: "To pierwsza wersja planera: zdjęcie + ręczne pomiary i orientacyjny kalkulator. Automatyczny skan 3D, LiDAR i analiza AI nie są jeszcze dostępne.",
    pipe: "Rura",
    fittings: "Kolana i złączki",
    clamps: "Obejmy montażowe",
    valves: "Zawory odcinające",
    noValves: "nie dotyczy kanalizacji",
    perMeter: "rezerwa 10%",
    fittingQty: "złączki końcowe + załamania",
    clampQty: "około co 50 cm",
    valveQty: "2 szt.",
    quote: "Dzień dobry, proszę o sprawdzenie wstępnej wyceny instalacji: {system}, {length} m, średnica {diameter} mm, załamania: {bends}. Szacunkowe materiały: {total} zł. Proszę o kontakt.",
    systems: { water: "woda", sewer: "kanalizacja", heating: "ogrzewanie" },
    brandSubtitle: "PLANER RUR",
    backToSite: "Strona usług",
    pageTitle: "Planer instalacji — Czysto",
    pageDescription: "Dodaj zdjęcie, wpisz wymiary, oszacuj materiały i sprawdź produkty w Leroy Merlin.",
    priceTitle: "Mój cennik materiałów",
    priceSubtitle: "Zapisz orientacyjne ceny w tej przeglądarce.",
    priceHint: "Ceny Leroy Merlin nie są pobierane automatycznie. Sprawdź je w sklepie i wpisz tutaj ręcznie.",
    pipeRateLabel: "Rura",
    fittingsRateLabel: "Kolana i złączki",
    clampsRateLabel: "Obejmy",
    valvesRateLabel: "Zawory",
    savePrices: "Zapisz ceny",
    resetPrices: "Przywróć ceny przykładowe",
    priceSaved: "Cennik zapisany w tej przeglądarce.",
    priceReset: "Przywrócono ceny przykładowe.",
    priceValidationError: "Wpisz poprawne ceny od 0 do 100 000 zł.",
    priceSaveError: "Nie udało się zapisać cennika: ",
    priceLoadError: "Nie udało się odczytać zapisanego cennika. Używane są przykładowe ceny.",
    resetConfirm: "Przywrócić przykładowe ceny i usunąć własny cennik?",
    searchLeroy: "Szukaj w Leroy Merlin",
    piecesShort: "szt.",
    ratePerMeter: "zł/m",
    ratePerPiece: "zł/szt."
  },
  ru: {
    eyebrow: "ПЛАНИРОВАНИЕ ТРУБОПРОВОДА",
    heading: "Спланируйте трассу.<br /><span>Рассчитайте материалы.</span>",
    intro: "Добавьте фото, укажите основные размеры и получите предварительный список материалов.",
    steps: "ФОТО · ЗАМЕР · СМЕТА",
    photoTitle: "Фото коммуникаций",
    photoSubtitle: "Снимите трубы или выберите фото из галереи.",
    photoPrompt: "Добавить фото",
    photoHelp: "Фото останется на этом устройстве",
    photoDisclaimer: "Фото не анализируется и не отправляется. Трассу и размеры укажите самостоятельно.",
    photoReady: "Фото добавлено",
    measureTitle: "Параметры системы",
    measureSubtitle: "Укажите примерные размеры.",
    systemLabel: "Тип системы",
    waterOption: "Водоснабжение — PEX / PPR",
    sewerOption: "Канализация — PVC",
    heatingOption: "Отопление — PEX",
    lengthLabel: "Длина трассы",
    bendsLabel: "Повороты / изгибы",
    diameterLabel: "Номинальный диаметр",
    calculateButton: "Рассчитать материалы",
    lengthError: "Укажите длину от 1 до 100 м.",
    bendsError: "Укажите от 0 до 30 изгибов.",
    resultTitle: "Предварительная смета",
    resultSubtitle: "Примерное количество и стоимость материалов.",
    routeCaption: "СХЕМА ТРАССЫ",
    totalLabel: "Ориентировочная стоимость материалов",
    estimateDisclaimer: "Цены примерные, их можно изменить в прайсе. Это не актуальные цены Leroy Merlin и не предложение магазина. Работа не включена; проверьте размеры и цены перед покупкой.",
    whatsappButton: "Отправить запрос сантехнику",
    capabilityNote: "Это первая версия планировщика: фото, ручные замеры и ориентировочный калькулятор. Автоматическое 3D-сканирование, LiDAR и анализ ИИ пока не доступны.",
    pipe: "Труба",
    fittings: "Углы и соединители",
    clamps: "Монтажные хомуты",
    valves: "Запорные краны",
    noValves: "не применяются для канализации",
    perMeter: "запас 10%",
    fittingQty: "концевые соединители + повороты",
    clampQty: "примерно каждые 50 см",
    valveQty: "2 шт.",
    quote: "Здравствуйте! Прошу проверить предварительный расчёт системы: {system}, {length} м, диаметр {diameter} мм, поворотов: {bends}. Примерная стоимость материалов: {total} zł. Свяжитесь со мной, пожалуйста.",
    systems: { water: "водоснабжение", sewer: "канализация", heating: "отопление" },
    brandSubtitle: "ПЛАНИРОВЩИК ТРУБ",
    backToSite: "Сайт услуг",
    pageTitle: "Планировщик труб — Czysto",
    pageDescription: "Добавьте фото, укажите размеры, оцените материалы и найдите товары в Leroy Merlin.",
    priceTitle: "Мой прайс на материалы",
    priceSubtitle: "Сохраните примерные цены в этом браузере.",
    priceHint: "Цены Leroy Merlin не загружаются автоматически. Проверьте стоимость в магазине и внесите её вручную.",
    pipeRateLabel: "Труба",
    fittingsRateLabel: "Углы и соединители",
    clampsRateLabel: "Хомуты",
    valvesRateLabel: "Запорные краны",
    savePrices: "Сохранить цены",
    resetPrices: "Вернуть примерные цены",
    priceSaved: "Прайс сохранён в этом браузере.",
    priceReset: "Примерные цены восстановлены.",
    priceValidationError: "Введите корректные цены от 0 до 100 000 zł.",
    priceSaveError: "Не удалось сохранить прайс: ",
    priceLoadError: "Не удалось загрузить сохранённый прайс. Используются примерные цены.",
    resetConfirm: "Вернуть примерные цены и удалить свой прайс?",
    searchLeroy: "Искать в Leroy Merlin",
    piecesShort: "шт.",
    ratePerMeter: "zł/м",
    ratePerPiece: "zł/шт."
  },
  uk: {
    eyebrow: "ПЛАНУВАННЯ ТРУБОПРОВОДУ",
    heading: "Сплануйте трасу.<br /><span>Розрахуйте матеріали.</span>",
    intro: "Додайте фото, вкажіть основні розміри та отримайте попередній список матеріалів.",
    steps: "ФОТО · ЗАМІР · КОШТОРИС",
    photoTitle: "Фото комунікацій",
    photoSubtitle: "Зробіть фото труб або виберіть його з галереї.",
    photoPrompt: "Додати фото",
    photoHelp: "Фото залишиться на цьому пристрої",
    photoDisclaimer: "Фото не аналізується й не надсилається. Трасу та розміри вкажіть самостійно.",
    photoReady: "Фото додано",
    measureTitle: "Параметри системи",
    measureSubtitle: "Вкажіть приблизні розміри.",
    systemLabel: "Тип системи",
    waterOption: "Водопостачання — PEX / PPR",
    sewerOption: "Каналізація — PVC",
    heatingOption: "Опалення — PEX",
    lengthLabel: "Довжина траси",
    bendsLabel: "Повороти / вигини",
    diameterLabel: "Номінальний діаметр",
    calculateButton: "Розрахувати матеріали",
    lengthError: "Вкажіть довжину від 1 до 100 м.",
    bendsError: "Вкажіть від 0 до 30 вигинів.",
    resultTitle: "Попередній кошторис",
    resultSubtitle: "Приблизна кількість і вартість матеріалів.",
    routeCaption: "СХЕМА ТРАСИ",
    totalLabel: "Орієнтовна вартість матеріалів",
    estimateDisclaimer: "Ціни приблизні, їх можна змінити у прайсі. Це не актуальні ціни Leroy Merlin і не пропозиція магазину. Роботу не враховано; перевірте розміри та ціни перед купівлею.",
    whatsappButton: "Надіслати запит сантехніку",
    capabilityNote: "Це перша версія планувальника: фото, ручні заміри та орієнтовний калькулятор. Автоматичне 3D-сканування, LiDAR та аналіз ШІ поки недоступні.",
    pipe: "Труба",
    fittings: "Кути та з'єднувачі",
    clamps: "Монтажні хомути",
    valves: "Запірні крани",
    noValves: "не застосовуються для каналізації",
    perMeter: "запас 10%",
    fittingQty: "кінцеві з'єднувачі + повороти",
    clampQty: "приблизно кожні 50 см",
    valveQty: "2 шт.",
    quote: "Вітаю! Прошу перевірити попередній розрахунок системи: {system}, {length} м, діаметр {diameter} мм, поворотів: {bends}. Орієнтовна вартість матеріалів: {total} zł. Будь ласка, зв'яжіться зі мною.",
    systems: { water: "водопостачання", sewer: "каналізація", heating: "опалення" },
    brandSubtitle: "ПЛАНУВАЛЬНИК ТРУБ",
    backToSite: "Сайт послуг",
    pageTitle: "Планувальник труб — Czysto",
    pageDescription: "Додайте фото, вкажіть розміри, оцініть матеріали та знайдіть товари в Leroy Merlin.",
    priceTitle: "Мій прайс на матеріали",
    priceSubtitle: "Збережіть приблизні ціни в цьому браузері.",
    priceHint: "Ціни Leroy Merlin не завантажуються автоматично. Перевірте вартість у магазині та внесіть її вручну.",
    pipeRateLabel: "Труба",
    fittingsRateLabel: "Кути та з’єднувачі",
    clampsRateLabel: "Хомути",
    valvesRateLabel: "Запірні крани",
    savePrices: "Зберегти ціни",
    resetPrices: "Повернути приблизні ціни",
    priceSaved: "Прайс збережено в цьому браузері.",
    priceReset: "Приблизні ціни відновлено.",
    priceValidationError: "Введіть коректні ціни від 0 до 100 000 zł.",
    priceSaveError: "Не вдалося зберегти прайс: ",
    priceLoadError: "Не вдалося завантажити збережений прайс. Використовуються приблизні ціни.",
    resetConfirm: "Повернути приблизні ціни та видалити власний прайс?",
    searchLeroy: "Шукати в Leroy Merlin",
    piecesShort: "шт.",
    ratePerMeter: "zł/м",
    ratePerPiece: "zł/шт."
  }
};

const DEFAULT_CATALOG = {
  water: { pipeRate: 8, fittingRate: 7, clampRate: 3, valveRate: 32 },
  sewer: { pipeRate: 23, fittingRate: 12, clampRate: 3, valveRate: 0 },
  heating: { pipeRate: 11, fittingRate: 9, clampRate: 3, valveRate: 36 }
};

const PRICE_STORAGE_KEY = "czysto-site-catalog-v1";
const SYSTEM_TYPES = ["water", "sewer", "heating"];
const RATE_FIELDS = ["pipeRate", "fittingRate", "clampRate", "valveRate"];
const languageParam = new URLSearchParams(location.search).get("lang");
let language = ["pl", "ru", "uk"].includes(languageParam) ? languageParam : "pl";
let photoUrl = "";

const form = document.querySelector("#estimate-form");
const result = document.querySelector("#estimate-result");
const main = document.querySelector("main");
const message = document.querySelector("#form-message");
const photoInput = document.querySelector("#pipe-photo");
const photoPreview = document.querySelector("#photo-preview");
const photoPicker = document.querySelector(".photo-picker");
const priceMessage = document.querySelector("#price-message");

let priceLoadError = false;

function cloneCatalog(source) {
  return Object.fromEntries(SYSTEM_TYPES.map((system) => [
    system,
    Object.fromEntries(RATE_FIELDS.map((field) => [field, source[system][field]]))
  ]));
}

function isCatalog(value) {
  return value !== null
    && typeof value === "object"
    && SYSTEM_TYPES.every((system) => value[system] !== null
      && typeof value[system] === "object"
      && RATE_FIELDS.every((field) => Number.isFinite(value[system][field])
        && value[system][field] >= 0
        && value[system][field] <= 100000));
}

function loadCatalog() {
  try {
    const stored = localStorage.getItem(PRICE_STORAGE_KEY);
    if (!stored) return cloneCatalog(DEFAULT_CATALOG);
    const parsed = JSON.parse(stored);
    if (!isCatalog(parsed)) throw new Error("Stored material prices have an invalid format.");
    return parsed;
  } catch (error) {
    priceLoadError = true;
    console.error("Could not load local material prices:", error);
    return cloneCatalog(DEFAULT_CATALOG);
  }
}

let catalog = loadCatalog();

function formatPrice(value) {
  return new Intl.NumberFormat(language === "pl" ? "pl-PL" : language === "uk" ? "uk-UA" : "ru-RU", {
    maximumFractionDigits: 0
  }).format(value);
}

function renderLanguage() {
  const text = translations[language];
  document.documentElement.lang = language;
  document.title = text.pageTitle;
  document.querySelector('meta[name="description"]').content = text.pageDescription;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (text[key]) element.innerHTML = text[key];
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });

  photoPicker.dataset.readyLabel = text.photoReady;
  priceMessage.textContent = priceLoadError ? text.priceLoadError : "";
  priceMessage.hidden = !priceLoadError;
  if (!result.hidden) calculateEstimate();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function makeRoute(bends) {
  const routes = [
    [[22, 54], [298, 54]],
    [[22, 70], [120, 70], [120, 32]],
    [[22, 70], [80, 70], [80, 32], [215, 32]],
    [[22, 70], [70, 70], [70, 30], [145, 30], [145, 70]],
    [[22, 70], [65, 70], [65, 30], [125, 30], [125, 70], [215, 70]],
    [[22, 70], [60, 70], [60, 30], [110, 30], [110, 70], [175, 70], [175, 30]]
  ];
  return routes[Math.min(bends, routes.length - 1)]
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x} ${y}`)
    .join(" ");
}

function createSearchUrl(systemType, itemType, diameter) {
  const searchTerms = {
    water: { pipe: "rura PEX PPR do wody", fittings: "kolano złączka PEX PPR do wody", clamps: "obejma montażowa do rur PEX PPR", valves: "zawór odcinający do wody" },
    sewer: { pipe: "rura kanalizacyjna PVC", fittings: "kolanko kanalizacyjne PVC", clamps: "obejma do rur kanalizacyjnych PVC", valves: "zawór odcinający kanalizacyjny PVC" },
    heating: { pipe: "rura PEX do ogrzewania", fittings: "kolano złączka PEX do ogrzewania", clamps: "obejma do rur PEX do ogrzewania", valves: "zawór odcinający do ogrzewania" }
  };
  const query = `${searchTerms[systemType][itemType]} ${diameter} mm`;
  return `https://www.leroymerlin.pl/search?q=${encodeURIComponent(query)}`;
}

function lineItem(itemType, name, detail, quantity, unitPrice, systemType, diameter) {
  const total = Math.round(quantity * unitPrice);
  const searchUrl = createSearchUrl(systemType, itemType, diameter);
  return {
    total,
    html: `<li><div class="material-item"><strong>${escapeHtml(name)}</strong><small>${escapeHtml(detail)}</small><a class="material-search" href="${searchUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(translations[language].searchLeroy)}</a></div><span class="line-price">${formatPrice(total)} zł</span></li>`
  };
}

function calculateEstimate() {
  const length = Number(document.querySelector("#pipe-length").value);
  const bends = Number(document.querySelector("#bend-count").value);
  const diameter = Number(document.querySelector("#pipe-diameter").value);
  const systemType = document.querySelector("#system-type").value;
  const text = translations[language];
  const rates = catalog[systemType];
  const diameterFactor = Math.max(0.7, diameter / 20);
  const pipeRate = rates.pipeRate * diameterFactor;
  const fittingRate = rates.fittingRate * diameterFactor;
  const clampRate = rates.clampRate * diameterFactor;
  const valveRate = rates.valveRate * diameterFactor;

  const pipeQuantity = Math.ceil(length * 1.1);
  const fittingQuantity = bends + 2;
  const clampQuantity = Math.ceil(length * 2);
  const valveQuantity = systemType === "sewer" ? 0 : 2;
  const items = [
    lineItem("pipe", text.pipe, `${pipeQuantity} m · Ø ${diameter} mm · ${text.perMeter}`, pipeQuantity, pipeRate, systemType, diameter),
    lineItem("fittings", text.fittings, `${fittingQuantity} ${text.piecesShort} · ${text.fittingQty}`, fittingQuantity, fittingRate, systemType, diameter),
    lineItem("clamps", text.clamps, `${clampQuantity} ${text.piecesShort} · ${text.clampQty}`, clampQuantity, clampRate, systemType, diameter),
    valveQuantity > 0
      ? lineItem("valves", text.valves, text.valveQty, valveQuantity, valveRate, systemType, diameter)
      : { total: 0, html: `<li><div class="material-item"><strong>${escapeHtml(text.valves)}</strong><small>${escapeHtml(text.noValves)}</small></div><span class="line-price">—</span></li>` }
  ];
  const total = items.reduce((sum, item) => sum + item.total, 0);

  document.querySelector("#material-list").innerHTML = items.map((item) => item.html).join("");
  document.querySelector("#total-price").textContent = `${formatPrice(total)} zł`;
  document.querySelector("#route-meta").textContent = `${length} m · Ø ${diameter} mm`;
  const route = document.querySelector(".route-preview svg");
  const path = makeRoute(bends);
  route.querySelector(".route-glow").setAttribute("d", path);
  route.querySelector(".route-line").setAttribute("d", path);
  const endPoint = path.match(/(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)$/);
  if (endPoint) {
    route.querySelector("#route-end").setAttribute("cx", endPoint[1]);
    route.querySelector("#route-end").setAttribute("cy", endPoint[2]);
  }
  const quote = text.quote
    .replace("{system}", text.systems[systemType])
    .replace("{length}", String(length))
    .replace("{diameter}", String(diameter))
    .replace("{bends}", String(bends))
    .replace("{total}", formatPrice(total));
  document.querySelector("#whatsapp-link").href = `https://wa.me/${PHONE}?text=${encodeURIComponent(quote)}`;
  result.hidden = false;
  main.classList.add("has-estimate");
}

function updatePriceInputs() {
  SYSTEM_TYPES.forEach((system) => {
    RATE_FIELDS.forEach((field) => {
      document.querySelector(`#price-${system}-${field}`).value = catalog[system][field];
    });
  });
}

function showPriceMessage(text, isError) {
  priceMessage.textContent = text;
  priceMessage.hidden = !text;
  priceMessage.classList.toggle("is-error", Boolean(isError));
}

document.querySelector("#save-prices").addEventListener("click", () => {
  const updatedCatalog = {};
  for (const system of SYSTEM_TYPES) {
    updatedCatalog[system] = {};
    for (const field of RATE_FIELDS) {
      const input = document.querySelector(`#price-${system}-${field}`);
      const value = Number(input.value);
      if (!input.value.trim() || !Number.isFinite(value) || value < 0 || value > 100000) {
        showPriceMessage(translations[language].priceValidationError, true);
        input.focus();
        return;
      }
      updatedCatalog[system][field] = value;
    }
  }

  try {
    localStorage.setItem(PRICE_STORAGE_KEY, JSON.stringify(updatedCatalog));
    catalog = updatedCatalog;
    priceLoadError = false;
    showPriceMessage(translations[language].priceSaved, false);
    if (!result.hidden) calculateEstimate();
  } catch (error) {
    console.error("Could not save local material prices:", error);
    showPriceMessage(`${translations[language].priceSaveError}${error.message}`, true);
  }
});

document.querySelector("#reset-prices").addEventListener("click", () => {
  if (!window.confirm(translations[language].resetConfirm)) return;
  try {
    localStorage.removeItem(PRICE_STORAGE_KEY);
    catalog = cloneCatalog(DEFAULT_CATALOG);
    priceLoadError = false;
    updatePriceInputs();
    showPriceMessage(translations[language].priceReset, false);
    if (!result.hidden) calculateEstimate();
  } catch (error) {
    console.error("Could not reset local material prices:", error);
    showPriceMessage(`${translations[language].priceSaveError}${error.message}`, true);
  }
});

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    language = button.dataset.language;
    renderLanguage();
  });
});

photoInput.addEventListener("change", () => {
  const file = photoInput.files && photoInput.files[0];
  if (!file) return;
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(file);
  photoPreview.src = photoUrl;
  photoPreview.hidden = false;
  photoPicker.classList.add("has-photo");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const length = Number(document.querySelector("#pipe-length").value);
  const bends = Number(document.querySelector("#bend-count").value);
  const text = translations[language];

  if (!Number.isFinite(length) || length < 1 || length > 100) {
    message.textContent = text.lengthError;
    message.hidden = false;
    document.querySelector("#pipe-length").focus();
    return;
  }
  if (!Number.isInteger(bends) || bends < 0 || bends > 30) {
    message.textContent = text.bendsError;
    message.hidden = false;
    document.querySelector("#bend-count").focus();
    return;
  }

  message.hidden = true;
  calculateEstimate();
  result.scrollIntoView({ behavior: "smooth", block: "start" });
});

form.querySelectorAll("input[type='number'], select").forEach((field) => {
  field.addEventListener("input", () => {
    result.hidden = true;
    main.classList.remove("has-estimate");
  });
  field.addEventListener("change", () => {
    result.hidden = true;
    main.classList.remove("has-estimate");
  });
});

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}

updatePriceInputs();
renderLanguage();
