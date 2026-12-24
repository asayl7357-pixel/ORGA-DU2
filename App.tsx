import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const asset = (id: string) => `/assets/${id.includes('.') ? id : `${id}.png`}`
const logo = '8df2dac21e001a29'
const navy = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-ink px-4 text-white hover:bg-[#203778]'
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-edge px-4 hover:bg-ice'
const bright = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-[#107ca5] px-4 font-bold text-white hover:bg-ink'
const field = 'min-h-11 w-full rounded-xl border border-[#b9c9da] bg-white px-3 py-2 text-ink placeholder:text-slate-500'

function Pic({ id, alt = '', className = '' }: { id: string; alt?: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return alt ? <span className={`${className} grid place-items-center bg-ice text-ink`}>{alt}</span> : null
  return <img alt={alt} src={asset(id)} className={className} onError={() => setFailed(true)} />
}

const nav = [
  ['home', 'الرئيسية'], ['about', 'عنorga'], ['services', 'خدماتنا'],
  ['pricing', 'الأسعار'], ['blog', 'المدونه'], ['contact', 'تواصل معنا'],
]

function Header({ current, reset }: { current: string; reset: () => void }) {
  const [expanded, setExpanded] = useState(false)
  return <header className="mx-[1.45%] mt-[clamp(12px,2.35vw,41px)] flex min-h-[62px] flex-wrap items-center justify-between rounded-[clamp(10px,1.1vw,19px)] border border-edge bg-inherit px-[.55%] md:h-[clamp(65px,7.32vw,125px)] md:flex-nowrap">
    <a href="#home" onClick={reset} className="flex min-h-11 w-40 shrink-0 items-center md:w-[18.6%]"><Pic id={logo} alt="Orga DU" className="w-full object-contain" /></a>
    <button type="button" className="min-h-11 px-4 md:hidden" aria-controls="main-nav" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'إغلاق القائمة' : 'القائمة ☰'}</button>
    <nav id="main-nav" aria-label="التنقل الرئيسي" className={`${expanded ? 'flex' : 'hidden'} w-full flex-wrap items-center justify-evenly gap-x-4 md:flex md:w-auto md:flex-1 md:flex-nowrap md:gap-x-1`}>
      {nav.map(([key, label]) => <a key={key} href={`#${key}`} onClick={() => { setExpanded(false); if (key === 'home') reset() }} aria-current={current === key ? 'page' : undefined} className="relative flex min-h-11 items-center whitespace-nowrap px-1 text-[clamp(14px,1.87vw,32px)] leading-tight text-black hover:text-orca aria-[current=page]:font-medium-face aria-[current=page]:text-orca aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-1.5 aria-[current=page]:after:-bottom-1 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-ink">{label}</a>)}
    </nav>
    <a href="#login" onClick={() => setExpanded(false)} className={`${expanded ? 'inline-flex' : 'hidden'} mb-2 min-h-11 items-center md:mb-0 md:inline-flex`}><span className="inline-flex items-center gap-[.7vw] rounded-full bg-ink px-[clamp(12px,1vw,20px)] py-[.65vw] text-[clamp(14px,1.85vw,32px)] leading-tight whitespace-nowrap text-white"><Pic id="6afb44e9f6ec3240" className="w-[clamp(17px,2vw,35px)]" />تسجيل الدخول</span></a>
  </header>
}

const homeSlides = [
  { title: 'ORGA لحلول الأعمال', image: 'c070e46f1d74ce2a' },
  { title: 'أتمتة الحوالات بنظام سحابي متكامل', image: 'f9b1e2ce47c1b52d', eyebrow: 'متوافق مع FATF و معايير مكافحة غسل الأموال AML', copy: 'منصتك السحابية الشاملة لإدارة العمليات النقدية، تتبّع الخزائن الحية، وضمان الامتثال التام. حلول ذكية مرنة تربط فروعك وتمنح عملاءك تجربة مالية موثوقة وسريعة.', features: ['+100 عملة', 'شبكة فروع مركزية', 'KYC مدمج'], icons: ['4142988b0fd2214e','4142988b0fd2214e','4142988b0fd2214e'], color: '#bde6af', scrub: true },
  { title: 'نظام orga للعيادات والمستشفيات والمراكز الطبية', image: 'd9442d5b24fb66e3', copy: 'من العيادة التخصصية إلى المستشفى الكامل: المرضى والمواعيد والملف، المختبر والصيدلية، التنويم والطوارئ والعمليات- في منظومة واحدة.', features: ['إدارة المواعيد','دعم التأمين الطبي','تقارير تفصيلية'], icons: ['91f41a4376bc6f57','3239466534ba4de0','1b51532dacc7d821'], color: '#00674f' },
  { title: 'نظام متكامل لشركات المقاولات', image: '9d67accf107be8cf', eyebrow: 'منصة متخصصة لإدارة المشاريع والمقاولات', eyebrowIcon: '1da3d1ffa317907f', copy: 'من العقد إلى التسليم: مشاريع، عقود، مناقصات، مستخلصات، تكاليف، جودة، سلامة، ومشتريات - مع لوحة تنفيذية، تقارير PDF، وصلاحيات متدرجة.', features: ['خبرة هندسية متقدمة','جودة في التنفيذ','شراكة طويلة الأمد'], icons: ['ea358d9e5f166b60','a883f838a46dba03','9937f4c99b150bbd'], color: '#885638' },
  { title: 'منظومة متكاملة من تأجير، تتبع،متابعة السيارات', image: '7a662468a2e1229b', eyebrow: 'منصة رائدة لتأجير السيارات في المنطقة', eyebrowIcon: 'd44f738ca7e9efba', copy: 'أدر أسطولك بذكاء... من لوحة واحدة\nكل ما يحتاجه مكتب التأجير في نظام واحد\nتأجير أذكى، أسطول أكثر ربحا\nحجوزات، عقود إلكترونية.\nفواتير ZATCA و تتبع GPS كلها في مكان واحد', features: ['متوافق مع ZATCA', '14 يوم تجربة مجانية', 'بدون بطاقة ائتمان'], icons: ['4142988b0fd2214e','4142988b0fd2214e','4142988b0fd2214e'], color: '#126b95', scrub: true },
  { title: 'المنصة الذكية المتكاملة لإدارة وتنمية تجارة الذهب والمجوهرات', image: '1427e42cfde68e72', eyebrow: 'معتمد من هيئة الزكاة والدخل والضريبة', eyebrowIcon: '6ac55ba6ca8daab5', copy: 'أدر مخزونك بدقة الميزان، وأصدر فواتيرك المتوافقة مع (ZATCA)، وتابع أسعار الذهب لحظة بلحظة من شاشة واحدة.', features: ['ZATCA المرحلة الثانية','يعمل بدون إنترنت','أسعار الذهب لحظياً'], icons: ['4142988b0fd2214e','4142988b0fd2214e','4142988b0fd2214e'], color: '#e1c8d1', scrub: true },
  { title: 'نظام لإدارة الحجوازات والاشتراكات', image: '88f247073926a92b', eyebrow: 'منصة متكاملة للحجوزات والاشتراكات - يستخدمها +5,000 نشاط', eyebrowIcon: 'ccd05f49aa6d258b', copy: 'صفحة حجز خاصة بنشاطك، مدفوعات أونلاين، تذكيرات واتساب تلقائية، اشتراكات متجددة، تقارير لحظية، من لوحة واحدة.', features: ['تقارير دقيقة','إدارة مالية ذكية','أمان عالي'], icons: ['88dc14b1df7eb726','af20fdb19de93b0a','cd9cbd129df04119'], color: '#386751' },
]

function Modal({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])
  return <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={close} onClick={(event) => { if (event.target === event.currentTarget) close() }} className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-2xl border border-edge bg-paper p-5 text-ink backdrop:bg-ink/60">
    <div className="mb-4 flex items-center justify-between gap-4"><h2 id="dialog-title" className="text-xl">{title}</h2><button autoFocus onClick={close} aria-label="إغلاق" className="size-11 shrink-0 rounded-full border border-edge text-2xl">×</button></div>
    {children}
  </dialog>
}

function Home({ index, choose }: { index: number; choose: (index: number) => void }) {
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [interacting, setInteracting] = useState(false)
  const [demo, setDemo] = useState(false)
  const slide = homeSlides[index]
  useEffect(() => {
    if (!playing || interacting || demo) return
    const timer = window.setTimeout(() => choose((index + 1) % homeSlides.length), index === 0 ? 3000 : 5500)
    return () => window.clearTimeout(timer)
  }, [index, playing, interacting, demo, choose])
  const dots = <div className="relative mx-auto flex w-fit min-w-[132px] items-center justify-center md:translate-x-[2.7vw]">
    <div className="relative flex items-center rounded-full px-2 before:pointer-events-none before:absolute before:inset-x-0 before:inset-y-[11px] before:rounded-full before:border-2 before:border-[#9bd0f8]" aria-label="شرائح الحلول">
      {homeSlides.map(({ title }, n) => <button key={title} title={title} aria-label={title} aria-pressed={index === n} onClick={() => { setPlaying(false); choose(n) }} className="group relative flex h-11 min-w-5 items-center justify-center md:min-w-[clamp(14px,1.45vw,25px)]">
        {index === n ? <span className="h-[5px] w-[14px] rounded-full bg-[#9bd0f8]" /> : <Pic id="2a41af1e8843fc37" className="w-[11px] group-hover:brightness-75 md:w-[clamp(10px,1.4vw,25px)]" />}
      </button>)}
    </div>
    <button type="button" title={playing ? 'إيقاف العرض التلقائي' : 'تشغيل العرض التلقائي'} aria-label={playing ? 'إيقاف العرض التلقائي' : 'تشغيل العرض التلقائي'} onClick={() => setPlaying(!playing)} className="absolute start-full grid size-11 place-items-center rounded-full text-xs opacity-0 hover:opacity-100 focus-visible:opacity-100">{playing ? 'Ⅱ' : '▶'}</button>
  </div>
  return <>
    <section aria-roledescription="عرض شرائح" aria-label="حلول أورقا" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false) }}>
      {index === 0 ? <>
        <div className="mx-[.75%] grid items-start gap-4 md:grid-cols-[1fr_38.9%] md:gap-2">
          <div className="px-4 pt-5 md:pe-1 md:ps-[4.45vw] md:pt-[3vw]">
            <p className="w-fit rounded-full bg-ice px-[clamp(12px,1.8vw,31px)] py-[.65vw] text-[clamp(16px,2.2vw,38px)] leading-[1.42] text-black">مرحبًا بكم في عالم الأعمال الذكية</p>
            <h1 dir="rtl" className="mt-[clamp(14px,2.3vw,40px)] text-[clamp(30px,3.75vw,64px)] leading-tight">ORGA لحلول الأعمال</h1>
            <p className="mt-[clamp(10px,1.95vw,35px)] text-[clamp(15px,1.99vw,34px)] leading-tight">نطلق لنظام المحاسبة والمستودعات أون لاين رسميًا في <bdi className="font-medium-face font-medium text-orca">2026</bdi></p>
            <p className="mt-[.45vw] text-[clamp(15px,1.85vw,32px)] leading-[1.27] text-[#9095a8]">نركز على ابتكار برامج مميزة ومتكاملة تناسب أنشطتكم التجارية الفريدة. نؤمن بتطوير برامج سهلة الاستخدام وعملية، تضمن انتقالًا سلسًا وتجربة استخدام مميزة لفريقكم.</p>
            <div className="mt-[clamp(15px,2.4vw,43px)] flex flex-wrap gap-3 md:gap-[4.15vw]">
              <a href="#login" className={`${navy} px-2 text-[clamp(14px,1.85vw,32px)] md:h-[clamp(45px,4.46vw,76px)] md:w-[21.5vw] md:max-w-[370px]`}>أبدا تجربتك المجانية <Pic id="37e91390fa33ee62.svg" className="w-[clamp(15px,1.45vw,24px)]" /></a>
              <button onClick={() => setDemo(true)} className={`${outline} px-2 text-[clamp(14px,1.85vw,32px)] text-[#132469] md:h-[clamp(45px,4.46vw,76px)] md:w-[21.5vw] md:max-w-[370px]`}><span className="grid aspect-square w-[clamp(23px,2.35vw,40px)] place-items-center rounded-full bg-ice"><Pic id="808db648dd934052" className="w-3/4" /></span>شاهد العرض التوضيحي</button>
            </div>
          </div>
          <Pic id={slide.image} alt="لوحة تحكم أورقا للمحاسبة والأعمال" className="aspect-[662/631] w-full rounded-[clamp(10px,1.15vw,20px)] object-cover" />
        </div>
        <div className="mt-[clamp(10px,2.05vw,36px)]">{dots}</div>
        <div className="mx-auto mt-[clamp(10px,1.2vw,20px)] mb-6 grid w-[94%] grid-cols-3 rounded-[clamp(10px,1.1vw,19px)] border border-edge py-[clamp(6px,.8vw,14px)] md:ms-[8.5%] md:me-auto md:w-[78.7%] md:grid-cols-[1.12fr_.8fr_1.29fr_1.12fr_.8fr_.78fr]">
          {([['18.0+', 'عميل سعيد'], ['99.9%', 'معدل التشغيل'], ['24/7', 'دعم فني'], ['b705fe8b1595bfd8', 'على السحابة'], ['9d62b7dd17e30dde', 'دعم فني متواصل'], ['3e2978fed7a113e9', 'آمن وموثوق']] as const).map(([value, label], n) => <div key={label} className="flex min-h-[clamp(48px,5.15vw,90px)] flex-col items-center justify-center text-center not-last:border-e not-last:border-[#9095a8]">
            {n < 3 ? <b dir="ltr" className="text-[clamp(20px,2.12vw,36px)] leading-tight text-orca">{value}</b> : <Pic id={value} className="h-[clamp(25px,2.9vw,50px)] w-[clamp(25px,3.25vw,59px)] object-contain" />}
            <span className="text-[clamp(12px,1.4vw,24px)] leading-[1.55] text-[#9095a8]">{label}</span>
          </div>)}
        </div>
      </> : <div key={index} className={`relative isolate overflow-hidden rounded-t-lg motion-safe:animate-[slide-in_.8s_ease-out] md:min-h-[55vw] ${index === 1 ? 'bg-white text-black' : index === 4 ? 'bg-[#091e31] text-[#ffe0ae]' : index === 5 ? 'bg-[#c3a46e] text-[#251812]' : 'bg-ink text-white'}`}>
        <Pic id={slide.image} alt={slide.title} className={index === 1 ? 'w-full object-contain md:absolute md:inset-y-0 md:left-0 md:h-full md:w-[50%]' : 'w-full object-cover md:absolute md:inset-0 md:-z-10 md:h-full'} />
        <div className={`flex flex-col gap-4 p-5 md:min-h-[48vw] md:w-[59%] md:gap-[2vw] md:px-[2.2vw] md:pt-[5.4vw] ${index === 1 ? 'md:w-[50%] md:pt-[12vw]' : ''} ${index === 5 ? 'md:w-[34%] md:bg-[#f7dfab]/65' : ''}`}>
          {slide.eyebrow && <p className="flex items-center gap-2 text-[clamp(14px,1.7vw,29px)]">{slide.eyebrowIcon && <Pic id={slide.eyebrowIcon} className="w-7" />}{slide.eyebrow}</p>}
          <h1 className="text-[clamp(27px,3.55vw,62px)] leading-tight">{slide.title}</h1>
          <p className="text-[clamp(15px,1.6vw,28px)] leading-snug whitespace-pre-line">{slide.copy}</p>
          <ul className="mt-3 flex flex-wrap gap-3 md:mt-auto">{slide.features?.map((feature, n) => <li key={feature} className="flex flex-col items-center gap-2 border-current/40 px-2 text-center text-[clamp(14px,1.3vw,23px)] not-last:border-e"><Pic id={slide.icons[n]} className="h-7 w-8 object-contain" />{feature}</li>)}</ul>
          <div className="mt-2 flex flex-wrap gap-3 md:mt-auto">
            <a href="#login" style={{ backgroundColor: slide.color }} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 ${index === 1 || index === 5 ? 'text-black' : 'text-white'}`}>{slide.scrub ? 'اكتشف المنظومة مجانا' : 'ابدأ الأن'}{!slide.scrub && <Pic id="9af91f70df381668" className="w-6" />}</a>
            <button onClick={() => setDemo(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-current px-5">{!slide.scrub && <Pic id="54ac5560fe937e78" className="w-5" />}{slide.scrub ? 'استعرض النظام الحي' : 'معرفة المزيد'}</button>
            {slide.scrub && <a href="#services" className="inline-flex min-h-11 items-center rounded-full border border-current px-4">اكتشف المميزات</a>}
          </div>
        </div>
        {index === 5 && <ul className="space-y-3 px-5 py-4 text-base md:absolute md:top-[22%] md:left-0 md:w-[34%] md:bg-[#f7dfab]/65 md:text-[1.55vw]"><li>• توافق تام مع هيئة الزكاة: فواتير إلكترونية معتمدة للمرحلتين الأولى والثانية (الربط والتكامل).</li><li>• إدارة دقيقة للأوزان والأعيرة وتكلفة المصنعية لكل قطعة.</li><li>• تحديث فوري للأسعار وربط مباشر مع البورصة العالمية.</li><li>• العمل دون اتصال مع مزامنة تلقائية لاحقاً.</li></ul>}
        <div className="pb-3 md:pb-[2.6vw]">{dots}</div>
      </div>}
    </section>
    {demo && <Modal title={index === 0 ? 'العرض التوضيحي' : slide.title} close={() => setDemo(false)}><Pic key={slide.image} id={slide.image} alt={slide.title} className="max-h-[45dvh] w-full rounded-xl object-contain" /><p className="my-4">{slide.copy ?? 'استعرض لوحة المحاسبة والمستودعات ومؤشرات المبيعات في مكان واحد.'}</p><a href="#login" className={navy} onClick={() => setDemo(false)}>ابدأ تجربتك المجانية ←</a></Modal>}
  </>
}

const plans = [
  { name: 'الباقة الأساسية', price: '950', icon: '7d6f09e8640dd941', desc: 'مثالية للمتاجر، نقاط البيع، والمشاريع الناشئة.', note: 'شامل التحديثات والنسخ الاحتياطي السحابي', cta: 'اشترك الآن', items: ['نظام نقاط البيع السريع (POS)', 'الفوترة الإلكترونية (المرحلة الأولى والثانية)', 'إدارة المخزون والأصناف الأساسية', 'رخصة لـ مستخدم واحد (جهاز واحد)'] },
  { name: 'باقة الأعمال', price: '1,890', icon: 'd0ec1bfadf927801', desc: 'الحل المتكامل للشركات التجارية والمؤسسات المتوسطة.', note: 'توفير 470 ر.س مقارنة بالدفع الشهري', cta: 'اطلب النسخة التجريبية', items: ['محاسبة عامة متكاملة (قيود، مراكز تكلفة، ميزانية)', 'إدارة مستودعات وفروع متعددة', 'إدارة العملاء والموردين والذمم', 'تقارير مالية وضريبية متقدمة (VAT)', 'رخصة لـ 3 مستخدمين متزامنين'] },
  { name: 'باقة المؤسسات', price: '3,450', icon: 'a1751c9483d86cf3', desc: 'للشركات الكبرى والمصانع ذات العمليات المتشعبة.', note: 'إمكانية التخصيص والربط البرمجي API', cta: 'تواصل لطلب عرض سعر', items: ['جميع مميزات باقة الأعمال بالكامل', 'ربط الفروع السحابي الفوري', 'نظام التصنيع وخطوط الإنتاج والتكاليف', 'صلاحيات مستخدمين مخصصة ودقيقة', 'مستخدمون غير محدودين + مدير حساب مخصص'] },
]
const faqs = [
  ['هل النظام متوافق مع الفوترة الإلكترونية (المرحلة الثانية)؟', 'نعم، جميع باقات أورقا معتمدة ومتوافقة كلياً مع متطلبات هيئة الزكاة والضريبة والجمارك (ZATCA) للمرحلتين الأولى والثانية (الربط والتكامل).'],
  ['هل يشمل الاشتراك التدريب ونقل البيانات؟', 'بكل تأكيد، نوفر جلسات تدريبية لفريق العمل وأدوات استيراد سريعة لقوائم الأصناف والعملاء والأرصدة الافتتاحية من ملفات Excel بسهولة تامة.'],
  ['ما الفرق بين الاشتراك السنوي والترخيص الدائم؟', 'الاشتراك السنوي يمنحك مرونة بتكلفة أقل شاملة الاستضافة السحابية والتحديثات المستمرة. أما الترخيص الدائم فيدفع لمرة واحدة وتتملك فيه الرخصة على خوادمك الخاصة مدى الحياة.'],
]
const stages = ['تجارة وتجزئة / نقاط بيع', 'مقاولات وخدمات', 'مطاعم وكافيهات', 'مصانع وإنتاج', 'نشاط آخر']
const glossy = 'bg-linear-to-b from-white via-[#c1deee] to-[#e3f6fb] shadow-[inset_0_2px_4px_#0003]'

function PageSwitcher({ compare }: { compare: boolean }) {
  return <nav aria-label="خيارات الأسعار" className="flex w-fit max-w-full flex-wrap gap-1 rounded-[32px] bg-[#5ca4b4] p-2 text-sm font-bold text-[#061c24]">
    {[['pricing','الباقات والاسعار','e0f505a7a41db1ee'],['quote','المقارنة وطلب العرض','db50e2010d8172f2']].map(([key, label, icon]) => <a href={`#${key}`} key={key} aria-current={(key === 'quote') === compare ? 'page' : undefined} className={`flex min-h-11 items-center gap-2 rounded-full px-3 hover:bg-ice ${((key === 'quote') === compare) ? glossy : ''}`}><Pic id={icon} className="w-7" />{label}</a>)}
  </nav>
}

