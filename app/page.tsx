"use client";

import Image from "next/image";
import { FormEvent, ReactNode, useEffect, useState } from "react";

const navItems = [
  { href: "#signature", label: "招牌" },
  { href: "#today", label: "今日推荐" },
  { href: "#story", label: "品牌故事" },
  { href: "#visit", label: "门店" },
];

const categories = [
  {
    number: "01",
    title: "天然酵母面包",
    copy: "酸种欧包、乡村裸麦、核桃无花果，外壳清脆、内里湿润。",
    className: "bg-paper/80",
  },
  {
    number: "02",
    title: "季节蛋糕",
    copy: "草莓奶油、伯爵茶栗子、柠檬巴斯克，低甜度更适合分享。",
    className: "bg-berry/10",
  },
  {
    number: "03",
    title: "黄油可颂",
    copy: "法国发酵黄油开酥，层次轻盈，上午十一点前口感最佳。",
    className: "bg-sage/15",
  },
  {
    number: "04",
    title: "咖啡与饮品",
    copy: "精品美式、燕麦拿铁、手作果茶，为甜点保留干净余味。",
    className: "bg-cocoa text-paper [&_p]:text-paper/80 [&_span]:text-paper/80",
  },
];

const products = [
  {
    badge: "热卖",
    title: "海盐黄油可颂",
    copy: "外层酥香，内里带轻柔奶油香，搭配热美式刚刚好。",
    price: "￥18",
    imageClass: "[background-position:73%_56%]",
  },
  {
    badge: "新品",
    title: "莓果香草塔",
    copy: "当季莓果、香草卡仕达和杏仁塔壳，清爽不腻。",
    price: "￥36",
    imageClass: "[background-position:48%_64%]",
  },
  {
    badge: "主厨",
    title: "乡村酸种面包",
    copy: "36 小时慢发酵，适合配汤、沙拉或做开放三明治。",
    price: "￥42",
    imageClass: "[background-position:88%_44%]",
  },
];

const storyPoints = ["法国发酵黄油", "当季水果", "天然酵母", "低甜配方"];

const bakeTimes = [
  ["08:30", "可颂与丹麦"],
  ["10:00", "酸种面包"],
  ["14:00", "甜点与切件"],
  ["17:30", "晚间小面包"],
];

