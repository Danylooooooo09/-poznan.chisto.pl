const WHATSAPP_NUMBER = "48572394937";

const translations = new Map(Object.entries({
  "Познань и окрестности": ["Poznań i okolice", "Познань та околиці"],
  "Аварийная помощь и плановые работы": ["Pomoc w nagłych przypadkach i prace planowe", "Аварійна допомога та планові роботи"],
  "СЕРВИС В ПОЗНАНИ": ["HYDRAULIK W POZNANIU", "СЕРВІС У ПОЗНАНІ"],
  "Услуги": ["Usługi", "Послуги"],
  "Как работаем": ["Jak pracujemy", "Як ми працюємо"],
  "Вопросы": ["Pytania", "Запитання"],
  "Планировщик труб": ["Planer rur", "Планувальник труб"],
  "ПЛАНИРОВЩИК ТРУБОПРОВОДА": ["PLANER INSTALACJI", "ПЛАНУВАЛЬНИК ТРУБОПРОВОДУ"],
  "Спланируйте трассу.": ["Zaplanuj trasę.", "Сплануйте трасу."],
  "Оцените материалы.": ["Oszacuj materiały.", "Оцініть матеріали."],
  "Добавьте фото, укажите тип системы и размеры. Планировщик рассчитает предварительный список материалов и откроет поиск товаров в Leroy Merlin.": ["Dodaj zdjęcie, wybierz typ instalacji i podaj wymiary. Planer przygotuje wstępną listę materiałów i otworzy wyszukiwanie produktów w Leroy Merlin.", "Додайте фото, вкажіть тип системи та розміри. Планувальник складе попередній список матеріалів і відкриє пошук товарів у Leroy Merlin."],
  "Фото остаётся на вашем устройстве": ["Zdjęcie pozostaje na Twoim urządzeniu", "Фото залишається на вашому пристрої"],
  "Ручные замеры и редактируемый прайс": ["Ręczne pomiary i edytowalny cennik", "Ручні заміри та редагований прайс"],
  "Заявка сантехнику через WhatsApp": ["Zapytanie do hydraulika przez WhatsApp", "Запит сантехніку через WhatsApp"],
  "Открыть планировщик": ["Otwórz planer", "Відкрити планувальник"],
  "Предварительная схема трубопровода": ["Wstępny schemat instalacji", "Попередня схема трубопроводу"],
  "Схема трубы с поворотами": ["Schemat rury z kolankami", "Схема труби з поворотами"],
  "СХЕМА ТРАССЫ": ["SCHEMAT TRASY", "СХЕМА ТРАСИ"],
  "Материалы и количество": ["Materiały i ilości", "Матеріали та кількість"],
  "Расчёт по вашему прайсу": ["Obliczenia według Twojego cennika", "Розрахунок за вашим прайсом"],
  "ПОИСК ТОВАРОВ ↗": ["WYSZUKIWANIE PRODUKTÓW ↗", "ПОШУК ТОВАРІВ ↗"],
  "Написать нам": ["Napisz do nas", "Написати нам"],
  "САНТЕХНИЧЕСКАЯ СЛУЖБА · ПОЗНАНЬ": ["USŁUGI HYDRAULICZNE · POZNAŃ", "САНТЕХНІЧНА СЛУЖБА · ПОЗНАНЬ"],
  "Проблема с трубами?": ["Problem z rurami?", "Проблема з трубами?"],
  "Решим по делу.": ["Rozwiążemy ją konkretnie.", "Вирішимо по суті."],
  "Прочистка канализации, диагностика и ремонт труб — для квартир, домов и бизнеса. Сначала разберёмся в ситуации, затем согласуем стоимость.": ["Udrażnianie kanalizacji, diagnostyka i naprawa rur — w mieszkaniach, domach i firmach. Najpierw poznamy sytuację, a potem uzgodnimy cenę.", "Прочищення каналізації, діагностика та ремонт труб — для квартир, будинків і бізнесу. Спочатку з’ясуємо ситуацію, потім узгодимо вартість."],
  "Обсудить проблему": ["Opisz problem", "Обговорити проблему"],
  "Позвонить": ["Zadzwoń", "Зателефонувати"],
  "Без лишних обещаний": ["Bez pustych obietnic", "Без зайвих обіцянок"],
  "Объясним варианты и согласуем работу": ["Wyjaśnimy możliwości i uzgodnimy zakres prac", "Пояснимо варіанти та узгодимо роботи"],
  "Иллюстрация диагностики канализационной системы": ["Ilustracja diagnostyki kanalizacji", "Ілюстрація діагностики каналізаційної системи"],
  "Находим причину": ["Znajdujemy przyczynę", "Знаходимо причину"],
  "и устраняем её": ["i usuwamy ją", "і усуваємо її"],
  "На связи": ["Jesteśmy dostępni", "На зв’язку"],
  "без выходных": ["również w weekendy", "без вихідних"],
  "01 — САНТЕХНИЧЕСКИЕ РАБОТЫ": ["01 — USŁUGI HYDRAULICZNE", "01 — САНТЕХНІЧНІ РОБОТИ"],
  "Изучить услуги": ["Poznaj usługi", "Переглянути послуги"],
  "Преимущества сервиса": ["Zalety usługi", "Переваги сервісу"],
  "Понятная коммуникация": ["Jasna komunikacja", "Зрозуміла комунікація"],
  "Уточним детали до выезда": ["Ustalimy szczegóły przed przyjazdem", "Уточнимо деталі до виїзду"],
  "Опытные мастера": ["Doświadczeni fachowcy", "Досвідчені майстри"],
  "Работы разного уровня сложности": ["Prace o różnym stopniu trudności", "Роботи різного рівня складності"],
  "Гарантия на работы": ["Gwarancja na wykonane prace", "Гарантія на роботи"],
  "Условия зависят от услуги": ["Warunki zależą od usługi", "Умови залежать від послуги"],
  "Удобная оплата": ["Wygodne płatności", "Зручна оплата"],
  "Наличный и безналичный расчёт": ["Płatność gotówką lub bezgotówkowo", "Готівковий і безготівковий розрахунок"],
  "ЧЕМ МОЖЕМ ПОМОЧЬ": ["W CZYM MOŻEMY POMÓC", "ЧИМ МОЖЕМО ДОПОМОГТИ"],
  "Работаем с трубами.": ["Zajmujemy się instalacjami.", "Працюємо з трубами."],
  "От засора до диагностики.": ["Od zatoru po diagnostykę.", "Від засмічення до діагностики."],
  "Подберём способ под тип системы и ситуацию. Если не знаете, как называется проблема — просто опишите симптомы.": ["Dobierzemy metodę do instalacji i sytuacji. Jeśli nie wiesz, jak nazwać problem — po prostu opisz objawy.", "Підберемо спосіб відповідно до системи та ситуації. Якщо не знаєте, як називається проблема, просто опишіть симптоми."],
  "01 / САНИТАРНАЯ СИСТЕМА": ["01 / KANALIZACJA", "01 / КАНАЛІЗАЦІЯ"],
  "Прочистка канализации": ["Udrażnianie kanalizacji", "Прочищення каналізації"],
  "Квартиры, частные дома, заведения и другие объекты.": ["Mieszkania, domy, lokale i inne obiekty.", "Квартири, приватні будинки, заклади та інші об’єкти."],
  "от": ["od", "від"],
  "30 zł/м": ["30 zł/m", "30 zł/м"],
  "Уточнить стоимость": ["Zapytaj o cenę", "Уточнити вартість"],
  "02 / ДИАГНОСТИКА": ["02 / DIAGNOSTYKA", "02 / ДІАГНОСТИКА"],
  "Видеодиагностика": ["Diagnostyka kamerą", "Відеодіагностика"],
  "Осмотр труб изнутри, чтобы точнее определить место и характер проблемы.": ["Inspekcja wnętrza rur, aby dokładniej ustalić miejsce i rodzaj problemu.", "Огляд труб зсередини, щоб точніше визначити місце та характер проблеми."],
  "Цена по ситуации": ["Cena zależna od sytuacji", "Ціна залежить від ситуації"],
  "03 / ГИДРОДИНАМИКА": ["03 / CZYSZCZENIE HYDRODYNAMICZNE", "03 / ГІДРОДИНАМІЧНЕ ОЧИЩЕННЯ"],
  "Промывка труб": ["Płukanie rur", "Промивання труб"],
  "Гидродинамическая очистка труб от загрязнений и отложений.": ["Hydrodynamiczne usuwanie zanieczyszczeń i osadów z rur.", "Гідродинамічне очищення труб від забруднень і відкладень."],
  "04 / РЕМОНТ И МОНТАЖ": ["04 / NAPRAWA I MONTAŻ", "04 / РЕМОНТ І МОНТАЖ"],
  "Замена и монтаж труб": ["Wymiana i montaż rur", "Заміна та монтаж труб"],
  "Водопровод, канализация и системы отопления.": ["Instalacje wodne, kanalizacyjne i grzewcze.", "Водопровід, каналізація та системи опалення."],
  "Обсудить работу": ["Omów zakres prac", "Обговорити роботу"],
  "05 / ДОПОЛНИТЕЛЬНЫЕ РАБОТЫ": ["05 / DODATKOWE PRACE", "05 / ДОДАТКОВІ РОБОТИ"],
  "Колодцы, ливневая система, разморозка": ["Studzienki, kanalizacja deszczowa, rozmrażanie rur", "Колодязі, зливова система, розморожування"],
  "Обслуживание смотровых и канализационных колодцев, прочистка ливневой канализации и помощь при замерзании труб.": ["Konserwacja studzienek rewizyjnych i kanalizacyjnych, udrażnianie kanalizacji deszczowej i pomoc przy zamarzniętych rurach.", "Обслуговування оглядових і каналізаційних колодязів, прочищення зливової каналізації та допомога при замерзанні труб."],
  "Оценим задачу индивидуально": ["Ocenimy każde zlecenie indywidualnie", "Оцінимо завдання індивідуально"],
  "Описать задачу": ["Opisz zlecenie", "Описати завдання"],
  "Указаны стартовые цены с исходной страницы. Итог зависит от объёма и сложности работ — стоимость согласуем заранее.": ["Podane ceny początkowe pochodzą ze strony źródłowej. Cena końcowa zależy od zakresu i trudności prac — uzgodnimy ją wcześniej.", "Вказані початкові ціни з вихідної сторінки. Остаточна вартість залежить від обсягу та складності робіт — узгодимо її заздалегідь."],
  "ПРОСТО И ПРОЗРАЧНО": ["PROSTO I PRZEJRZYŚCIE", "ПРОСТО І ПРОЗОРО"],
  "Сначала понимаем.": ["Najpierw poznajemy problem.", "Спочатку з’ясовуємо."],
  "Потом делаем.": ["Potem działamy.", "Потім діємо."],
  "Чтобы не гадать и не навязывать лишнего, начинаем с разговора: что случилось, где и как давно. Дальше согласуем план.": ["Żeby nie zgadywać i nie proponować zbędnych usług, zaczynamy od rozmowy: co się stało, gdzie i od kiedy. Następnie ustalamy plan.", "Щоб не гадати й не нав’язувати зайвого, починаємо з розмови: що сталося, де і як давно. Далі узгоджуємо план."],
  "Написать в WhatsApp": ["Napisz na WhatsApp", "Написати у WhatsApp"],
  "Расскажите, что случилось": ["Opowiedz, co się stało", "Розкажіть, що сталося"],
  "Напишите или позвоните — можно приложить фото или видео.": ["Napisz lub zadzwoń — możesz dołączyć zdjęcie albo film.", "Напишіть або зателефонуйте — можна додати фото чи відео."],
  "Уточним детали": ["Ustalimy szczegóły", "Уточнимо деталі"],
  "Зададим вопросы, чтобы понять тип системы и срочность.": ["Zadamy pytania, aby poznać rodzaj instalacji i pilność sprawy.", "Поставимо запитання, щоб зрозуміти тип системи та терміновість."],
  "Согласуем стоимость и время": ["Uzgodnimy cenę i termin", "Узгодимо вартість і час"],
  "Объясним варианты работ и договоримся о выезде.": ["Wyjaśnimy możliwe prace i ustalimy termin przyjazdu.", "Пояснимо варіанти робіт і домовимося про виїзд."],
  "Выполним работу": ["Wykonamy usługę", "Виконаємо роботу"],
  "После выполнения расскажем о результате и расчёте.": ["Po wykonaniu prac omówimy rezultat i rozliczenie.", "Після виконання розповімо про результат і розрахунок."],
  "ГДЕ РАБОТАЕМ": ["OBSZAR DZIAŁANIA", "ДЕ ПРАЦЮЄМО"],
  "Познань": ["Poznań", "Познань"],
  "и рядом.": ["i okolice.", "та околиці."],
  "Выезжаем по Познани и окрестностям. Напишите адрес или район — подтвердим, можем ли приехать.": ["Dojedżamy na terenie Poznania i okolic. Podaj adres lub dzielnicę — potwierdzimy możliwość dojazdu.", "Виїжджаємо по Познані та околицях. Напишіть адресу або район — підтвердимо, чи можемо приїхати."],
  "Уточнить выезд": ["Zapytaj o dojazd", "Уточнити виїзд"],
  "Познань и пригород": ["Poznań i okolice", "Познань і передмістя"],
  "ПЕРЕД ОБРАЩЕНИЕМ": ["PRZED KONTAKTEM", "ПЕРЕД ЗВЕРНЕННЯМ"],
  "Частые": ["Najczęstsze", "Поширені"],
  "вопросы.": ["pytania.", "запитання."],
  "Не нашли ответ? Позвоните — подскажем, с чего начать.": ["Nie znalazłeś odpowiedzi? Zadzwoń — podpowiemy, od czego zacząć.", "Не знайшли відповіді? Зателефонуйте — підкажемо, з чого почати."],
  "Сколько стоит прочистка канализации?": ["Ile kosztuje udrażnianie kanalizacji?", "Скільки коштує прочищення каналізації?"],
  "На исходной странице указана стартовая цена от 150 zł. Точная стоимость зависит от места засора, доступа и выбранного способа очистки. Уточним её до начала работ.": ["Na stronie źródłowej cena początkowa wynosi 150 zł. Dokładny koszt zależy od miejsca zatoru, dostępu i wybranej metody. Ustalimy go przed rozpoczęciem prac.", "На вихідній сторінці вказана початкова ціна від 150 zł. Точна вартість залежить від місця засмічення, доступу та способу очищення. Уточнимо її до початку робіт."],
  "Вы работаете с частными и коммерческими объектами?": ["Czy obsługujecie klientów prywatnych i firmy?", "Ви працюєте з приватними та комерційними об’єктами?"],
  "Да, можно обратиться по поводу квартиры, частного дома, кафе, офиса или другого объекта. Опишите задачу — уточним доступность нужной услуги.": ["Tak, możesz zgłosić problem w mieszkaniu, domu, kawiarni, biurze lub innym obiekcie. Opisz zlecenie — potwierdzimy dostępność usługi.", "Так, можна звернутися щодо квартири, приватного будинку, кафе, офісу чи іншого об’єкта. Опишіть завдання — уточнимо доступність послуги."],
  "Можно отправить фото или видео проблемы?": ["Czy można wysłać zdjęcie lub film przedstawiający problem?", "Чи можна надіслати фото або відео проблеми?"],
  "Да. Напишите в WhatsApp и приложите фото или видео — это поможет быстрее понять ситуацию, но не всегда заменяет осмотр на месте.": ["Tak. Napisz na WhatsApp i dołącz zdjęcie lub film — pomoże to szybciej ocenić sytuację, ale nie zawsze zastąpi oględziny na miejscu.", "Так. Напишіть у WhatsApp і додайте фото чи відео — це допоможе швидше зрозуміти ситуацію, але не завжди замінить огляд на місці."],
  "Какие способы оплаты доступны?": ["Jakie formy płatności są dostępne?", "Які способи оплати доступні?"],
  "Согласно информации на исходном сайте, доступны наличный и безналичный расчёт. Конкретный вариант лучше подтвердить при согласовании.": ["Według informacji na stronie źródłowej dostępna jest płatność gotówką i bezgotówkowa. Szczegóły warto potwierdzić podczas ustalania zlecenia.", "Згідно з інформацією на вихідному сайті, доступний готівковий і безготівковий розрахунок. Конкретний варіант краще підтвердити під час узгодження."],
  "ОСТАЛИСЬ ВОПРОСЫ?": ["MASZ PYTANIA?", "ЗАЛИШИЛИСЯ ЗАПИТАННЯ?"],
  "Расскажите,": ["Opowiedz,", "Розкажіть,"],
  "что случилось.": ["co się stało.", "що сталося."],
  "Заполните короткую форму — откроется WhatsApp с подготовленным сообщением. Вы сможете проверить его и отправить сами.": ["Wypełnij krótki formularz — otworzy się WhatsApp z przygotowaną wiadomością. Możesz ją sprawdzić i wysłać samodzielnie.", "Заповніть коротку форму — відкриється WhatsApp із підготовленим повідомленням. Ви зможете перевірити його та надіслати самостійно."],
  "Или позвоните напрямую": ["Lub zadzwoń bezpośrednio", "Або зателефонуйте напряму"],
  "Или напишите на почту": ["Lub napisz e-mail", "Або напишіть на пошту"],
  "Как к вам обращаться?": ["Jak się do Ciebie zwracać?", "Як до вас звертатися?"],
  "Ваше имя": ["Twoje imię", "Ваше ім’я"],
  "Что произошло?": ["Co się stało?", "Що сталося?"],
  "Выберите услугу": ["Wybierz usługę", "Оберіть послугу"],
  "Засор канализации": ["Zator w kanalizacji", "Засмічення каналізації"],
  "Видеодиагностика труб": ["Diagnostyka rur kamerą", "Відеодіагностика труб"],
  "Ремонт или монтаж труб": ["Naprawa lub montaż rur", "Ремонт або монтаж труб"],
  "Другая проблема": ["Inny problem", "Інша проблема"],
  "Коротко опишите проблему": ["Krótko opisz problem", "Коротко опишіть проблему"],
  "Например: засорилась раковина в квартире на Jeżyce": ["Np. zatkany zlew w mieszkaniu na Jeżycach", "Наприклад: засмітилася раковина у квартирі в Єжиці"],
  "Продолжить в WhatsApp": ["Przejdź do WhatsApp", "Продовжити у WhatsApp"],
  "Сообщение отправляется только после вашего подтверждения в WhatsApp.": ["Wiadomość zostanie wysłana dopiero po Twoim potwierdzeniu w WhatsApp.", "Повідомлення буде надіслане лише після вашого підтвердження у WhatsApp."],
  "Сантехнические услуги": ["Usługi hydrauliczne", "Сантехнічні послуги"],
  "и прочистка труб в Познани": ["i udrażnianie rur w Poznaniu", "та прочищення труб у Познані"],
  "Условия и стоимость уточняйте перед заказом.": ["Warunki i cenę ustal przed zamówieniem.", "Умови та вартість уточнюйте перед замовленням."],
  "Czysto · Познань": ["Czysto · Poznań", "Czysto · Познань"],
  "Основная навигация": ["Nawigacja główna", "Основна навігація"],
  "Открыть меню": ["Otwórz menu", "Відкрити меню"],
  "Czysto — на главную": ["Czysto — strona główna", "Czysto — на головну"],
  "Wybór języka": ["Wybór języka", "Вибір мови"],
  "Услуга": ["Usługa", "Послуга"]
}));