function Pricing() {
  const [annual, setAnnual] = useState(true)
  return <div className="px-[1.5%]">
    <div className="mt-2 flex flex-wrap items-center justify-between gap-2"><div className="flex min-h-12 items-center gap-2 rounded-full bg-[#5ca4b4] px-5 py-2 font-bold"><Pic id="c53632195b5ed4b0" className="w-8" />معتمد من هيئة الزكاة والضريبة والجمارك (ZATCA)</div><PageSwitcher compare={false} /></div>
    <section className="mx-auto max-w-[1370px] py-[2vw] text-center">
      <h1 className="text-[clamp(22px,2.1vw,38px)] text-[#367d90]">خطط أسعار مرنة تناسب حجم أعمالك</h1>
      <p className="mx-auto mt-2 max-w-[49ch] text-sm leading-snug text-[#36778a]">اختر الترخيص المناسب لمنشأتك، سواء عبر الاشتراك السنوي المرن أو امتلاك الرخصة مدى الحياة بدون رسوم متكررة.</p>
      <div className="mx-auto mt-4 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-[32px] bg-[#5ca4b4] p-2" aria-label="نوع الترخيص">
        <button aria-pressed={annual} onClick={() => setAnnual(true)} className={`min-h-11 rounded-full px-4 ${annual ? glossy : ''}`}>الاشتراك السنوي <span className="rounded-full bg-[#b6db92] px-2 text-xs text-black">وفر 20%</span></button>
        <button aria-pressed={!annual} onClick={() => setAnnual(false)} className={`min-h-11 rounded-full px-4 ${!annual ? glossy : ''}`}>الترخيص الدائم <small className="text-sm">(شراء لمرة واحدة)</small></button>
      </div>
      <div className="mx-auto mt-6 grid max-w-[84%] gap-5 text-start md:grid-cols-3 md:gap-[3.6vw]">
        {plans.map((p, n) => <article key={p.name} className={`relative flex flex-col rounded-[11px] bg-[#f2f2f2] px-4 pt-4 pb-2 shadow-[0_2px_3px_#0004] ${n === 1 ? 'border border-ink' : 'border border-transparent'}`}>
          {n === 1 && <span className="absolute -top-2.5 start-1/3 rounded-full bg-[#9cd9ed] px-2 text-xs">الأكثر طلبا</span>}
          <div className="flex items-center justify-between gap-2"><h2 className="text-[clamp(16px,1.5vw,26px)]">{p.name}</h2><Pic id={p.icon} className="w-6 drop-shadow-[0_1px_7px_#10215780]" /></div>
          <p className="mt-1 text-sm text-[#56545c]">{p.desc}</p>
          <p className="mt-3 text-sm text-black">{annual ? <><b dir="ltr" className={`text-2xl ${n === 1 ? 'text-[#22702b]' : ''}`}>{p.price}</b> ر.س / سنوياً</> : <b className="text-lg">حسب عرض السعر</b>}</p>
          <p className="text-sm text-[#006693]">{annual ? p.note : 'شراء لمرة واحدة'}</p>
          <ul className="my-3 flex-1 space-y-2 text-sm leading-snug text-black">{p.items.map((item) => <li key={item} className="flex items-start gap-1.5"><Pic id="83212029951ddf69" className="mt-0.5 w-3 shrink-0" />{item}</li>)}</ul>
          <a href={`#quote/${n}/${annual ? 'annual' : 'permanent'}`} className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#9e9e9e] bg-linear-to-b from-white via-[#ddd] to-[#efefef] px-2 text-center text-sm font-bold hover:border-edge hover:from-[#d9f3ff] hover:via-[#a9daed] hover:to-[#d9f3ff]">{annual ? p.cta : 'تواصل لطلب عرض سعر'} <span aria-hidden="true">‹</span></a>
        </article>)}
      </div>
    </section>
    <footer className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 bg-white py-2 text-sm text-[#56545c]"><span>جميع الحقوق محفوظة © {new Date().getFullYear()}</span><a href="#contact" className="text-[#22702b]">الدعم الفني</a><span>الأسعار لا تشمل ضريبة القيمة المضافة</span></footer>
  </div>
}

function Faq() {
  return <section className="self-center"><h2 className="text-2xl text-black">أسئلة شائعة</h2><p className="my-3 text-black">إجابات سريعة حول التراخيص والفوترة والدعم الفني.</p>
    <div className="space-y-2">{faqs.map(([question, answer]) => <details key={question} className="group overflow-hidden rounded-md border border-[#c6c6c6] bg-white shadow-[inset_0_2px_4px_#0003]"><summary className="flex min-h-11 list-none items-center justify-between gap-3 px-3 py-2 font-bold">{question}<span aria-hidden="true" className="text-orca group-open:rotate-180">⌄</span></summary><p className="border-t border-[#ddd] px-3 py-3 text-black">{answer}</p></details>)}</div>
  </section>
}

const comparison = [
  ['المحاسبة العامة وشجرة الحسابات','مبسطة','✓','✓'],
  ['الفوترة الإلكترونية (ZATCA Phase 2)','مستودع واحد','مستودعات متعددة','غير محدود + تصنيع'],
  ['إدارة المستودعات والجرد','✓','✓','✓'],
  ['نقاط البيع (POS) والباركود','دعم إلكتروني وهاتفي','متاح (إضافي)','مدير حساب مخصص 24/7'],
  ['الربط السحابي ومتابعة الفروع عن بُعد','✓','أولوية + تدريب أونلاين','✓'],
  ['الدعم الفني والتدريب','✓','✓','✓'],
]

function Quote({ initial, billing }: { initial: string; billing: string }) {
  const [selected, setSelected] = useState(initial)
  const [sent, setSent] = useState(false)
  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); setSent(true) }
  return <div className="mx-auto px-[1.5%] pb-12">
    <div className="mt-2 flex justify-end"><PageSwitcher compare /></div>
    <div className="mx-auto grid max-w-[1450px] gap-8 py-7 md:grid-cols-[1.45fr_1fr] md:gap-[6vw] md:px-[3vw]">
      <section>
        <div className="inline-flex rounded-full bg-[#c9e2cc] px-4 py-2 text-sm font-bold text-[#225f2c]">تجربة مجانية لمدة 14 يوماً</div>
        <h1 className="my-3 text-2xl">اطلب عرض سعر أو نسخة تجريبية</h1><p className="mb-5 text-sm text-slate-600">املأ البيانات التالية وسيساعدك فريقنا على اختيار النظام الأنسب لطبيعة عملك.</p>
        {billing === 'permanent' && <p className="mb-3 text-sm font-bold">نوع الترخيص: الترخيص الدائم</p>}
        <form onSubmit={submit} onChange={() => setSent(false)} className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold">اسم الشركة أو المؤسسة *<input name="company" className={field} placeholder="مثال: شركة أورقا" autoComplete="organization" required /></label>
          <label className="grid gap-2 text-sm font-bold">رقم الجوال *<input name="phone" className={field} placeholder="05XXXXXXXX" dir="ltr" type="tel" autoComplete="tel" required /></label>
          <label className="grid gap-2 text-sm font-bold">الباقة المختارة<select name="plan" className={field} value={selected} onChange={(e) => setSelected(e.target.value)} required><option value="">اختر الباقة</option>{plans.map((p, n) => <option key={p.name} value={n}>{p.name}{n === 1 ? ' (الأكثر طلبا)' : ''}</option>)}</select></label>
          <label className="grid gap-2 text-sm font-bold">نوع النشاط التجاري<select name="activity" className={field} defaultValue="" required><option value="">اختر النشاط</option>{stages.map((stage) => <option key={stage}>{stage}</option>)}</select></label>
          <button className={`${bright} mt-3 sm:col-span-2`}>إرسال الطلب والحصول على التجربة</button>
          {sent && <p role="status" className="rounded-lg bg-ice p-3 text-sm sm:col-span-2">تم التحقق من بيانات الطلب في هذه المعاينة. لم يتم إرسال البيانات.</p>}
        </form>
      </section>
      <Faq />
    </div>
    <section className="mx-auto max-w-[1550px] text-center"><h2 className="text-2xl">مقارنة المميزات الفنية</h2><p className="mb-4">نظرة شاملة ومختصرة تساعدك على اختيار النظام الأنسب لطبيعة عملك.</p>
      <table className="w-full table-fixed border-separate border-spacing-y-1 text-sm wrap-anywhere"><thead><tr className="bg-ink text-white">{['الميزة / الوحدة البرمجية','الأساسية','الأعمال (موصى بها)','المؤسسات'].map((title,n) => <th key={title} scope="col" className={`px-1 py-3 ${n === 2 ? 'bg-[#12789f]' : ''}`}>{title}</th>)}</tr></thead><tbody>
        {comparison.map(([name, ...row]) => <tr key={name} className="bg-white"><th scope="row" className="px-2 py-3 text-start">{name}</th>{row.map((cell, n) => <td className="px-1 py-3" key={n}>{cell === '✓' ? <span className="inline-flex justify-center"><Pic id="14e9c91184392ba0" alt="متاح" className="w-5" /></span> : cell}</td>)}</tr>)}
      </tbody></table>
    </section>
  </div>
}

