import { Layout } from '@widgets/layout'

export default function IndexPage() {
  return (
    <Layout>
      <section className="min-h-213 bg-(image:--image-banner-mobile) bg-cover bg-center px-4 pt-46 lg:min-h-screen lg:bg-(image:--image-banner-desktop) lg:pt-76.5 lg:pl-20">
        <div className="space-y-3 lg:w-154 lg:space-y-6">
          <h1 className="font-heavy lg:text-4.25xl text-2xl">Системы обнаружения и противодействия БПЛА</h1>
          <hr className="border-accent border-b-8" />
          <p className="text-base font-bold lg:text-xl/6">
            ООО «Крайт» — российский разработчик и производитель комплексных решений для обеспечения обороны и
            защиты инфраструктурных объектов
          </p>
        </div>
      </section>

      <div className="py-4 lg:hidden">
        <img src="/icons/divider-left.svg" alt="" className="w-60" />
      </div>

      <div className="flex items-start justify-between pb-10 max-lg:hidden">
        <img src="/icons/divider-left.svg" alt="" className="w-88.5" />
        <img src="/icons/radop-logo.svg" alt="" className="h-40" />
        <img src="/icons/divider-right.svg" alt="" className="w-88.5" />
      </div>

      <section className="grid grid-cols-1 gap-8 px-2 py-10 lg:grid-cols-2 lg:px-30">
        <img src="/images/radop.webp" alt="" className="w-full" />

        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
              Комплекс «Радоп»
            </h3>
            <p className="px-2 text-justify lg:px-3">
              Специалистами компании «Крайт» разработан эффективный комплекс для защиты критически важных
              объектов от угроз, исходящих от беспилотных летательных аппаратов. Принцип
              «обнаружил-идентифицировал-уничтожил» реализован с использованием передовых технологий
              радиолокации, оптико-электроники и роботизированных средств поражения.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
              Ключевые объекты защиты
            </h3>
            <p className="flex flex-wrap gap-4">
              {RadopKeySecurityObjects.map((item) => (
                <span key={item} className="border-surface rounded-lg border-2 px-3 py-2">
                  {item}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      <div id="radio-complex">
        <img src="/icons/divider-right.svg" alt="" className="ml-auto w-60 lg:w-88.5" />
      </div>

      <section className="px-2 py-10 lg:px-30 [&>div]:not-last:mb-10">
        <h2 className="lg:font-heavy lg:text-4.25xl mb-8 text-2xl font-bold lg:mb-12">
          Радиолокационный комплекс
        </h2>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <img src="/images/radar-complex.webp" alt="" className="my-auto w-full" />

          <div className="space-y-4">
            <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
              Описание
            </h3>
            <p className="px-2 text-justify lg:px-3">
              Радиолокационная станция с интегрированной электронно-оптической системой на повортном
              устройстве обнаружения БПЛА сочетает в себе сильные стороны радара с фазированной антенной
              решеткой и электронно-оптических технологий, обеспечивая всепогодное, высокоточное получение
              изображений и возможности обнаружения БПЛА на больших и малых расстояниях.
              <br />
              <br />
              Система позволяет беспрепятственно идентифицировать, отслеживать и фиксировать цели как днем,
              так и ночью. Система поддерживает одновременный поиск и слежение в реальном времени за 200
              целями, обеспечивая комплексный мониторинг воздушных угроз от низколетящих малоразмерных ЛА.
              <br />
              <br />
              Разработанный для защиты критически важных объектов инфраструктуры, таких как аэропорты,
              электростанции, порты и городские районы, интегрированный электронно-оптический радар
              обнаружения БПЛА обеспечивает совместную работу радара и электронных устройств для формирования
              многоуровневой защиты. Он динамически корректирует стратегии обнаружения и распознавания,
              повышая точность и адаптивность к меняющимся угрозам.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-2">
            <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
              Программное обеспечение
            </h3>
            <img
              src="/images/radar-complex-ui.webp"
              alt="Интерфейс программного обеспечения"
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
              Основные характеристики
            </h3>

            <div className="border-surface bg-primary-2/10 rounded-lg border-2 p-3">
              <h4 className="mb-4 font-semibold">Зона обзора</h4>
              <ul className="list-disc space-y-3 pl-4">
                <li>Азимутальное покрытие: 90° (Электронное сканирование)</li>
                <li>360° (Механическое сканирование)</li>
                <li>Угол места: 60°</li>
              </ul>
            </div>

            <div className="border-surface bg-primary-2/10 rounded-lg border-2 p-3">
              <h4 className="mb-4 font-semibold">Дальность обнаружения</h4>
              <ul className="list-disc space-y-3 pl-4">
                <li>≥7 км (ЭПР цели = 0,01 м²)</li>
                <li>≥10 км (ЭПР цели = 0,5 м²)</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-(image:--image-radar-complex-table-border) bg-contain bg-bottom bg-no-repeat max-lg:hidden">
          <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
            Технические характеристики
          </h3>

          <div className="px-29 pt-4 pb-10">
            <table className="text-base [&_tr]:grid [&_tr]:grid-cols-7">
              <thead>
                <tr className="bg-primary-1 text-center font-bold text-white">
                  <th className="col-span-3 py-2">Наименование параметра</th>
                  <th className="col-span-4 py-2">РАДАР M 360°</th>
                </tr>
              </thead>
              <tbody className="[&_tr,&_td]:border-surface uppercase [&_td]:col-span-4 [&_td]:px-3 [&_td]:py-2 [&_td]:text-left [&_td]:not-last:border-r [&_td]:first:col-span-3 [&_td]:first:text-right [&_tr]:border-b">
                <tr>
                  <td>ДАЛЬНОСТЬ ОБНАРУЖЕНИЯ</td>
                  <td className="col-span-2! text-center!">≥7 км (ЭПР цели=0.01м²)</td>
                  <td className="col-span-2! text-center!">≥10 км (ЭПР цели=0.5м²)</td>
                </tr>
                <tr>
                  <td>ОПИСАНИЕ</td>
                  <td>Одна секция + Механический вращатель</td>
                </tr>
                <tr>
                  <td className="flex items-center justify-end">РЕЖИМ РАБОТЫ</td>
                  <td>
                    2D Активная Фазированная Антенная Решетка (АФАР)
                    <br />
                    Линейно-частотная модуляция (ЛЧМ) импульс
                  </td>
                </tr>
                <tr>
                  <td>РЕЖИМ СКАНИРОВАНИЯ</td>
                  <td>
                    Азимут (Электронное/Мех. сканир.)
                    <br />+ Угол места (Электронное сканир.)
                  </td>
                </tr>
                <tr>
                  <td>ЧАСТОТНЫЙ ДИАПАЗОН</td>
                  <td>Ku-диапазон (15.6 – 16.5) ГГц</td>
                </tr>
                <tr>
                  <td>ПЕРИОД СКАНИРОВАНИЯ</td>
                  <td>15 об/мин (4 с/оборот)</td>
                </tr>
                <tr>
                  <td>КОЛИЧЕСТВО ЧАСТОТ</td>
                  <td>10</td>
                </tr>
                <tr>
                  <td>МЕТОД ВЫБОРА</td>
                  <td>Функция автоматической подстройки частоты</td>
                </tr>
                <tr className="bg-primary-2/10">
                  <td className="flex-center col-span-1! flex">ЗОНА ОБЗОРА</td>
                  <td className="col-span-2! p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">АЗИМУТАЛЬНЫЙ СЕКТОР</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">СЕКТОР ПО УГЛУ МЕСТа</td>
                    </tr>
                  </td>
                  <td className="p-0!">
                    <tr className="block!">
                      <td>90°(Эл. сканир.), 360°(Мех. сканир.)</td>
                    </tr>
                    <tr className="block!">
                      <td>60°</td>
                    </tr>
                  </td>
                </tr>
                <tr>
                  <td>ВЫСОТА ОБНАРУЖЕНИЯ</td>
                  <td>≤5000 м</td>
                </tr>
                <tr>
                  <td>ДИАПАЗОН СКОРОСТЕЙ ЦЕЛИ</td>
                  <td>1~200 м/с</td>
                </tr>
                <tr className="bg-primary-2/10">
                  <td className="flex-center col-span-1! flex text-left!">ЧАСТОТА ОБНОВЛЕНИЯ ДАННЫХ</td>
                  <td className="col-span-2! p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">ПОИСК (СОПРОВОЖДЕНИЕ)</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">НАВЕДЕНИЕ</td>
                    </tr>
                  </td>
                  <td className="p-0!">
                    <tr className="block!">
                      <td>≤3с (Эл. сканир.), ≤4с (Мех. сканир.)</td>
                    </tr>
                    <tr className="block!">
                      <td>≤0.2с (Эл. сканир.)</td>
                    </tr>
                  </td>
                </tr>
                <tr>
                  <td className="flex-center col-span-1! flex text-left!">ТОЧНОСТЬ ЛОКАЦИИ</td>
                  <td className="col-span-2! p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">ПОИСК (СОПРОВОЖДЕНИЕ)</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">НАВЕДЕНИЕ</td>
                    </tr>
                  </td>
                  <td className="p-0!">
                    <tr className="block!">
                      <td>Дальность: ≤10м, Азимут: ≤0.4°, Угол места: ≤0.6°</td>
                    </tr>
                    <tr className="block!">
                      <td>Дальность: ≤5м, Азимут: ≤0.2°, Угол места: ≤0.3°</td>
                    </tr>
                  </td>
                </tr>
                <tr className="bg-primary-2/10">
                  <td className="flex-center col-span-1! flex text-left!">УГЛОВОЕ РАЗРЕШЕНИЕ</td>
                  <td className="col-span-2! p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">ПОИСК</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">СОПРОВОЖДЕНИЕ</td>
                    </tr>
                  </td>
                  <td className="p-0!">
                    <tr className="block!">
                      <td>Азимут: ≤0.4°, Угол места: ≤0.6°</td>
                    </tr>
                    <tr className="block!">
                      <td>Азимут: ≤0.2°, Угол места: ≤0.3°</td>
                    </tr>
                  </td>
                </tr>
                <tr>
                  <td>МЁРТВАЯ ЗОНА</td>
                  <td>≤150 м</td>
                </tr>
                <tr>
                  <td>ЧУВСТВИТЕЛЬНОСТЬ ПРИЁМНИКА</td>
                  <td>-125 дБм</td>
                </tr>
                <tr>
                  <td>КОЭФФИЦИЕНТ УСИЛЕНИЯ АНТЕННЫ</td>
                  <td>29 дБ</td>
                </tr>
                <tr>
                  <td>ШИРИНА ЛУЧА ПО АЗИМУТУ</td>
                  <td className="col-span-2! text-center!">6°</td>
                  <td className="col-span-2! text-center!">4°</td>
                </tr>
                <tr className="bg-primary-2/10">
                  <td className="flex-center col-span-1! flex text-left!">АНТЕННА</td>
                  <td className="col-span-2! p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">ШИРИНА ЛУЧА ПО УГЛУ МЕСТА</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">
                        УРОВЕНЬ БОКОВЫХ <br />
                        ЛЕПЕСТКОВ АНТЕННЫ
                      </td>
                    </tr>
                  </td>
                  <td className="flex flex-col p-0!">
                    <tr className="grid-cols-2!">
                      <td className="col-span-1! text-center!">6°</td>
                      <td className="col-span-1! text-center!">4°</td>
                    </tr>
                    <tr className="flex! flex-1 items-center">
                      <td>12 Вт (Пер.); 25 Вт (Пр.)</td>
                    </tr>
                  </td>
                </tr>
                <tr>
                  <td>МЕТОД ЗАЩИТЫ ОТ ПОМЕХ</td>
                  <td>Сжатие импульсов; Кодированные импульсы; ЛЧМ</td>
                </tr>
                <tr>
                  <td>КЛИМАТИЧЕСКОЕ ИСПОЛНЕНИЕ</td>
                  <td>Работа в любых погодных условиях</td>
                </tr>
                <tr className="bg-primary-2/10">
                  <td>ПИТАНИЕ</td>
                  <td>+24В</td>
                </tr>
                <tr>
                  <td>ПОТРЕБЛЯЕМАЯ МОЩНОСТЬ</td>
                  <td>400 Вт</td>
                </tr>
                <tr className="bg-primary-2/10">
                  <td>УПРАВЛЕНИЕ</td>
                  <td>LAN (Возможность сетевого взаимодействия с другими устройствами через LAN)</td>
                </tr>
                <tr>
                  <td>ГАБАРИТЫ</td>
                  <td>554 х339 х118.6 мм</td>
                </tr>
                <tr className="bg-primary-2/10">
                  <td>РАБОЧАЯ ТЕМПЕРАТУРА</td>
                  <td>-40 °С ~ +70 °С</td>
                </tr>
                <tr>
                  <td>МАССА</td>
                  <td>до 40 кг</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="py-4 lg:py-10" id="optik-moduel">
        <img src="/icons/divider-left.svg" alt="" className="mr-auto w-60 lg:w-88.5" />
      </div>

      <section className="px-2 py-10 lg:px-30 [&>div]:not-last:mb-10">
        <h2 className="lg:font-heavy lg:text-4.25xl mb-8 text-2xl font-bold lg:mb-12">
          Оптико-телевизионный модуль
        </h2>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <img src="/images/optical-television-module.webp" alt="" className="w-full lg:hidden" />

          <div className="space-y-4">
            <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
              Описание
            </h3>
            <p className="px-2 text-justify lg:px-3">
              Оптико-тепловизионный модуль с распознаванием и сопровождением целей на расстоянии — это
              передовое электронно-оптическое решение для наблюдения, предназначенное для высокоточного
              обнаружения, сопровождения и распознавания различных целей на суше, море и в воздухе. Используя
              комбинацию видимого света и тепловизионного изображения, эта система интегрирует многоканальное
              слияние данных, периферийные вычисления и распознавание целей на основе искусственного
              интеллекта для обеспечения непревзойденной операционной производительности. Её надежная
              конструкция обеспечивает стабильную работу в суровых условиях окружающей среды, что делает её
              идеальной для применения в сфере безопасности, мониторинга и обнаружения на объектах критической
              инфраструктуры, в системах общественной безопасности и охраны окружающей среды.
            </p>
          </div>

          <img src="/images/optical-television-module.webp" alt="" className="my-auto w-full max-lg:hidden" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-2">
            <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
              Основные характеристики
            </h3>

            <div className="border-surface bg-primary-2/10 rounded-lg border-2 p-3">
              <h4 className="mb-4 font-semibold">Обзор по азимуту и углу места</h4>
              <ul className="list-disc space-y-3 pl-4">
                <li>Азимут: 0-360° непрерывное вращение</li>
                <li>Угол места: от -90° до +90°, широкий диапазон обзора</li>
              </ul>
            </div>

            <div className="border-surface bg-primary-2/10 rounded-lg border-2 p-3">
              <h4 className="mb-4 font-semibold">Зона обзора</h4>
              <ul className="list-disc space-y-3 pl-4">
                <li>Азимутальное покрытие: 90° (Электронное сканирование)</li>
                <li>360° (Механическое сканирование)</li>
                <li>Угол места: 60°</li>
              </ul>
            </div>

            <ul className="list-disc space-y-2 pl-7.5 *:py-2">
              <li>Двухспектральное изображение (Видимое + Тепловизионное)</li>
              <li>Автоматическое увеличение/фокусировка и оптика с проникновением сквозь туман</li>
              <li>Периферийные вычисления на ИИ с расширенным распознаванием целей</li>
              <li>Интегрированное обнаружение, сопровождение, оповещение и сигнализация тепловых целей</li>
              <li>Совместимость с множеством источников ввода</li>
              <li>Низкое энергопотребление</li>
              <li>Степень защиты IP66 и прочная конструкция</li>
              <li>Обнаружение низколетящих и крупных воздушных судов</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
              Программное обеспечение
            </h3>
            <img
              src="/images/optical-television-module-ui.webp"
              alt="Интерфейс программного обеспечения"
              className="w-full"
            />
            <img
              src="/images/optical-television-module-settings-ui.webp"
              alt="Интерфейс программного обеспечения"
              className="w-full"
            />
          </div>
        </div>

        <div className="bg-(image:--image-optical-television-module-table-border) bg-contain bg-bottom bg-no-repeat max-lg:hidden">
          <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
            Технические характеристики
          </h3>

          <div className="px-29 pt-4 pb-10">
            <table className="text-base [&_tr]:grid [&_tr]:grid-cols-7">
              <thead>
                <tr className="bg-primary-1 text-center font-bold text-white">
                  <th className="py-2">Подсистема</th>
                  <th className="col-span-2 py-2">Наименование параметра</th>
                  <th className="col-span-4 py-2">РАДАР M 360°</th>
                </tr>
              </thead>
              <tbody className="[&_tr,&_td]:border-surface [&>tr]:even:bg-primary-2/10 uppercase [&_td]:px-3 [&_td]:py-2 [&_td]:not-last:border-r [&_tr]:border-b">
                <tr>
                  <td className="flex items-center text-right">ВИДИМОЕ ИЗОБРАЖЕнИЕ</td>
                  <td className="col-span-2 p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">РАЗРЕШЕНИЕ ВИДЕО</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">ФОКУСНОЕ РАССТОЯНИЕ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">РЕЖИМЫ ИЗОБРАЖЕНИЯ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">КОРРЕКЦИЯ ИЗОБРАЖЕНИЯ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">ПАРАМЕТРЫ ВИДЕО</td>
                    </tr>
                    <tr className="flex! border-none!">
                      <td className="flex-1 text-right">РЕЖИМ ФОКУСИРОВКИ</td>
                    </tr>
                  </td>
                  <td className="col-span-4 p-0!">
                    <tr className="block!">
                      <td>1920×1080 точек 25/30 кадр/с</td>
                    </tr>
                    <tr className="block!">
                      <td>6.5-312 мм, увеличение 48Х</td>
                    </tr>
                    <tr className="block!">
                      <td>Цветное / ЧБ / Оптика с проникновением тумана</td>
                    </tr>
                    <tr className="block!">
                      <td>WDR / 3DNR / AWB / Регулировка усиления</td>
                    </tr>
                    <tr className="block!">
                      <td>Яркость, Контраст, Резкость, Насыщенность</td>
                    </tr>
                    <tr className="block! border-none!">
                      <td>Авто / Ручной</td>
                    </tr>
                  </td>
                </tr>

                <tr>
                  <td className="flex items-center text-right">
                    ДНЕВНАЯ ПРОИЗВОДИт-сТЬ <br />
                    (БПЛА Φ=0.35М)
                  </td>
                  <td className="col-span-2 p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">ДАЛЬНОСТЬ ОБНАРУЖЕНИЯ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">ДАЛЬНОСТЬ СОПРОВОЖДЕНИЯ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">ДАЛЬНОСТЬ РАСПОЗНАВАНИЯ</td>
                    </tr>
                    <tr className="flex! border-none!">
                      <td className="flex-1 text-right">УСЛОВИЯ ИСПЫТАНИЙ</td>
                    </tr>
                  </td>
                  <td className="col-span-4 p-0!">
                    <tr className="block!">
                      <td>≥7 км</td>
                    </tr>
                    <tr className="block!">
                      <td>≥7 км</td>
                    </tr>
                    <tr className="block!">
                      <td>≥7 км</td>
                    </tr>
                    <tr className="block! border-none!">
                      <td>20°C, Дальность видимости ≥20км, Влажность {'<'}40%</td>
                    </tr>
                  </td>
                </tr>

                <tr>
                  <td></td>
                  <td className="col-span-2 grid grid-rows-6 p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">ТИП ДЕТЕКТОРА</td>
                    </tr>
                    <tr className="row-span-2 flex! items-center">
                      <td className="flex-1 text-right">РАЗРЕШЕНИЕ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">ФОКУСНОЕ РАССТОЯНИЕ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">РЕЖИМЫ ИЗОБРАЖЕНИЯ</td>
                    </tr>
                    <tr className="flex! border-none!">
                      <td className="flex-1 text-right">ПАРАМЕТРЫ ВИДЕО</td>
                    </tr>
                  </td>
                  <td className="col-span-4 p-0!">
                    <tr className="block!">
                      <td>Неохлаждаемый детектор</td>
                    </tr>
                    <tr className="block!">
                      <td>640×512 (формирование изображения)</td>
                    </tr>
                    <tr className="block!">
                      <td>1280 × 1024 (кодирование)</td>
                    </tr>
                    <tr className="block!">
                      <td>Фиксированное 75 мм</td>
                    </tr>
                    <tr className="block!">
                      <td>B-Hot / W-Hot / Псевдоцвет</td>
                    </tr>
                    <tr className="block! border-none!">
                      <td>Яркость, Контраст, Резкость, Насыщенность</td>
                    </tr>
                  </td>
                </tr>

                <tr>
                  <td className="flex items-center text-right">
                    НОЧНАЯ ПРОИЗВОДИТ-СТЬ <br />
                    (БПЛА Φ=0.35М)
                  </td>
                  <td className="col-span-2 p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">ДАЛЬНОСТЬ ОБНАРУЖЕНИЯ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">ДАЛЬНОСТЬ СОПРОВОЖДЕНИЯ</td>
                    </tr>
                    <tr className="flex! border-none!">
                      <td className="flex-1 text-right">ДАЛЬНОСТЬ РАСПОЗНАВАНИЯ</td>
                    </tr>
                  </td>
                  <td className="col-span-4 p-0!">
                    <tr className="block!">
                      <td>≥1.2 км</td>
                    </tr>
                    <tr className="block!">
                      <td>≥1.0 км</td>
                    </tr>
                    <tr className="block! border-none!">
                      <td>≥0.8 км</td>
                    </tr>
                  </td>
                </tr>

                <tr>
                  <td className="flex items-center text-right">ПОВОРОТНО-НАКЛОННОЕ УСТРОЙСТВО (ПНУ)</td>
                  <td className="col-span-2 grid grid-rows-9 p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">ПРИВОДНОЙ МЕХАНИЗМ</td>
                    </tr>
                    <tr className="row-span-2 flex! items-center">
                      <td className="flex-1 text-right">
                        ДИАПАЗОН/СКОРОСТЬ <br />
                        ПО АЗИМУТУ
                      </td>
                    </tr>
                    <tr className="row-span-2 flex! items-center">
                      <td className="flex-1 text-right">
                        ДИАПАЗОН/СКОРОСТЬ <br />
                        ПО УГЛУ МЕСТА
                      </td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">СТАБИЛИЗАЦИЯ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">ТОЧНОСТЬ ПРЕДУСТАНОВКИ</td>
                    </tr>
                    <tr className="row-span-2 flex! border-none!">
                      <td className="flex flex-1 items-center justify-end">ФУНКЦИИ</td>
                    </tr>
                  </td>
                  <td className="col-span-4 grid grid-rows-9 p-0!">
                    <tr className="block!">
                      <td>Шаговый двигатель + ПИД-регулирование с обратной связью</td>
                    </tr>
                    <tr className="block!">
                      <td>0° ~ 360° непрерывно</td>
                    </tr>
                    <tr className="block!">
                      <td>0.1° ~ 80°/с (при управлении с клавиш)</td>
                    </tr>
                    <tr className="block!">
                      <td>-90° ~ +90°</td>
                    </tr>
                    <tr className="block!">
                      <td>0.1° ~ 60°/с (при управлении с клавиш)</td>
                    </tr>
                    <tr className="block!">
                      <td>Электронная стабилизация изображения (EIS)</td>
                    </tr>
                    <tr className="block!">
                      <td>±0.01°</td>
                    </tr>
                    <tr className="row-span-2 flex! border-none!">
                      <td className="flex flex-1 items-center">
                        3D-упр./Деж. поз./Автопатруль/Скан-е по шаб./Огр-е ск-ти трансфокатора
                      </td>
                    </tr>
                  </td>
                </tr>

                <tr>
                  <td className="flex items-center text-right">АНАЛИТИКА НА ИИ</td>
                  <td className="col-span-2 grid grid-rows-7 p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">АВТОПОИСК</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">РЕЖИМ НАВЕДЕНИЯ</td>
                    </tr>
                    <tr className="row-span-2 flex! items-center">
                      <td className="flex-1 text-right">РЕЖИМЫ СОПРОВОЖДЕНИЯ</td>
                    </tr>
                    <tr className="row-span-2 flex! items-center">
                      <td className="flex-1 text-right">РАСПОЗНАВАНИЕ ЦЕЛЕЙ</td>
                    </tr>
                    <tr className="flex! border-none!">
                      <td className="flex-1 text-right">ТРЕВОЖНАЯ СИГНАЛИЗАЦИЯ</td>
                    </tr>
                  </td>
                  <td className="col-span-4 grid grid-rows-7 p-0!">
                    <tr className="block!">
                      <td>Обнар-е движ. целей по всему экрану/поиск тепловых целей</td>
                    </tr>
                    <tr className="block!">
                      <td>Радар / Спектр / TDOA/ADS-B / Многоточечное ЭО / ИК сопровождение</td>
                    </tr>
                    <tr className="row-span-2 flex! items-center">
                      <td>По признакам / По движению / По указанию / Ручное сопровождение</td>
                    </tr>
                    <tr className="row-span-2 flex! items-center">
                      <td>{'>'}80 категорий (БПЛА/люди/транспорт/суда/птицы) с оценкой сходства</td>
                    </tr>
                    <tr className="block! border-none!">
                      <td>Передача по протоколу /Снимок /Предустановленная позиция</td>
                    </tr>
                  </td>
                </tr>

                <tr>
                  <td className="flex items-center text-right">ВИДЕОСИСТЕМА</td>
                  <td className="col-span-2 grid grid-rows-6 p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">СЖАТИЕ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">ПРОТОКОЛЫ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">СЕТЕВЫЕ ПРОТОКОЛЫ</td>
                    </tr>
                    <tr className="flex!">
                      <td className="flex-1 text-right">СЕТЕВЫЕ ФУНКЦИИ</td>
                    </tr>
                    <tr className="row-span-2 flex! items-center border-none!">
                      <td className="flex-1 text-right">ДИАГНОСТИКА</td>
                    </tr>
                  </td>
                  <td className="col-span-4 grid grid-rows-6 p-0!">
                    <tr className="block!">
                      <td>H.265 / H.264 / MJPEG (только для снимков)</td>
                    </tr>
                    <tr className="block!">
                      <td>ONVIF / GB T-28181 / RTSP</td>
                    </tr>
                    <tr className="block!">
                      <td>Ipv4 / TCP / IP / UDP</td>
                    </tr>
                    <tr className="block!">
                      <td>Удаленное обновление / Виртуальный двойной IP</td>
                    </tr>
                    <tr className="row-span-2 flex! items-center border-none!">
                      <td>Обнаружение IP-конфликтов / Мониторинг связи / Ведение журналов</td>
                    </tr>
                  </td>
                </tr>

                <tr>
                  <td className="flex items-center justify-end">ИНТЕРФЕЙСЫ</td>
                  <td className="col-span-2 flex items-center justify-end">РАЗЪЕМЫ</td>
                  <td className="col-span-4">
                    Круглый разъем военного стандарта (DC24V/10-100Mbps auto Ethernet)
                  </td>
                </tr>

                <tr>
                  <td className="flex items-center text-right">ОКРУЖАЮЩАЯ СРЕДА</td>
                  <td className="col-span-2 p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">СТЕПЕНЬ ЗАЩИТЫ IP</td>
                    </tr>
                    <tr className="flex! border-none!">
                      <td className="flex-1 text-right">РАБОЧАЯ ТЕМПЕРАТУРА</td>
                    </tr>
                  </td>
                  <td className="col-span-4 p-0!">
                    <tr className="block!">
                      <td>Ip66</td>
                    </tr>
                    <tr className="block! border-none!">
                      <td>20°C ~ +60°C</td>
                    </tr>
                  </td>
                </tr>

                <tr>
                  <td className="flex items-center justify-end">ПИТАНИЕ</td>
                  <td className="col-span-2 p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">ВХОД</td>
                    </tr>
                    <tr className="flex! border-none!">
                      <td className="flex-1 text-right">ПОТРЕБЛЕНИЕ</td>
                    </tr>
                  </td>
                  <td className="col-span-4 p-0!">
                    <tr className="block!">
                      <td>Ac100 ~ 120V / AC200 ~ 240V ± 15%</td>
                    </tr>
                    <tr className="block! border-none!">
                      <td>Установившееся ≤ 40 Вт / Пиковое ≤ 60 Вт</td>
                    </tr>
                  </td>
                </tr>

                <tr>
                  <td className="flex items-center justify-end">ФИЗИЧЕСКИЕ</td>
                  <td className="col-span-2 p-0!">
                    <tr className="flex!">
                      <td className="flex-1 text-right">ГАБАРИТЫ</td>
                    </tr>
                    <tr className="flex! border-none!">
                      <td className="flex-1 text-right">МАССА</td>
                    </tr>
                  </td>
                  <td className="col-span-4 p-0!">
                    <tr className="block!">
                      <td>355(Ш) × 246(Г) × 278(В) мм</td>
                    </tr>
                    <tr className="block! border-none!">
                      <td>≤9кг</td>
                    </tr>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="py-4 lg:py-10">
        <img src="/icons/divider-right.svg" alt="" className="ml-auto w-60 lg:w-88.5" id="antidron" />
      </div>

      <section className="px-2 py-10 lg:px-30 [&>div]:not-last:mb-10">
        <h2 className="lg:font-heavy lg:text-4.25xl mb-8 text-2xl font-bold lg:mb-12">Платформа антидрон</h2>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <img src="/images/anti-dron-platform.webp" alt="" className="w-full lg:hidden" />

          <div className="space-y-10">
            <div className="space-y-4">
              <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
                Описание
              </h3>
              <p className="px-2 text-justify lg:px-3">
                Наша платформа представляет собой комплексное программно-аппаратное решение для создания
                сплошного радиолокационного поля и эффективного противодействия воздушным угрозам. Система
                объединяет данные с различных постов обнаружения и типов оборудования в единую картину,
                обеспечивая полный цикл контроля воздушной обстановки.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
                Преимущества
              </h3>

              <div className="border-surface bg-primary-2/10 rounded-lg border-2 p-3">
                <h4 className="mb-3 font-semibold uppercase">Единая картина</h4>
                <p>Интеграция «разнородных» сенсоров в единый информационный контур</p>
              </div>

              <div className="border-surface bg-primary-2/10 rounded-lg border-2 p-3">
                <h4 className="mb-3 font-semibold uppercase">МАСШТАБИРУЕМОСТЬ</h4>
                <p>
                  Гибкая архитектура позволяет наращивать систему, добавляя новые посты и типы оборудования
                </p>
              </div>

              <div className="border-surface bg-primary-2/10 rounded-lg border-2 p-3">
                <h4 className="mb-3 font-semibold uppercase">ОТКРЫТОСТЬ</h4>
                <p>
                  Возможность работы с оборудованием от множества производителей, защита от вендорской
                  привязки
                </p>
              </div>
              <div className="border-surface bg-primary-2/10 rounded-lg border-2 p-3">
                <h4 className="mb-3 font-semibold uppercase">СКВОЗНАЯ ФУНКЦИОНАЛЬНОСТЬ</h4>
                <p>
                  Полный цикл от обнаружения цели до ее нейтрализации с помощью встроенных средств перехвата
                </p>
              </div>
            </div>
          </div>

          <img src="/images/anti-dron-platform.webp" alt="" className="w-full max-lg:hidden" />
        </div>

        <div className="space-y-4">
          <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
            Возможности
          </h3>
          <div className="grid grid-cols-1 gap-1.5 lg:grid-cols-4 lg:gap-8">
            {AntiDronPlatformCapabilities.map((item) => (
              <p
                key={item}
                className="border-surface flex-center flex rounded-lg border-2 p-3 lg:text-center"
              >
                {item}
              </p>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <img src="/images/anti-dron-platform-radar-complex.webp" alt="" className="w-full lg:p-6" />

          <div className="space-y-8">
            <div className="space-y-2">
              <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
                Радиолокационный комплекс
              </h3>
              <p className="px-3 py-2 text-justify">
                Радиолокационная станция (РЛС) малой мощности предназначена для эффективного обнаружения,
                сопровождения и классификации малозаметных БПЛА.
              </p>
              <p className="space-y-3 px-3 py-2">
                <h4>Принцип действия:</h4>
                <ul className="list-disc space-y-3 pl-3.5">
                  <li>Высокоточное обнаружение</li>
                  <li>Измерение координат и скорости</li>
                  <li>Построение траектории и полного вектора скорости</li>
                  <li>Первичная классификация объектов</li>
                </ul>
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
                Ключевые преимущества
              </h3>
              <p className="flex flex-wrap gap-4">
                {AntiDronPlatformRadarComplexKeyAdvantages.map((item) => (
                  <span key={item} className="border-surface rounded-lg border-2 px-3 py-2">
                    {item}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <img src="/images/anti-dron-platform-camera.webp" alt="" className="w-full lg:hidden" />

          <div className="space-y-8">
            <div className="space-y-2">
              <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
                Мультиспектральная <br />
                поворотно-наклонная камера
              </h3>
              <p className="px-3 py-2 text-justify">
                Данная система обеспечивает точное наведение на цель, полученную от РЛС, и ее окончательную
                идентификацию перед применением средств нейтрализации.
              </p>
              <p className="space-y-3 px-3 py-2">
                <h4>Принцип действия:</h4>
                <ul className="list-disc space-y-3 pl-3.5">
                  <li>Первичное целеуказание и наведение</li>
                  <li>Мультиспектральное обнаружение и идентификация</li>
                  <li>Анализ и классификация угрозы</li>
                </ul>
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
                Ключевые преимущества
              </h3>
              <p className="flex flex-wrap gap-4">
                {AntiDronPlatformCameraKeyAdvantages.map((item) => (
                  <span key={item} className="border-surface rounded-lg border-2 px-3 py-2">
                    {item}
                  </span>
                ))}
              </p>
            </div>
          </div>

          <img src="/images/anti-dron-platform-camera.webp" alt="" className="w-full p-16 max-lg:hidden" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <img src="/images/anti-dron-platform-interceptor.webp" alt="" className="w-full lg:p-6" />

          <div className="space-y-8">
            <div className="space-y-2">
              <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
                Дрон-перехватчик
              </h3>
              <p className="px-3 py-2 text-justify">
                Система функционирует по отработанному алгоритму «выявил-навел-уничтожил», обеспечивая высокую
                скорость реакции и эффективность перехвата.
              </p>
              <p className="space-y-3 px-3 py-2">
                <h4>Принцип действия:</h4>
                <ul className="list-disc space-y-3 pl-3.5">
                  <li>Целеуказание и вылет</li>
                  <li>Автономное сближение и захват</li>
                  <li>Кинетическое поражение</li>
                </ul>
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="bg-primary-1 border-accent border-t-4 p-3 text-base font-bold text-white lg:text-xl/6">
                Ключевые преимущества
              </h3>
              <p className="flex flex-wrap gap-4">
                {AntiDronPlatformInterceptorKeyAdvantages.map((item) => (
                  <span key={item} className="border-surface rounded-lg border-2 px-3 py-2">
                    {item}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="py-4 lg:hidden">
        <img src="/icons/divider-left.svg" alt="" className="mr-auto w-60 lg:w-88.5" />
      </div>

      <div className="flex items-start justify-between pb-10 max-lg:hidden">
        <img src="/icons/divider-left.svg" alt="" className="w-88.5" />
        <img src="/icons/radop-logo.svg" alt="" className="h-40" />
        <img src="/icons/divider-right.svg" alt="" className="w-88.5 opacity-0" />
      </div>

      <div className="flex gap-4 max-lg:flex-col max-lg:px-4 max-lg:py-10 lg:justify-center lg:gap-8">
        <a
          href="https://радоп.рф"
          target="radop-catalog"
          rel="noopener noreferrer"
          className="bg-primary-1 hover:bg-primary-1/90 rounded-lg p-2 text-center text-white transition-opacity max-lg:text-sm/6 lg:w-79 lg:p-3"
        >
          Онлайн каталог
        </a>
        <a
          href="/pdfs/radop-catalog.pdf"
          download
          className="bg-primary-1 hover:bg-primary-1/90 flex-center flex gap-x-2 rounded-lg p-2 text-center text-white transition-opacity max-lg:text-sm/6 lg:w-79 lg:p-3"
        >
          <img src="/icons/download.svg" alt="" className="size-6" />
          Скачать каталог
        </a>
      </div>

      <div className="max-lg:py-4">
        <img src="/icons/divider-right.svg" alt="" className="ml-auto w-60 lg:w-88.5" />
      </div>
    </Layout>
  )
}

const RadopKeySecurityObjects = [
  'АЭС',
  'ГЭС',
  'Стадионы',
  'Аэропорты',
  'Морские порты',
  'Нефте- и газопроводы',
  'Химические производства',
  'Социальная инфраструктура',
  'Нефтегазовая инфраструктура',
  'Исправительно-трудовые колонии',
]

const AntiDronPlatformCapabilities = [
  'Сквозное сопровождение целей от обнаружения до нейтрализации',
  'Автоматическая классификация объектов (БПЛА, самолеты, птицы)',
  'Интеграция гетерогенного оборудования (РЛС, камеры, тепловизоры)',
  'Управление дронами-перехватчиками в режиме реального времени',
]

const AntiDronPlatformRadarComplexKeyAdvantages = [
  'Высокая чувствительность',
  'Энергоэффективность',
  'Скорость реакции',
  'полная автоматизация',
  'Беспрепятственная интеграция',
]

const AntiDronPlatformCameraKeyAdvantages = [
  'Высокая достоверность',
  'Всесуточность и всепогодность',
  'Интеграция',
  'селективность',
  'Полная автоматизация',
]

const AntiDronPlatformInterceptorKeyAdvantages = [
  'Высокая точность',
  'Всесуточность применения',
  'автономность',
  'Быстрое развертывание',
  'Селективность',
  'Надежность',
]