const buttonBase =
  "inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full border border-transparent px-5 py-3 font-extrabold transition duration-200 hover:-translate-y-0.5 focus-visible:-translate-y-0.5 max-[760px]:w-full";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const setHeaderState = () => setIsScrolled(window.scrollY > 12);

    setHeaderState();
    window.addEventListener("scroll", setHeaderState, { passive: true });

    return () => window.removeEventListener("scroll", setHeaderState);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", isNavOpen);

    return () => document.body.classList.remove("nav-open");
  }, [isNavOpen]);

  const closeNav = () => setIsNavOpen(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setFormMessage("请补全姓名、联系方式和预订内容。");
      setIsSuccess(false);
      form.reportValidity();
      return;
    }

    const name = String(new FormData(form).get("name") || "你");
    setFormMessage(`${name}，预订信息已记录。请以门店电话或微信最终确认为准。`);
    setIsSuccess(true);
    form.reset();
  };

  return (
    <>
      <header
        className={`sticky top-0 z-10 flex min-h-[76px] items-center justify-between border-b px-[clamp(18px,4vw,64px)] py-3.5 backdrop-blur-[18px] transition duration-200 max-[760px]:min-h-[68px] ${
          isScrolled
            ? "border-[var(--line)] bg-cream/80 shadow-[0_10px_34px_rgba(47,33,27,0.08)]"
            : "border-transparent bg-cream/80"
        }`}
      >
        <a className="inline-flex min-w-0 items-center gap-3" href="#top" aria-label="小烤炉首页">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-berry font-serif text-[22px] font-black text-paper">
            烤
          </span>
          <span>
            <strong className="block font-serif text-[17px] leading-tight">小烤炉</strong>
            <small className="block text-[11px] uppercase tracking-[0.08em] text-cocoa-soft max-[460px]:hidden">
              Little Oven
            </small>
          </span>
        </a>

        <button
          className="hidden h-11 w-11 rounded-full border border-[var(--line)] bg-paper p-0 max-[760px]:block"
          type="button"
          aria-label={isNavOpen ? "关闭导航" : "打开导航"}
          aria-expanded={isNavOpen}
          onClick={() => setIsNavOpen((current) => !current)}
        >
          <span className="mx-auto my-1 block h-0.5 w-[18px] rounded-full bg-cocoa" />
          <span className="mx-auto my-1 block h-0.5 w-[18px] rounded-full bg-cocoa" />
          <span className="mx-auto my-1 block h-0.5 w-[18px] rounded-full bg-cocoa" />
        </button>

        <nav
          className={`flex items-center gap-2 text-sm font-bold max-[760px]:fixed max-[760px]:inset-x-3.5 max-[760px]:top-[68px] max-[760px]:grid max-[760px]:gap-1.5 max-[760px]:rounded-lg max-[760px]:border max-[760px]:border-[var(--line)] max-[760px]:bg-paper max-[760px]:p-3.5 max-[760px]:shadow-soft max-[760px]:transition max-[760px]:duration-200 ${
            isNavOpen
              ? "max-[760px]:translate-y-0 max-[760px]:opacity-100 max-[760px]:pointer-events-auto"
              : "max-[760px]:-translate-y-4 max-[760px]:opacity-0 max-[760px]:pointer-events-none"
          }`}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              className="rounded-full px-[13px] py-2.5 text-cocoa-soft hover:bg-berry/10 hover:text-berry-dark focus-visible:bg-berry/10 focus-visible:text-berry-dark max-[760px]:rounded-lg max-[760px]:px-3.5 max-[760px]:py-3"
              href={item.href}
              onClick={closeNav}
            >
              {item.label}
            </a>
          ))}
          <a
            className="rounded-full bg-cocoa px-[13px] py-2.5 text-paper max-[760px]:rounded-lg max-[760px]:px-3.5 max-[760px]:py-3"
            href="#reserve"
            onClick={closeNav}
          >
            预订
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="relative grid min-h-[calc(100vh-76px)] items-center overflow-hidden px-[clamp(18px,4vw,64px)] pb-[clamp(48px,7vw,80px)] pt-[clamp(72px,9vw,112px)] after:absolute after:inset-0 after:bg-[linear-gradient(90deg,rgba(47,33,27,0.74)_0%,rgba(47,33,27,0.48)_38%,rgba(47,33,27,0.08)_74%),linear-gradient(180deg,rgba(47,33,27,0.1),rgba(47,33,27,0.24))] after:content-[''] max-[760px]:min-h-[calc(100vh-68px)] max-[760px]:pt-16 max-[760px]:after:bg-[linear-gradient(180deg,rgba(47,33,27,0.8)_0%,rgba(47,33,27,0.58)_52%,rgba(47,33,27,0.28)_100%)]">
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              className="h-full w-full object-cover max-[760px]:object-[62%_center]"
              src="/assets/bakery-hero.png"
              alt=""
              width={1600}
              height={1067}
              priority
            />
          </div>
          <div className="relative z-[1] w-[min(690px,100%)] text-paper">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-butter">
              每日 8:30 新鲜出炉
            </p>
            <h1 className="mb-[22px] text-balance font-serif text-[clamp(42px,7vw,82px)] leading-[1.06] max-[460px]:text-[38px]">
              把清晨的麦香，留在每一个好好吃饭的时刻。
            </h1>
            <p className="mb-7 max-w-[580px] text-[clamp(16px,2vw,20px)] text-paper/90">
              小烤炉以天然酵母、发酵黄油和当季水果制作面包与甜点。适合早餐、下午茶，也适合提前预订一份体面的心意。
            </p>
            <div className="flex flex-wrap gap-3 max-[760px]:flex-col max-[760px]:items-stretch">
              <a className={`${buttonBase} bg-berry text-paper shadow-[0_14px_34px_rgba(118,36,58,0.3)] hover:bg-berry-dark focus-visible:bg-berry-dark`} href="#today">
                查看今日推荐
              </a>
              <a className={`${buttonBase} border border-paper/50 bg-paper/10 text-paper`} href="#reserve">
                预约到店取
              </a>
            </div>
            <dl className="mt-[34px] flex flex-wrap gap-3 max-[460px]:grid max-[460px]:grid-cols-3 max-[460px]:gap-2" aria-label="门店亮点">
              {[
                ["36h", "低温发酵"],
                ["24+", "每日品类"],
                ["0", "反式脂肪"],
              ].map(([value, label]) => (
                <div
                  className="min-w-28 rounded-lg border border-paper/20 bg-paper/10 px-4 py-3 backdrop-blur-[10px] max-[460px]:min-w-0 max-[460px]:p-2.5"
                  key={label}
                >
                  <dt className="text-[26px] font-black max-[460px]:text-[21px]">{value}</dt>
                  <dd className="m-0 text-[13px] text-paper/80 max-[460px]:text-xs">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="flex items-center justify-between gap-6 bg-sage-dark px-[clamp(18px,4vw,64px)] py-7 text-paper max-[760px]:flex-col max-[760px]:items-start" aria-label="店铺承诺">
          <p className="m-0 max-w-[880px] font-serif text-[clamp(20px,3vw,32px)] leading-[1.35]">
            小批量烘焙、当天售卖、不过度甜腻。每一盘出炉前，都要先通过店长的“再来一口”测试。
          </p>
          <a className="shrink-0 rounded-full bg-butter px-[18px] py-[11px] font-extrabold text-cocoa" href="#story">
            了解我们
          </a>
        </section>

        <section className="px-[clamp(18px,4vw,64px)] py-[clamp(64px,8vw,112px)]" id="signature" aria-labelledby="signature-title">
          <SectionHeading eyebrow="Signature" title="招牌产品">
            从工作日早餐到周末聚会，四条产品线覆盖最常见的到店需求。
          </SectionHeading>
          <div className="grid grid-cols-4 gap-[18px] max-[980px]:grid-cols-2 max-[760px]:grid-cols-1">
            {categories.map((category) => (
              <article
                className={`min-h-[252px] rounded-lg border border-[var(--line)] p-[26px] shadow-[0_16px_50px_rgba(47,33,27,0.08)] max-[760px]:min-h-0 ${category.className}`}
                key={category.number}
              >
                <span className="mb-12 inline-flex text-[13px] font-black text-berry max-[760px]:mb-7">
                  {category.number}
                </span>
                <h3 className="mb-2.5 font-serif text-[23px] leading-tight">{category.title}</h3>
                <p className="m-0 text-cocoa-soft">{category.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[linear-gradient(180deg,rgba(127,150,117,0.13),rgba(255,253,248,0.7))] px-[clamp(18px,4vw,64px)] py-[clamp(64px,8vw,112px)]" id="today" aria-labelledby="today-title">
          <SectionHeading eyebrow="Fresh Today" title="今日推荐">
            建议提前 2 小时预留，热门款午后常常售罄。
          </SectionHeading>
          <div className="grid grid-cols-3 gap-[18px] max-[980px]:grid-cols-1">
            {products.map((product) => (
              <article className="overflow-hidden rounded-lg bg-paper shadow-soft" key={product.title}>
                <div
                  className={`min-h-[250px] bg-[url('/assets/bakery-hero.png')] [background-size:210%] ${product.imageClass}`}
                />
                <div className="p-6">
                  <span className="mb-3 inline-block text-xs font-black text-berry">{product.badge}</span>
                  <h3 className="mb-2.5 font-serif text-[23px] leading-tight">{product.title}</h3>
                  <p className="m-0 text-cocoa-soft">{product.copy}</p>
                  <strong className="mt-[18px] block text-[26px]">{product.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-[minmax(280px,0.9fr)_minmax(320px,1fr)] items-center gap-[clamp(28px,5vw,72px)] px-[clamp(18px,4vw,64px)] py-[clamp(64px,8vw,112px)] max-[980px]:grid-cols-1" id="story" aria-labelledby="story-title">
          <div className="overflow-hidden rounded-lg shadow-soft max-[980px]:order-2">
            <Image
              className="h-[clamp(360px,46vw,620px)] w-full object-cover object-[76%_50%]"
              src="/assets/bakery-hero.png"
              alt="烘焙柜台上摆放着可颂、面包和莓果甜点"
              width={1600}
              height={1067}
            />
          </div>
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-berry">Our Story</p>
            <h2 className="mb-3.5 font-serif text-[clamp(30px,4vw,52px)] leading-[1.16]" id="story-title">
              手作不是口号，是每天清晨重复做对的小事。
            </h2>
            <p className="text-[17px] text-cocoa-soft">
              我们相信好吃的烘焙不需要夸张糖霜。面粉、黄油、发酵时间和烘烤温度，每一项都值得认真对待。小烤炉的菜单会随季节更新，但“当天制作、不过夜售卖”的原则不变。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {storyPoints.map((point) => (
                <span className="rounded-full bg-sage/15 px-3.5 py-2.5 font-extrabold text-sage-dark" key={point}>
                  {point}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cocoa px-[clamp(18px,4vw,64px)] py-[clamp(64px,8vw,112px)] text-paper" id="visit" aria-labelledby="visit-title">
          <div className="mb-9 w-[min(780px,100%)] text-left">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-butter">Visit Us</p>
            <h2 className="mb-3.5 font-serif text-[clamp(30px,4vw,52px)] leading-[1.16]" id="visit-title">
              门店信息
            </h2>
            <p className="text-[17px] text-paper/75">下班路上顺手带一袋早餐，或周末来一杯咖啡慢慢坐。</p>
          </div>
          <div className="grid grid-cols-[1.35fr_0.65fr] gap-[18px] max-[980px]:grid-cols-1">
            <article className="rounded-lg border border-paper/20 bg-paper/10 p-7">
              <h3 className="mb-2.5 font-serif text-[23px] leading-tight">小烤炉 · 湖畔店</h3>
              <dl className="mt-7 grid grid-cols-2 gap-[22px] max-[760px]:grid-cols-1">
                {[
                  { term: "地址", description: "上海市徐汇区梧桐路 128 号 1F" },
                  { term: "营业时间", description: "周一至周日 08:30 - 20:30" },
                  { term: "电话", description: <a href="tel:021-88001234">021-8800 1234</a> },
                  { term: "微信", description: "LittleOven" },
                ].map(({ term, description }) => (
                  <div key={term}>
                    <dt className="mb-1 font-black text-butter">{term}</dt>
                    <dd className="m-0 text-paper/80">{description}</dd>
                  </div>
                ))}
              </dl>
            </article>
            <aside className="rounded-lg border border-paper/20 bg-paper/10 p-7" aria-label="出炉时间">
              <h3 className="mb-2.5 font-serif text-[23px] leading-tight">今日出炉表</h3>
              <ol className="mt-[22px] grid list-none gap-4 p-0">
                {bakeTimes.map(([time, label]) => (
                  <li className="text-paper/80" key={time}>
                    <span className="inline-block min-w-14 font-black text-butter">{time}</span> {label}
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </section>

        <section className="grid grid-cols-[minmax(280px,0.8fr)_minmax(320px,1fr)] items-start gap-[clamp(28px,5vw,70px)] px-[clamp(18px,4vw,64px)] py-[clamp(64px,8vw,112px)] max-[980px]:grid-cols-1" id="reserve" aria-labelledby="reserve-title">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-berry">Reserve</p>
            <h2 className="mb-3.5 font-serif text-[clamp(30px,4vw,52px)] leading-[1.16]" id="reserve-title">
              提前预留，刚好到店取。
            </h2>
            <p className="text-[17px] text-cocoa-soft">
              留下你想预订的产品和联系方式，我们会在营业时间内确认库存。此表单为静态演示，不会真实发送数据。
            </p>
          </div>
          <form
            className="grid gap-[18px] rounded-lg border border-[var(--line)] bg-paper/80 p-[clamp(22px,4vw,34px)] shadow-[0_16px_50px_rgba(47,33,27,0.08)]"
            noValidate
            onSubmit={handleSubmit}
          >
            <FormField label="姓名">
              <input
                className="w-full rounded-lg border border-[var(--line)] bg-white px-3.5 py-[13px] font-[inherit] text-cocoa focus:border-berry focus:outline focus:outline-4 focus:outline-berry/20"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="例如：林小姐"
                required
              />
            </FormField>
            <FormField label="手机">
              <input
                className="w-full rounded-lg border border-[var(--line)] bg-white px-3.5 py-[13px] font-[inherit] text-cocoa focus:border-berry focus:outline focus:outline-4 focus:outline-berry/20"
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="用于确认预订"
                required
                pattern={"^1[3-9]\\d{9}$|^[0-9\\-\\s]{7,}$"}
              />
            </FormField>
            <FormField label="想预订什么">
              <textarea
                className="w-full rounded-lg border border-[var(--line)] bg-white px-3.5 py-[13px] font-[inherit] text-cocoa focus:border-berry focus:outline focus:outline-4 focus:outline-berry/20"
                name="order"
                rows={4}
                placeholder="例如：海盐黄油可颂 6 个，明天上午 10 点取"
                required
              />
            </FormField>
            <button className={`${buttonBase} bg-berry text-paper shadow-[0_14px_34px_rgba(118,36,58,0.3)] hover:bg-berry-dark focus-visible:bg-berry-dark`} type="submit">
              提交预订信息
            </button>
            <p className={`m-0 min-h-6 font-extrabold ${isSuccess ? "text-sage-dark" : "text-berry-dark"}`} role="status">
              {formMessage}
            </p>
          </form>
        </section>
      </main>

      <footer className="flex items-center justify-between gap-4 border-t border-[var(--line)] bg-paper px-[clamp(18px,4vw,64px)] py-[26px] max-[760px]:flex-col max-[760px]:items-start">
        <p className="m-0">© 2026 小烤炉 Little Oven</p>
        <a className="font-extrabold text-berry" href="#top">
          回到顶部
        </a>
      </footer>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  children,
}: Readonly<{
  eyebrow: string;
  title: string;
  children: ReactNode;
}>) {
  return (
    <div className="mx-auto mb-9 w-[min(780px,100%)] text-center">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-berry">
        {eyebrow}
      </p>
      <h2 className="mb-3.5 font-serif text-[clamp(30px,4vw,52px)] leading-[1.16]">
        {title}
      </h2>
      <p className="text-[17px] text-cocoa-soft">{children}</p>
    </div>
  );
}

function FormField({
  label,
  children,
}: Readonly<{
  label: string;
  children: ReactNode;
}>) {
  return (
    <label className="grid gap-2 font-extrabold text-cocoa">
      {label}
      {children}
    </label>
  );
}