function Banner({ image, children, side = 'right', className = '' }: { image: string; children: ReactNode; side?: 'right' | 'left'; className?: string }) {
  return <section className={`relative isolate flex min-h-[245px] items-center overflow-hidden bg-ice md:min-h-[29vw] ${side === 'left' ? 'justify-end' : ''} ${className}`}>
    <Pic id={image} className="absolute inset-0 -z-10 h-full w-full object-cover" />
    <div className={`mx-4 my-5 w-full rounded-xl bg-paper/90 p-4 sm:w-[53%] md:mx-[2.5%] md:bg-transparent md:p-0 ${side === 'left' ? 'text-center md:me-[4%]' : ''}`}>{children}</div>
  </section>
}

const services = [
  ['تهئية الأنظمة', 'اعداد الأنظمة بما يتناسب مع طبيعة عملك واحتياجاتك.', '95eef44433eb918b'],
  ['الدعم الفني', 'مساندة سريعة وحلول فعالة لكل استفساراتك التقنية.', '2e081433e090d550'],
  ['التدريب', 'برامج تدريبية متخصصة لتمكين فريق عملك من استخدام الأنظمة.', '3ff9adaf88100cec'],
  ['الاستشارات التقنية', 'استشارات متخصصة لمساعدتك في اتخاذ القرار التقني الأمثل.', '54b8921399bd60eb'],
]

