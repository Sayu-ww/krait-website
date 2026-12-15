export const LayoutFooter = () => (
  <footer id="contacts" className="bg-surface text-primary-2 text-base">
    <div className="max-w-8xl mx-auto flex px-4 py-8 max-lg:flex-col max-lg:gap-y-6 lg:justify-between lg:px-30 lg:pt-4">
      <div className="space-y-3 lg:space-y-8">
        <img src="/logo.svg" alt="Крайт" className="h-14" />

        <div className="flex flex-col gap-y-2">
          <span>
            Общество с ограниченной <br />
            ответственностью «Крайт»
          </span>
          <span className="opacity-75 max-lg:hidden">Все права защищены, 2025</span>
        </div>
      </div>

      <div className="lg:flex-w-184 flex flex-col-reverse gap-y-4 lg:flex-row lg:gap-16">
        <div className="lg:flex-w-90 flex flex-col gap-y-3">
          <span className="opacity-75">Документы:</span>
          <a href="/pdfs/declaration.pdf" target="_blank" rel="noopener noreferrer" className="underline">
            Декларация о соответствии требованиям <br /> ТР / ТС 004/2011 и ТР / ТС 020/2011
          </a>
        </div>
        <div className="lg:flex-w-90 flex flex-col gap-y-3">
          <span className="opacity-75">Контакты:</span>
          <span>197198, г. Санкт-Петербург, ул. Съезжинская, д.16, Литер Б, Помещ. 1-Н, Офис 6-2</span>
          <a href="mailto:info@krait.spb.ru" target="Mail">
            info@krait.spb.ru
          </a>
          <a href="tel:+79313427700" target="Phone">
            +7(931)-342-77-00
          </a>
        </div>
      </div>

      <span className="opacity-75 lg:hidden">Все права защищены, 2025</span>
    </div>
  </footer>
)