const pageTitles = {
  pl: "Hydraulik i udrażnianie rur w Poznaniu — Czysto",
  ru: "Сантехник и прочистка труб в Познани — Czysto",
  uk: "Сантехнік і прочищення труб у Познані — Czysto"
};

const descriptions = {
  pl: "Usługi hydrauliczne i udrażnianie kanalizacji w Poznaniu. Zaplanuj instalację, oszacuj materiały i skontaktuj się przez WhatsApp.",
  ru: "Сантехнические услуги в Познани. Спланируйте трубопровод, оцените материалы и отправьте заявку в WhatsApp.",
  uk: "Сантехнічні послуги у Познані. Сплануйте трубопровід, оцініть матеріали та надішліть запит у WhatsApp."
};

const serviceNames = {
  pl: {
    general: "usług hydraulicznych w Poznaniu",
    drain: "udrażnianie kanalizacji",
    camera: "diagnostyka rur kamerą",
    hydro: "hydrodynamiczne płukanie rur",
    pipes: "naprawę lub montaż rur",
    other: "dodatkowe usługi hydrauliczne",
    visit: "dojazd hydraulika w Poznaniu"
  },
  ru: {
    general: "сантехническая услуга в Познани",
    drain: "прочистка канализации",
    camera: "видеодиагностика труб",
    hydro: "гидродинамическая промывка труб",
    pipes: "ремонт или монтаж труб",
    other: "дополнительные сантехнические работы",
    visit: "выезд сантехника в Познани"
  },
  uk: {
    general: "сантехнічна послуга у Познані",
    drain: "прочищення каналізації",
    camera: "відеодіагностика труб",
    hydro: "гідродинамічне промивання труб",
    pipes: "ремонт або монтаж труб",
    other: "додаткові сантехнічні роботи",
    visit: "виїзд сантехніка у Познані"
  }
};