function Services() {
  const [detail, setDetail] = useState<string[]>([])
  return <>
    <Banner image="988d842d42d302fc">
      <p className="text-lg text-orca">خدماتنا ───</p><h1 className="text-[clamp(30px,4.5vw,78px)] leading-tight">حلول متكاملة<br />لدعم نمو <span className="text-orca">أعمالك</span></h1>
      <p className="mt-2 text-black">نقدم مجموعة من الخدمات التقنية المصممة خصيصاً لتلبية احتياجاتك وتعزيز كفاءة أعمالك وتحقيق أهدافك بكل سهولة.</p>
      <button className={`${navy} mt-4`} onClick={() => { document.getElementById('service-list')?.scrollIntoView(); document.getElementById('service-list')?.focus({ preventScroll: true }) }}>اكتشف خدماتنا</button>
    </Banner>
    <section id="service-list" tabIndex={-1} className="mx-auto my-5 w-[90%] max-w-[1400px] text-center">
      <p dir="ltr" className="tracking-widest text-orca">── OUR SERVICES ──</p><h2 className="text-xl">خدماتنا</h2><p className="mb-4 text-black">مجموعة من الخدمات الاحترافية التي تساعدك على إدارة أعمالك بكفاءة وفعالية.</p>
      <div className="mx-auto grid max-w-[80rem] gap-4 sm:grid-cols-2 md:gap-x-[13vw]">
        {services.map(([name, copy, icon]) => <article key={name} className="grid grid-cols-[3.5rem_1fr] items-center gap-4 rounded-xl bg-[#e2ebfc] px-4 py-3 text-center">
          <div className="grid aspect-square place-items-center rounded-lg bg-[#bdd7f3]"><Pic id={icon} className="w-8" /></div>
          <div><h3 className="text-lg">{name}</h3><p className="py-2 text-sm leading-snug text-black">{copy}</p><button className="min-h-11 text-sm text-[#006ba9] hover:underline" onClick={() => setDetail([name, copy, icon])}>معرفة المزيد ←</button></div>
        </article>)}
      </div>
    </section>
    <section className="relative isolate min-h-[200px] overflow-hidden bg-ink py-5 text-white md:min-h-[23.4vw]">
      <Pic id="dd6356c1be39b38f" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="ms-[4.5%] grid min-h-[165px] w-[88%] content-between rounded-xl bg-[#051e43]/85 p-3 md:w-[44%] md:bg-transparent md:p-0"><h2 className="text-xl">── لماذا ORGA DU؟</h2><ul className="grid grid-cols-2 gap-4 text-sm md:grid-cols-4 md:pt-[6.2vw]"><li>شريك تقني لنجاحك</li><li>خبرة وكفاءة في حلول الأعمال</li><li>دعم سريع ومستمر</li><li>أمان عالي وموثوقية تامة</li></ul></div>
    </section>
    <Banner image="1934f46a61a2f315" side="left" className="mt-6 md:min-h-[20vw]"><h2 className="text-[clamp(25px,3.5vw,55px)] text-black">حلول تقنية <span className="text-orca">تصنع</span> الفرق</h2><p className="mt-3 text-black">نبتكر حلولاً رقمية تساعد أعمالك على التطور والنمو.</p></Banner>
    {detail.length > 0 && <Modal title={detail[0]} close={() => setDetail([])}><Pic id={detail[2]} className="mb-3 w-10" /><p className="mb-4">{detail[1]}</p><a href="#contact" className={navy}>تواصل معنا ←</a></Modal>}
  </>
}

const aboutBlocks = [
  ['رحلتنا', 'نسعى باستمرار إلى تطوير خدماتنا وتوسيع خبراتنا ومواكبة أحدث التقنيات لتحقيق تطلعات عملائنا.', 'اكتشف المزيد', '911ae7784331f778'],
  ['إنجازاتنا', 'نفخر بما نقدمه من حلول تقنية تساهم في نجاح عملائنا وتعزز من مكانتنا في عالم التقنية.', 'شاهد إنجازاتنا', 'b362fb46b2cfe5f0'],
  ['فريقنا', 'يضم فريق ORGA مجموعة من الكفاءات والخبرات المتخصصة في مجال التقنية والبرمجيات. يعملون بروح الفريق لتقديم أفضل الحلول والخدمات.', 'تعرف على فريقنا', '3e2089e86c9205e9'],
]
function About() {
  const [detail, setDetail] = useState<string[]>([])
  return <>
    <section className="relative isolate grid items-center gap-4 overflow-hidden bg-ice px-[3%] py-5 md:min-h-[29vw] md:grid-cols-2">
      <Pic id="9b179688f1b63532" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div><h1 className="text-[clamp(31px,4.5vw,77px)] leading-[1.2] text-black">شريكك المثالي<br />في رحلة <span className="text-ink">النجاح الرقمي</span></h1><p className="mt-5 text-black">نقدم حلولاً برمجية وتقنية متكاملة تساعد الشركات والمؤسسات على تطوير أعمالها وتحقيق أهدافها.</p></div>
      <Pic id="e671d4b4b1fd7a5e" alt="حاسوب يعرض حلول أورقا التقنية" className="w-[85%] justify-self-center md:max-h-[25vw] md:object-contain" />
    </section>
    <section className="mx-auto max-w-[1600px] px-[2.5%] py-5">
      <h2 className="text-2xl">من نحن</h2><p className="my-2 max-w-[65ch] text-black">شركة ORGA شركة متخصصة في مجال تكنولوجيا المعلومات وتطوير الحلول البرمجية. نسعى إلى تقديم خدمات تقنية مبتكرة تساعد الشركات والمؤسسات على تحسين أدائها وتسهيل عملياتها.</p>
      <div className="grid gap-4 sm:grid-cols-2">{[['رؤيتنا','أن نكون من الشركات الرائدة في تقديم الحلول التقنية والبرمجية المبتكرة.','c7c3ac443ed1d606'],['رسالتنا','تمكين الشركات والمؤسسات من تحقيق اهداف من خلال حلول تقنية متكاملة وفعالة.','5f63e6fcf0a88ea8']].map(([title, copy, icon]) => <div key={title} className="flex items-center gap-4 rounded-lg bg-[#f0f4fb] p-4"><div className="grid size-14 shrink-0 place-items-center rounded-full bg-ice"><Pic id={icon} className="w-8" /></div><div><h3>{title}</h3><p className="text-black">{copy}</p></div></div>)}</div>
      <h2 className="mt-9 mb-5 text-center text-xl">── قيمنا و مبادئنا ──</h2>
      <ul className="grid grid-cols-2 gap-3 text-center sm:grid-cols-5 md:gap-[4vw]">{[['الأمان','41d26289e4ca8a34'],['الأبتكار','d56f1270cdbe2d54'],['النمو','be05a149acd39c02'],['الشراكة','1d2cec2599412bce'],['التميز','930ee8138c903307']].map(([label,icon]) => <li key={label} className="grid justify-items-center gap-1 rounded-xl bg-[#e2ebfc] p-3"><Pic id={icon} className="h-7 w-8 object-contain" />{label}</li>)}</ul>
      <div className="mt-9 grid gap-5 sm:grid-cols-2">{aboutBlocks.map(([title, copy, label, image], n) => <article key={title} className={`flex gap-4 ${n === 0 ? 'flex-col sm:col-span-2 sm:flex-row-reverse' : ''}`}><Pic id={image} className={n === 0 ? 'w-full rounded-lg object-cover sm:w-[55%]' : 'mt-7 size-16 shrink-0 rounded-full bg-ice object-contain p-3'} /><div className="flex-1"><h3 className="text-xl">{title} ─</h3><p className="my-3 text-black">{copy}</p><button className={navy} onClick={() => setDetail([title,copy,image])}>{label} ←</button></div></article>)}</div>
    </section>
    {detail.length > 0 && <Modal title={detail[0]} close={() => setDetail([])}><p>{detail[1]}</p><a href="#services" className={`${navy} mt-4`}>اكتشف خدماتنا ←</a></Modal>}
  </>
}

function Newsletter({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false)
  return <section className={`rounded-xl bg-[#e0eff6] p-3 ${compact ? '' : 'flex flex-wrap items-center justify-between gap-3 px-[2%] md:flex-nowrap'}`}>
    <div><h2 className="text-[clamp(14px,1.25vw,22px)]">اشترك في نشرتنا البريدية</h2><p className="text-sm">ليصلك كل جديد من مقالاتنا وأفكارنا الملهمة</p></div>
    <form className={`flex flex-wrap items-center gap-2 ${compact ? 'mt-2' : ''}`} onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} onChange={() => setSubmitted(false)}>
      <input type="email" dir="auto" required aria-label="البريد الإلكتروني للنشرة" placeholder="ادخل بريدك الإلكتروني" autoComplete="email" className={`${field} min-w-0 flex-1 rounded-full`} /><button className={`${navy} rounded-full text-sm`}>{compact ? 'اشترك الآن' : 'اشترك'}</button>
      {submitted && <p role="status" className="w-full text-sm">تم التحقق من البريد في المعاينة. لم يُسجَّل اشتراك.</p>}
    </form>
    <div aria-hidden="true" className={`relative ${compact ? 'hidden' : 'hidden h-16 w-32 md:block'}`}><Pic id="215b740d3d9467d2" className="absolute bottom-0 left-0 h-20" /><Pic id="f9b4fe2620761e4a" className="absolute end-2 top-1 w-20 -rotate-12" /></div>
  </section>
}