const messageTemplates = {
  pl: {
    service: "Dzień dobry! Interesuje mnie {service}. Proszę o informację o cenie i najbliższym terminie.",
    form: "Dzień dobry! Mam na imię {name}. Potrzebuję pomocy: {service}. {details}"
  },
  ru: {
    service: "Здравствуйте! Интересует услуга: {service}. Подскажите, пожалуйста, стоимость и ближайшее время.",
    form: "Здравствуйте! Меня зовут {name}. Нужна помощь: {service}. {details}"
  },
  uk: {
    service: "Добрий день! Мене цікавить послуга: {service}. Підкажіть, будь ласка, вартість і найближчий вільний час.",
    form: "Добрий день! Мене звати {name}. Потрібна допомога: {service}. {details}"
  }
};

const textNodes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (textWalker.nextNode()) {
  const node = textWalker.currentNode;
  if (node.nodeValue.trim()) {
    textNodes.push({ node, original: node.nodeValue });
  }
}

const attributeNodes = [];
document.querySelectorAll("[aria-label], [placeholder], img[alt]").forEach((element) => {
  ["aria-label", "placeholder", "alt"].forEach((attribute) => {
    if (element.hasAttribute(attribute)) {
      attributeNodes.push({ element, attribute, original: element.getAttribute(attribute) });
    }
  });
});