const articles = [
  { id: 'reading', title: 'أهمية القراءة في حياتنا', short: 'القراءة تصنع عقلاً أوسع، وفكراً أعمق، وفرصاً أكبر.', lede: 'القراءة ليست مجرد هواية نقضي بها أوقات الفراغ، بل هي رحلة مستمرة لاكتشاف العالم وتوسيع آفاق التفكير. فمن خلال الكتب والمقالات، نستطيع التعرف على أفكار جديدة، واكتساب خبرات لم نعشها بأنفسنا.', image: 'b2a64bab46bce33b', cover: 'b2a64bab46bce33b', date: '5 ديسمبر 2026', cats: [3], prompt: 'لماذا تعتبر القراءة مهمة؟', takeaway: 'كل صفحة تقرؤها تضيف إلى معرفتك شيئاً جديداً، وكل كتاب تفتحه يمنحك فرصة لرؤية العالم من زاوية مختلفة.', paragraphs: [
    ['توسيع المعرفة والثقافة','تمنحنا القراءة فرصة للتعرف على مجالات مختلفة، مثل العلوم والتاريخ والتقنية والثقافة، وتساعدنا على فهم العالم من حولنا بصورة أعمق.','542277436e17cf71'],
    ['تنمية التفكير والإبداع','عندما نقرأ، نتعلم تحليل الأفكار وربط المعلومات واكتشاف حلول مختلفة للمشكلات، مما يعزز قدرتنا على التفكير الإبداعي.','c46c077f5ed1636b'],
    ['تحسين اللغة والتواصل','تساعد القراءة على إثراء المفردات وتحسين أسلوب الكتابة والتعبير، كما تجعل التواصل مع الآخرين أكثر وضوحاً وثقة.','14f0e69d6169fa41'],
    ['تعزيز التركيز والهدوء','تمنح القراءة العقل فرصة للابتعاد عن المشتتات الرقمية، وتساعد على تنمية التركيز والاستمتاع بلحظات من الهدوء.','31d318c9013a2986'],
  ] },
  { id: 'ai', title: 'كيف تستفيد من الذكاء الاصطناعي؟', short: 'أفكار وتطبيقات عملية في حياتك اليومية', subtitle: 'أدوات ذكية تساعدك على إنجاز أعمالك واكتشاف إمكانيات جديدة.', lede: 'أصبح الذكاء الاصطناعي جزءاً مهماً من حياتنا اليومية، فلم يعد مقتصراً على المختبرات والشركات التقنية الكبرى، بل أصبح متاحاً للجميع من خلال تطبيقات وأدوات تساعد على التعلم والعمل والإبداع.', image: '0b313004f9405077', cover: 'bbe424361a5a85df', date: '15 ديسمبر 2026', cats: [2], prompt: 'لكن السؤال الأهم: كيف يمكننا الاستفادة منه بطريقة عملية؟', takeaway: 'الذكاء الاصطناعي ليس بديلاً عن تفكير الإنسان وإبداعه، بل أداة يمكن أن تساعده على العمل بصورة أكثر كفاءة. تعلم استخدام الأدوات الذكية اليوم، واجعل التقنية وسيلة لتطوير قدراتك لا بديلاً عنها.', paragraphs: [
    ['تنظيم الوقت والمهام','يمكن استخدام أدوات الذكاء الاصطناعي لإعداد قوائم المهام، وتنظيم الجداول اليومية، وتلخيص المعلومات، والمساعدة في التخطيط للمشروعات.','ab9ff41bc1b3b7f5'],
    ['التعلم واكتساب المهارات','يمكنك الاستعانة به لشرح المفاهيم الصعبة، وتبسيط المعلومات، وتعلم اللغات، والتدرب على مهارات جديدة وفق مستواك واحتياجاتك.','aa6ef60699794ab4'],
    ['دعم الإبداع وصناعة المحتوى','يساعد الذكاء الاصطناعي في اقتراح الأفكار وكتابة المسودات وتصميم الصور وإعداد العروض التقديمية، مما يمنحك مساحة أكبر للتجربة والابتكار.','1a3375013be65c6a'],
    ['تسهيل الأعمال اليومية','يمكن استخدامه في صياغة الرسائل، وترتيب البيانات، وإعداد التقارير، وتحليل المعلومات، وإنجاز العديد من المهام المتكررة.','32d48fde7394dd67'],
  ] },
  { id: 'habits', title: 'عادات بسيطة تصنع فرقاً كبيراً', short: 'خطوات صغيرة لحياة أكثر توازنا وسعادة.', subtitle: 'خطوات صغيرة اليوم قد تصنع تغييراً كبيراً في المستقبل.', lede: 'غالباً ما نعتقد أن التغيير الكبير يحتاج إلى قرارات استثنائية وخطوات صعبة، لكن الحقيقة أن التحولات الإيجابية تبدأ في كثير من الأحيان من عادات يومية بسيطة نكررها باستمرار. فما نفعله كل يوم، مهما بدا صغيراً، يساهم في تشكيل حياتنا ومستقبلنا.', image: '957adf6efd040f00', cover: 'aa39438956b126d6', date: '20 ديسمبر 2026', cats: [0,1,4], prompt: 'خمس عادات تستحق أن تبدأ بها:', takeaway: 'لا تنتظر الوقت المثالي حتى تبدأ، ولا تقلل من قيمة الخطوات الصغيرة. فالتغيير الحقيقي لا يحدث دائماً في يوم واحد، بل يتشكل من اختيارات بسيطة تتكرر كل يوم. ابدأ بخطوة صغيرة اليوم، واترك للاستمرار فرصة صناعة الفرق.', paragraphs: [
    ['ابدأ يومك بالتخطيط','خصص بضع دقائق كل صباح لتحديد أهم المهام التي ترغب في إنجازها. وجود خطة واضحة يساعدك على التركيز ويقلل الشعور بالتشتت.','8147575f38483505'],
    ['اقرأ ولو قليلاً','اجعل القراءة جزءاً من يومك، حتى لو كانت عشر صفحات فقط. الاستمرار أهم من عدد الصفحات، ومع الوقت ستلاحظ تطور معرفتك ومهاراتك.','44d6140f8e28b9a1'],
    ['اهتم بصحتك','احرص على الحركة اليومية وشرب كمية كافية من الماء والحصول على نوم منتظم. فالعناية بالجسم تنعكس إيجابياً على النشاط والتركيز.','2ab73b932260ca17'],
    ['تعلم شيئاً جديداً','خصص وقتاً لتعلم مهارة جديدة، سواء كانت لغة أو برنامجاً أو مجالاً يثير اهتمامك. التعلم المستمر يمنحك فرصاً أوسع للنمو والتطور.','65a37a7cf9bb9adc'],
    ['ابتعد عن المشتتات','قلل الوقت الذي تقضيه في تصفح الهاتف دون هدف، وحاول تخصيص فترات للتركيز على أعمالك دون مقاطعة.','d8719aaec7601ddc'],
  ] },
]
const categories = [['الأسلوب الحياتي','952b4323df51bf30'],['الإلهام والإنتاجية','91b6ca352fd05be8'],['التقنية والذكاء الاصطناعي','9b34a629ed9ad397'],['المعرفة والتعلم','97b55903890cbc16'],['الصحة والعافية','1ff64925dfceb48c']]

function ArticleCard({ article, small = false }: { article: (typeof articles)[number]; small?: boolean }) {
  return <a href={`#article/${article.id}`} className={`group block overflow-hidden rounded-xl ${small ? '' : 'bg-white shadow-[0_2px_4px_#8a795a90]'}`}>
    <Pic id={small && article.id === 'ai' ? article.cover : article.image} alt="" className={`w-full rounded-t-xl object-cover ${small ? 'aspect-[5/3]' : 'aspect-[2.7/1]'} ${article.id === 'habits' ? 'object-top' : ''}`} />
    <div className="p-2"><h3 className="text-sm">{article.title}</h3>{!small && <p className="mt-1 text-sm">{article.short}</p>}
      <div className={`flex flex-wrap items-center justify-between gap-1 text-sm ${small ? 'mt-1' : 'mt-2'}`}><span className="flex items-center gap-1"><Pic id="38eeb04578141db4" className="w-3.5" />{article.date}</span><span className="font-bold text-[#006ba9] group-hover:underline">قراءة المزيد ←</span></div>
    </div>
  </a>
}

function Blog() {
  const [category, setCategory] = useState<number | null>(null)
  const filtered = articles.filter((item) => category === null || item.cats.includes(category))
  return <div className="px-[1.5%] pt-2 pb-6">
    <section className="relative isolate flex min-h-[155px] items-center overflow-hidden rounded-[10px] bg-[#e5f1fa] px-4 md:min-h-[13.7vw]">
      <Pic id="dcae70b7053c3073" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60" />
      <div className="z-10 my-3 max-w-[62%]"><h1 className="text-[clamp(23px,3.1vw,54px)] leading-tight">مدونة أورقا</h1><p className="text-[clamp(14px,1.85vw,32px)]">مقالات ملهمة .. لأفكار أوسع وحياة أجمل</p><button className={`${navy} mt-2 text-sm`} onClick={() => { setCategory(null); const list = document.getElementById('latest'); list?.scrollIntoView(); list?.focus({ preventScroll: true }) }}><Pic id="b1505b842544c528" className="w-4" />استكشف المقالات</button></div>
      <div aria-hidden="true" className="absolute inset-y-0 left-[2%] -z-0 flex w-[49%] items-end justify-between"><Pic id="574a7b18c1077767" className="order-3 hidden max-h-full w-[26%] object-contain md:block" /><Pic id="8b660241bbe89b83" className="order-2 max-h-full w-[43%] object-contain" /><Pic id="61506dbc04d4feff" className="order-1 max-h-[86%] w-[26%] object-contain" /></div>
    </section>
    <nav aria-label="تصنيفات المقالات" className="mt-2 flex flex-wrap items-stretch justify-evenly gap-1 rounded-xl bg-[#e0eff6] py-1">{categories.map(([name, icon], n) => <button key={name} onClick={() => setCategory(category === n ? null : n)} aria-pressed={category === n} className="flex min-h-11 flex-col items-center justify-center gap-1 rounded-md px-2 py-1 text-[clamp(14px,1.8vw,31px)] leading-tight hover:bg-[#cee4f3] aria-pressed:bg-[#badcf0]"><Pic id={icon} className="h-7 w-8 object-contain" />{name}</button>)}</nav>
    <section id="latest" tabIndex={-1} className="px-1 pt-2">
      <div className="mb-4 flex flex-wrap items-center gap-3"><h2 className="text-[clamp(18px,1.85vw,30px)]">{category === null ? 'أحدث المقالات' : categories[category][0]} ──</h2>{category !== null && <button type="button" onClick={() => setCategory(null)} className="min-h-11 px-3 text-sm text-[#006ba9] underline">عرض الكل</button>}</div>
      <div className="grid gap-3 sm:grid-cols-3">{filtered.map((article) => <ArticleCard key={article.id} article={article} />)}</div>
    </section>
    <div className="mt-[4vw]"><Newsletter /></div>
  </div>
}

function Article({ article }: { article: (typeof articles)[number] }) {
  return <div className="bg-white">
    <section className="relative isolate min-h-[250px] overflow-hidden rounded-xl bg-ice px-[2%] py-6 md:min-h-[23.6vw] md:py-[3.8vw]">
      <Pic id={article.cover} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-l from-[#e5f4ff] via-[#e5f4ff]/15 to-transparent md:via-transparent" />
      {article.id === 'reading' && <div className="absolute inset-y-[8%] left-0 -z-10 hidden w-[27%] items-end md:flex" dir="ltr"><Pic id="0fa8aecccbf4e55a" className="w-[65%] self-center" /><Pic id="61506dbc04d4feff" className="-ms-[20%] w-[58%]" /></div>}
      <div className="max-w-[80%] rounded-lg bg-white/85 p-3 md:max-w-[43%] md:bg-transparent md:p-0">
        <nav aria-label="مسار المقال" className="flex items-center gap-2 text-sm"><Pic id="73d75f81e25cf89e" className="w-5" /><a className="flex min-h-11 items-center hover:underline" href="#blog">المدونة</a> ‹ <a className="flex min-h-11 items-center font-bold hover:underline" href="#home">الرئيسية</a></nav>
        <h1 className="text-[clamp(23px,2.55vw,45px)] leading-tight">{article.title}</h1><p className="my-4 text-sm md:text-base">{article.subtitle ?? article.short}</p>
        <p className="flex flex-wrap items-center gap-2 text-sm"><Pic id="38eeb04578141db4" className="w-4" />{article.date}<span>|</span><Pic id="be4d283c7079479e" className="w-4" />5 دقائق للقراءة</p>
      </div>
    </section>
    <div className="grid gap-4 p-[1.1%] md:grid-cols-[minmax(160px,16%)_1fr]">
      <aside className="order-2 space-y-3 self-start rounded-xl bg-[#f0f6fa] p-2 md:order-0"><h2 className="text-sm">مقالات أخرى ──</h2>{articles.filter((item) => item.id !== article.id).map((item) => <ArticleCard key={item.id} article={item} small />)}<Newsletter compact /></aside>
      <article className="min-w-0 md:border-s md:border-edge md:ps-4">
        <p className="mb-3 text-sm">{article.lede}</p>
        <div className="grid gap-5 lg:grid-cols-[1fr_29%]">
          <div>
            <h2 className="mb-3 inline-block rounded-md bg-[#cee5f4] px-2 py-1 text-base text-[#006ba9]">{article.prompt}</h2>
            <ol className="space-y-3">{article.paragraphs.map(([title, paragraph, icon], n) => <li key={title} className="flex items-start gap-3 text-sm leading-snug"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#cee5f4]"><Pic id={icon} className="w-6" /></span><div><h3>{n + 1}. {title}</h3><p>{paragraph}</p></div></li>)}</ol>
            {article.id === 'ai' && <div className="mt-4"><h2 className="inline-block rounded-md bg-[#cee5f4] px-2 py-1">أدوات يمكنك البدء بها</h2><ul className="mt-3 flex flex-wrap justify-between gap-2">{[['البحث','2a8977a418d40e30.svg'],['الإنتاجية','afd4b96975df682c'],['للتصميم','ebbe8425bed32f55'],['المحادثة والكتابة','45b3683beec1abf3']].map(([label, icon]) => <li key={label} className="grid justify-items-center gap-1 text-sm text-[#006ba9]"><Pic id={icon} className="h-6 w-8 object-contain" />{label}</li>)}</ul></div>}
            {article.id === 'reading' && <div className="mt-4"><h2 className="inline-block rounded-md bg-[#cee5f4] px-2 py-1">كيف تجعل القراءة عادة يومية ؟</h2><p className="mt-2 text-sm">لا تحتاج إلى ساعات طويلة حتى تصبح قارئاً جيداً، بل يمكنك البدء بخطوات بسيطة:</p><ul className="mt-2 grid gap-2 text-sm sm:grid-cols-2">{['خصص 15 دقيقة يومياً للقراءة.','اختر موضوعات تثير اهتمامك.','احتفظ بكتاب أو تطبيق قراءة قريب منك.','دوّن الأفكار والمعلومات التي تعجبك.'].map((step) => <li key={step}>✓ {step}</li>)}</ul></div>}
          </div>
          <aside className="relative isolate flex min-h-[260px] flex-col justify-center overflow-hidden px-[12%] text-center lg:px-[12%]"><Pic id={article.id === 'habits' ? 'dce81a44b316e95c.svg' : 'd6af4f1d9efbd7f5.svg'} className="absolute inset-0 -z-10 h-full w-full object-contain" /><h2 className="text-xl text-[#006ba9]">الخلاصة :</h2><p className="mt-3 text-sm leading-snug">{article.takeaway}</p><p className="mt-3 text-sm font-bold">فريق أورقا ─</p></aside>
        </div>
      </article>
    </div>
  </div>
}

function Contact() {
  const [sent, setSent] = useState(false)
  return <>
    <Banner image="7ac41681a51b5829" side="left" className="md:min-h-[32.5vw]"><p className="text-lg text-orca">── نحن هنا دائمًا ──</p><h1 className="my-3 text-[clamp(36px,5vw,84px)]">تواصل معنا</h1><p className="mx-auto max-w-[32ch] text-sm leading-snug text-black md:text-base">نحن سعداء بالتواصل معك والإجابة على استفساراتك ومساعدتك في كل ماتحتاجه.</p></Banner>
    <div className="mx-auto my-[4vw] grid w-[90%] gap-4 sm:grid-cols-3 md:gap-[6vw]">
      {[
        ['البريد الألكتروني', <a href="mailto:info@orga-du.com" dir="ltr">info@orga-du.com</a>, 'راسلنا عبر البريد', 'mailto:info@orga-du.com', '31c97770eb1398dc'],
        ['رقم الجوال', <><a href="tel:+966555892917" dir="ltr" className="block">+966 55 589 2917</a><a href="tel:+966125411115" dir="ltr" className="block">+966 12 541 1115</a></>, 'اتصل بنا', 'tel:+966555892917', 'e29db7de67425739'],
        ['موقعنا', <>مكة المكرمة<br />المملكة العربية السعودية</>, 'عرض الموقع عبر الخريطة', 'https://maps.google.com/?q=Makkah+Saudi+Arabia', '6af3ffa03ee73585'],
      ].map(([title, content, label, href, icon]) => <article key={String(title)} className="flex flex-wrap justify-between gap-2 rounded-xl border border-edge bg-[#e2ebfc] px-3 pt-2">
        <div><h2 className="text-lg">{title}</h2><div className="mt-1 text-sm text-black md:text-base">{content}</div><a href={String(href)} className="inline-flex min-h-11 items-center text-sm text-[#006ba9] hover:underline">{label} ←</a></div><Pic id={String(icon)} className="mt-1 size-12 rounded-full bg-[#bdd7f3] object-contain p-2" />
      </article>)}
    </div>
    <section className="mx-auto grid w-[91%] gap-5 rounded-xl border border-edge p-[1.1%] md:grid-cols-[40%_1fr] md:gap-[5%]">
      <Pic id="e3ac8baf10c2bc89" alt="ظرف بريدي وطائرة ورقية" className="aspect-square w-full rounded-xl object-cover" />
      <div className="self-center px-3 md:px-[4%]"><h2 className="text-[clamp(22px,2.4vw,42px)]">أرسل لنا رسالة ─</h2><p className="mt-1 mb-4 text-black">أخبرنا بما تحتاجة سنقوم بالرد عليك في أقرب وقت ممكن.</p>
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSent(true) }} onChange={() => setSent(false)}>
          {([['الأسم الكامل','text','name','a38052f9998792fc'],['البريد الإلكتروني','email','email','745ecf3d151c009c'],['رقم الجوال','tel','tel','e29db7de67425739']] as const).map(([label, type, autocomplete, icon]) => <label className={`flex items-center gap-2 rounded-[20px] border border-[#bec5d2] pe-3 ps-3 ${type === 'tel' ? 'sm:col-span-2' : ''}`} key={type}><Pic id={icon} className="w-5 shrink-0" /><input type={type} name={autocomplete} className="min-h-11 w-full min-w-0 text-sm placeholder:text-ink" dir="auto" autoComplete={autocomplete} aria-label={label} placeholder={`${label} *`} required /></label>)}
          <label className="flex gap-2 rounded-[20px] border border-[#bec5d2] p-3 sm:col-span-2"><Pic id="5929dc4b4e606dbf" className="size-5 shrink-0 object-contain" /><textarea name="message" required className="min-h-10 w-full text-sm placeholder:text-ink" aria-label="رسالتك" placeholder="رسالتك..." /></label>
          <button className={`${navy} justify-self-start sm:col-span-2`}><Pic id="21df9ae316ee24de" className="w-6" />إرسل رسالة</button>
          {sent && <p role="status" className="rounded-lg bg-ice p-3 text-sm sm:col-span-2">تم التحقق من الرسالة في هذه المعاينة. لم تُرسل الرسالة.</p>}
        </form>
      </div>
    </section>
    <footer className="mx-auto flex w-[93%] flex-wrap items-center justify-between gap-5 py-[5vw]">
      <div className="grid gap-2 border-e border-[#9095a8] pe-4 text-center"><span>تواصل معنا</span><div className="flex flex-wrap gap-2">{[['الهاتف','tel:+966555892917','1bd21b24562df95d'],['البريد الإلكتروني','mailto:info@orga-du.com','5675281b0adb2a87'],['إكس','https://x.com/search?q=Orga%20DU','7c04608021a599dd'],['إنستغرام','https://www.instagram.com/explore/search/keyword/?q=Orga%20DU','e5e06ea78bc60764']].map(([label, href, icon]) => <a key={label} href={href} aria-label={label} className="grid size-11 place-items-center"><Pic id={icon} className="w-full object-contain" /></a>)}</div></div>
      {([['6eac4bb5cd8df932','رؤية السعودية 2030'],['447123f515c8d7de','ضريبة القيمة المضافة'],['01a71b3621d97658','هيئة الزكاة والضريبة والجمارك']] as const).map(([img, alt]) => <Pic key={img} id={img} alt={alt} className="h-[clamp(52px,10vw,170px)] w-[clamp(65px,16vw,275px)] object-contain" />)}
    </footer>
  </>
}

function Login() {
  const [existing, setExisting] = useState(false)
  const [message, setMessage] = useState(false)
  const [policy, setPolicy] = useState('')
  return <main className="grid min-h-dvh bg-white px-[2.6%] py-[3vw] md:grid-cols-[.83fr_1fr] md:gap-[2%]">
    <section className="flex flex-col items-start">
      <a href="#home" className="flex min-h-11 items-center"><Pic id={logo} alt="Orga DU" className="w-[clamp(125px,13.4vw,230px)]" /></a>
      <a href="#home" className="flex min-h-11 items-center gap-2 text-xl font-bold"><Pic id="73d75f81e25cf89e" className="w-7" />الرئيسية</a>
      <div className="mx-auto w-full max-w-[90%] py-9 md:max-w-[80%] md:py-[4.6vw]">
        <span className="inline-flex items-center gap-1 rounded-full border border-[#ddd] bg-[#eee] px-2 py-1 text-xs text-[#302d2d]"><Pic id="ae5b0be290a2f331.svg" className="w-4" />تسجيل آمن ومشفّر</span>
        <h1 className="my-4 text-[clamp(24px,2.5vw,44px)] text-black">{existing ? 'تسجيل الدخول' : 'إنشاء حساب تجريبي'}</h1>
        <p className="mb-4 text-sm text-[#6b6161]">{existing ? 'أدخل بريدك الإلكتروني لمتابعة معاينة تسجيل الدخول.' : 'أدخل بريدك الإلكتروني وسنرسل كود التحقق لإكمال إنشاء الحساب'}</p>
        <form onSubmit={(e) => { e.preventDefault(); setMessage(true) }} onChange={() => setMessage(false)}>
          <label className="grid gap-3 text-sm font-bold text-black"><span>البريد الإلكتروني <span className="text-red-700">*</span></span><span className="relative block"><input required type="email" autoComplete="email" name="email" dir="ltr" placeholder="example@company.com" className={`${field} bg-[#f7f7f7] pe-11 md:min-h-[4.7vw]`} /><Pic id="15f6456d9e0efaa2" className="pointer-events-none absolute start-4 top-1/2 w-5 -translate-y-1/2" /></span></label>
          <button className={`${bright} mt-5 w-full md:min-h-[4.7vw]`} >إرسال كود التحقق <Pic id="134990e2266cd8f3" className="w-5" /></button>
          {message && <p className="mt-3 rounded-lg bg-ice p-3 text-sm" role="status">تم التحقق من البريد في هذه المعاينة. لم يُرسل رمز ولم يُنشأ حساب فعلي.</p>}
        </form>
        <p className="mt-5 text-center text-sm text-black">{existing ? 'ليس لديك حساب؟' : 'لديك حساب بالفعل؟'} <button type="button" className="min-h-11 px-1 text-[#006ba9] hover:underline" onClick={() => { setExisting(!existing); setMessage(false) }}>{existing ? 'إنشاء حساب تجريبي' : 'تسجيل الدخول'}</button></p>
      </div>
      <footer className="mt-auto flex w-full flex-wrap items-center justify-between gap-2 border-t border-[#a69fa0] text-sm text-[#6b6161]"><span>© {new Date().getFullYear()} أورقا (Orga). جميع الحقوق محفوظة.</span>{['الشروط والأحكام','سياسة الخصوصية'].map((label) => <button key={label} className="min-h-11 underline" onClick={() => setPolicy(label)}>{label}</button>)}</footer>
    </section>
    <aside className="relative my-[2vw] flex flex-col items-center gap-[clamp(18px,2.6vw,45px)] overflow-hidden rounded-[20px] bg-[#242d49] px-[10%] py-5 text-white md:min-h-[54vw]">
      <div className="pointer-events-none absolute inset-y-0 inset-x-[10%] rounded-lg border-x border-[#ffffff5e]" />
      <p className="rounded-full border border-[#ffffff3f] bg-[#ffffff16] px-3 py-1 text-sm text-[#a4cdec]"><span className="text-[#ffd16e]">★★★★★</span> (استناداً إلى 4,496+ تقييم) ممتاز</p>
      <div className="w-full text-start"><h2 className="text-[clamp(20px,1.9vw,33px)]">انضم إلى أكثر من 18,000 عميل يثقون بأورقا</h2><p className="my-4 text-sm text-[#b2defb]">الحل الأمثل لإدارة أعمالك بكفاءة واحترافية عالية.</p>
        <ul className="grid gap-3">{[['انتقال سلس من برنامجك الحالي','نقل بياناتك بكل سهولة ودون أي تعقيدات','6745ccda4254c05e'],['الوصول إلى دعم العملاء المباشر','فريق دعم متاح لمساعدتك في أي وقت','f02799279fad536e'],['بياناتك آمنة ومحمية','أعلى معايير الأمان لحماية معلوماتك','5aadddc0200201c9']].map(([title, copy, icon]) => <li key={title} className="flex items-center gap-2 leading-tight"><span className="grid size-7 place-items-center rounded-full bg-[#ffffff1c]"><Pic id={icon} className="w-4" /></span><div><b className="text-sm">{title}</b><p className="text-sm text-[#b2defb]">{copy}</p></div></li>)}</ul>
      </div>
      <blockquote className="w-full rounded-[24px] border border-dashed border-[#ffffff70] bg-[#ffffff14] p-5 text-sm leading-loose"><p>“ساعدت أورقا لحلول الأعمال بشكل كبير في تحسين التدفق النقدي. لقد جمعنا مستحقاتنا بنسبة أعلى من أي وقت مضى. استجاب العديد من عملائنا بشكل إيجابي.”</p><p className="mt-3 font-bold leading-snug">أحمد المالكي<br />مدير شركة المالكي للمقاولات</p></blockquote>
      <div className="flex flex-wrap justify-center gap-x-7 gap-y-2 rounded-lg bg-[#425571] px-4 py-1 text-center">{[['+18,000','عميل نشط'],['+15','سنة خبرة'],['+20','جائزة واعتماد']].map(([num, label]) => <div key={label}><b dir="ltr">{num}</b><p className="text-xs text-[#b2defb]">{label}</p></div>)}</div>
    </aside>
    {policy && <Modal title={policy} close={() => setPolicy('')}><p>هذه معاينة تفاعلية فقط. لا تُرسل البيانات المدخلة ولا تُحفظ ولا يتم إنشاء حساب فعلي.</p></Modal>}
  </main>
}

const currentRoute = () => window.location.hash.slice(1) || 'home'

export default function App() {
  const [route, setRoute] = useState(currentRoute)
  const [slide, setSlide] = useState(0)
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    const change = () => {
      setRoute(currentRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const [view, sub = '', billing = ''] = route.split('/')
  const article = view === 'article' ? articles.find((item) => item.id === sub) : undefined
  const page = ['about','services','pricing','quote','blog','contact','login'].includes(view) ? view : 'home'
  const active = page === 'quote' ? 'pricing' : page
  useEffect(() => {
    document.title = `${article?.title ?? nav.find(([key]) => key === active)?.[1] ?? 'إنشاء حساب تجريبي'} — Orga DU`
    if (route !== 'home') document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true })
  }, [route, active, article])
  if (page === 'login') return <Login />
  if (article) return <main key={article.id} tabIndex={-1}><Article article={article} /></main>
  return <div className={`flow-root min-h-dvh ${page === 'pricing' || page === 'quote' ? 'bg-[#e7e9ea]' : page === 'blog' || (page === 'home' && (slide === 1 || slide === 4 || slide === 5)) ? 'bg-white' : 'bg-paper'}`}>
    <Header key={page} current={active} reset={() => setSlide(0)} />
    <main ref={main} tabIndex={-1}>
      {page === 'home' && <Home index={slide} choose={setSlide} />}
      {page === 'about' && <About />}
      {page === 'services' && <Services />}
      {page === 'pricing' && <Pricing />}
      {page === 'quote' && <Quote key={route} initial={['0','1','2'].includes(sub) ? sub : ''} billing={billing} />}
      {page === 'blog' && <Blog />}
      {page === 'contact' && <Contact />}
    </main>
  </div>
}