function translate(value, language) {
  if (language === "ru") return value;
  const localized = translations.get(value);
  return localized ? localized[language === "pl" ? 0 : 1] : value;
}

function applyLanguage(language) {
  if (!["pl", "ru", "uk"].includes(language)) return;

  document.documentElement.lang = language;
  document.title = pageTitles[language];
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = descriptions[language];

  textNodes.forEach(({ node, original }) => {
    const trimmed = original.trim();
    const leading = original.length - original.trimStart().length;
    const trailing = original.length - original.trimEnd().length;
    const end = trailing ? original.length - trailing : original.length;
    node.nodeValue = `${original.slice(0, leading)}${translate(trimmed, language)}${original.slice(end)}`;
  });

  attributeNodes.forEach(({ element, attribute, original }) => {
    element.setAttribute(attribute, translate(original, language));
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });

  document.querySelectorAll(".language-switch").forEach((switcher) => {
    switcher.setAttribute("aria-label", language === "pl" ? "Wybór języka" : language === "uk" ? "Вибір мови" : "Выбор языка");
  });

  document.querySelectorAll("[data-planner-link]").forEach((link) => {
    link.href = `/app/?lang=${language}`;
  });

  window.siteLanguage = language;
}

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("is-open");
    });
  });
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const language = window.siteLanguage || "pl";
    const serviceKey = link.dataset.service || "general";
    const service = serviceNames[language][serviceKey] || serviceNames[language].general;
    const message = messageTemplates[language].service.replace("{service}", service);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
});

const contactForm = document.querySelector("#contact-form");

if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const details = String(formData.get("details") || "").trim();
    const service = contactForm.querySelector('[name="service"]')?.selectedOptions[0]?.textContent.trim() || "";
    const language = window.siteLanguage || "pl";
    const message = messageTemplates[language].form
      .replace("{name}", name)
      .replace("{service}", service)
      .replace("{details}", details);
    window.location.assign(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`);
  });
}

applyLanguage("pl");

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
