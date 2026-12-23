/* NOVACODE portfolio v2. Plain JS, no dependencies. */
(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const mobileMq = window.matchMedia('(max-width: 880px)');
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  if ('IntersectionObserver' in window) document.documentElement.classList.add('js');
  const PAGE = document.body.dataset.page === 'ai' ? 'ai' : 'home';   // главная для заказчиков или ai.html для работодателей

  /* ---------------- texts ---------------- */
  const EN = {
    'meta.title': 'NOVACODE — independent control of AI implementation purchase and acceptance',
    'meta.desc': 'NOVACODE is the buyer’s independent technical representative: proposal and spec review, acceptance on real scenarios, control of data, quality and running costs. Stepan Bedin, entrepreneur and developer.',
    'ai.meta.title': 'Stepan Bedin — AI / LLM Engineer · NOVACODE',
    'ai.meta.desc': 'Stepan Bedin, AI / LLM engineer: autonomous agents, RAG over vector databases, MCP servers, evaluation and observability. Projects with code and live demos.',
    skip: 'Skip to content', navLabel: 'Sections', langLabel: 'Site language', 'mark.home': 'NOVACODE, back to top',
    'nav.work': 'Cases', 'nav.example': 'Example', 'nav.game': 'Game', 'nav.price': 'Prices', 'nav.nfc': 'NFC tags', 'nav.contact': 'Contact', 'nav.services': 'Services', 'nav.process': 'How we work', 'nav.ai': 'AI engineer', 'nav.projects': 'Projects', 'nav.biz': 'For business',
    'h.role': 'NOVACODE · independent AI implementation control', 'h.name': 'Buying an AI implementation?', 'h.line': 'An independent technical representative on the buyer’s side: I review proposals and specs, test the result on real scenarios and control data, quality and costs — before you pay.', 'h.services': 'Services & prices', 'h.f1': '7 open-source AI projects', 'h.f2': 'public RAG evaluation report', 'h.f3': '100–200 real examples per evaluation',
    'eb.svc': 'Services', 'eb.work': 'Cases', 'eb.fit': 'Fit', 'eb.example': 'Evidence', 'eb.contact': 'Contact', 'eb.ai': 'Projects', 'eb.flag': 'Flagship', 'eb.proc': 'How we work',
    'svc.botE': 'Example: BarBot', 'svc.shopE': 'Example: YFB Store', 'svc.webE': 'Example: hologram exhibition',
    'ai.stack': 'What I work with', 'ai.stackNote': '7 projects with code on GitHub, 2 with a live demo',
    'svc.title': 'Seven services for the implementation buyer',
    'svc.lead': 'Pick one or assemble the full cycle: from purchase to monthly control. Each ends with a verifiable result.',
    'svc.whoL': 'For whom.', 'svc.whatL': 'Includes.', 'svc.outL': 'Result.', 'svc.cta': 'Discuss the task', 'svc.flag': 'flagship',
    'svc1.name': 'Independent technical representative', 'svc1.who': 'For those buying an implementation from an integrator who do not want to dig into the technology themselves.', 'svc1.what': 'Proposal and spec review, acceptance criteria, stage control and independent verification of the result before payment.', 'svc1.out': 'You pay only for a verified result.',
    'svc2.name': 'Help buying an AI implementation', 'svc2.who': 'For those choosing a contractor or comparing several proposals.', 'svc2.what': 'I break down the task, proposals and estimates, ask contractors the technical questions and fix acceptance and payment criteria.', 'svc2.out': 'A clear spec and agreements that can be verified.',
    'svc3.name': 'Independent acceptance after implementation', 'svc3.who': 'For those whose system is ready and whose contractor asks them to accept the work.', 'svc3.what': 'Testing on 100–200 real scenarios: answers, sources, compliance with the proposal and spec.', 'svc3.out': 'An acceptance report: what works, what does not and what must be finished.',
    'svc4.name': 'Rescuing a failed AI project', 'svc4.who': 'For those whose bot or agent is live but does not work as promised.', 'svc4.what': 'I find where it is broken: retrieval, prompt, data or integrations. A recovery plan or an honest shutdown.', 'svc4.out': 'You know whether to fix or close it — and what that costs.',
    'svc5.name': 'Monthly cost and risk control', 'svc5.who': 'For those whose AI system is live and spends budget every month.', 'svc5.what': 'I watch tokens, models, answer quality, access rights and request costs.', 'svc5.out': 'A regular report: where you overpay and where quality has slipped.',
    'svc6.name': 'AI policy and staff training', 'svc6.who': 'For teams whose staff already use AI tools without rules.', 'svc6.what': 'Data-handling rules, a list of approved services, templates, instructions and team training.', 'svc6.out': 'Staff use AI without leaking data.',
    'svc7.name': 'Private AI infrastructure', 'svc7.who': 'For those who cannot send data to external services.', 'svc7.what': 'Selection and setup: a Russian cloud or rented server, a local model, RAG and access control.', 'svc7.out': 'AI runs inside your perimeter under your control.',
    'svc.bot': 'Booking & request bot', 'svc.botT': 'Clients book and send requests themselves; you get everything in Telegram and a spreadsheet.', 'svc.botP': 'from 3,500 ₽', 'svc.botD': '1–3 days', 'svc.botA': 'Discuss on Telegram',
    'svc.shop': 'Shop inside Telegram', 'svc.shopT': 'Catalog, cart and delivery right in Telegram. Products are pulled from your channel.', 'svc.shopP': 'from 15,000 ₽', 'svc.shopD': 'from 1 week', 'svc.shopA': 'Discuss on Telegram',
    'svc.web': 'Website or landing page', 'svc.webT': 'A page with your services, prices and a contact button. More complex, with a calculator and two languages, from 10,000 ₽.', 'svc.webP': 'from 5,000 ₽', 'svc.webD': '3–5 days', 'svc.webA': 'Discuss on Telegram',
    'svc.ai': 'AI for your business', 'svc.aiT': 'I find where your business loses leads, money and time, and fix it with AI: 24/7 replies to customers, documents in minutes, an evening summary for the owner. It starts with a free audit and a pilot measured before and after.', 'svc.aiP': 'from 30,000 ₽', 'svc.aiD': 'audit is free', 'svc.aiA': 'More about AI implementation',
    'svc.nfc': 'NFC tags for reviews', 'svc.nfcT': 'A customer taps their phone on the tag and leaves a review on Yandex Maps right away.', 'svc.nfcP': 'from 1,990 ₽', 'svc.nfcD': 'one-time', 'svc.nfcA': 'More about the tags',
    'svc.more': 'I do not sell servers and take no cut from integrators: private infrastructure is chosen for the task and the budget, the decision stays with you.',
    'ait.aria': 'For employers', 'ait.eyebrow': 'For employers', 'ait.title': 'Looking for an AI / LLM engineer?', 'ait.text': 'Agents, RAG, MCP servers, evaluation: 7 projects with code and live demos.',
    'ai.projects': 'See the projects', 'ai.title': 'AI projects', 'foot.biz': 'Stepan Bedin · self-employed, Ryazan',
    'g.title': 'What are you interested in?', 'g.ai': 'AI agents & LLM', 'g.aiT': 'hiring an AI / LLM engineer', 'g.bots': 'Telegram bots & shops', 'g.botsT': 'bookings, requests, a shop in Telegram', 'g.web': 'Websites & landing pages', 'g.webT': 'landing page, company or event site', 'g.nfc': 'NFC tags', 'g.nfcT': 'Yandex Maps reviews in one tap', 'g.skip': 'Just browse the site', 'g.close': 'Close', 'foot.privacy': 'Privacy policy',
    'hero.role': 'AI / LLM Engineer',
    'hero.name': 'Stepan Bedin',
    'hero.line': 'I build autonomous agents, RAG and MCP servers. Plus websites and bots, end-to-end.',
    'hero.cta': 'View an evaluation example', 'hero.discuss': 'Discuss an evaluation', 'hero.max': 'Discuss the implementation', 'hero.services': 'See the 7 services', 'hero.work': 'See the work',
    'demo.aria': 'A customer orders a hoodie in the YFB Store shop inside Telegram', 'demo.bot': 'bot',
    'work.title': 'Work', 'work.note': 'Bots, shops and websites: how I design products and take them to launch. These are not implementation-control cases.',
    'game.studio': 'Duallix studio’s own game',
    'game.line': 'Horror without monsters. It gets scary as the paranoia grows.',
    'game.hint': 'Use the flashlight: move your mouse',
    'game.f1': 'all the code is mine', 'game.f2b': 'Brewing and selling', 'game.f2': 'via a messenger on the in-game PC',
    'game.f3b': 'Sanity and paranoia', 'game.f3': 'change what the hero sees',
    'price.title': 'What do you need built?', 'price.from': 'from',
    step1: 'Conversation', step1t: 'plan, deadline and price before we start',
    step2: 'Development', step2t: 'I show versions along the way',
    step3: 'Launch', step3t: 'plus 14 days of free support',
    'contact.title': 'Contact', 'contact.lead': 'Tell me what you are buying or already run: the task, the contractor, what worries you. I reply within a day.', 'contact.channel': 'Personal channel',
    foot: 'AI / LLM Engineer · co-founder of Duallix studio',
    'nav.impl': 'How I test', 'nav.calc': 'Loss calculator', 'nav.quick': 'What you get',
    'hero.call': 'Call', 'rb.n': '25+ reviews on Avito', 'rb.t': 'client profile and reviews on Avito', 'nav.rev': 'Reviews', 'eb.rev': 'Reviews', 'rev.title': 'Reviews on Avito',
    'rev.note': 'These reviews are for other services, not AI implementation control. The incorrect listing title is hidden because of an Avito bug.', 'rev.all': 'Profile and all reviews on Avito', 'mcta.write': 'Message', 'mcta.example': 'Example', 'mcta.services': 'Services',
    'chat.av': 'AI', 'chat.biz': 'Renovation company', 'chat.m1': 'Hi! How much is a 6 m² bathroom renovation?', 'chat.m2': 'Good evening! Turnkey or just tiling? Do you have a design, or do you need a measurement visit?',
    'chat.m3': 'Turnkey, need a measurement', 'chat.m4': 'I can book a surveyor for tomorrow: 10:00 or 15:00?', 'chat.crm': 'New request in the CRM',
    'chat.crmT': 'Turnkey bathroom renovation, 6 m², measurement tomorrow at 15:00', 'chat.crmS': 'the manager will see it in the morning',
    'chat.aria': 'Example: a customer writes at night, the AI clarifies the details and creates a request in the CRM', 'chat.on': 'assistant online', 'chat.again': 'Replay',
    'eb.impl': 'Independent LLM evaluation', 'lad.1': 'Kick-off', 'lad.1p': '50% upfront', 'lad.1t': 'We define the assistant’s task, error criteria, configurations and data-handling rules.',
    'lad.2': 'Example set', 'lad.2p': '100–200 questions', 'lad.2t': 'We use real scenarios and add unknowns, calculations and false premises, with an expected answer for each.',
    'lad.3': 'Test runs', 'lad.3p': 'every answer is saved', 'lad.3t': 'We compare the agreed settings, retrieved sources, latency, failures and cost.',
    'lad.4': 'Report', 'lad.4p': '80,000 ₽ per sprint', 'lad.4t': 'I group errors by cause and provide an evidence table with fix priorities.',
    'eval.lead': 'I evaluate live LLM/AI systems on real scenarios: answer quality, sources, regressions and request cost. Not a general technology review, but concrete errors with evidence.',
    'eval.1': 'Answer quality', 'eval.1t': 'Correctness and completeness, instruction following, fabricated facts, irrelevant answers, refusals despite available facts and risky wording.',
    'eval.2': 'Sources and roles', 'eval.2t': 'Whether the assistant retrieved the right document, whether the citation supports the answer, and whether sources or role-specific data were fabricated.',
    'eval.3': 'Regressions and version comparison', 'eval.3t': 'The same 100–200 examples before and after model, prompt, retrieval or knowledge-base changes. I show which scenarios improved and which broke.',
    'eval.4': 'Latency, cost and reliability', 'eval.4t': 'Latency and technical failures, cost per request and for the whole evaluation. I separate genuine quality gains from cases where you simply pay more.',
    'eval.note': 'I review disputed cases manually with your specialist. The LLM judge is calibrated on verified answers, otherwise automated evaluation may accept an error as correct. The result is a table of source examples, errors, sources and fix priorities.',
    'eb.calc': 'Calculator', 'calc.title': 'How much you lose now', 'calc.lead': 'Plug in your own numbers. No “market averages”.', 'calc.aria': 'What to calculate',
    'calc.m1': 'Missed requests', 'calc.m2': 'Staff routine', 'calc.leads': 'Requests per day', 'calc.missed': 'Unanswered or answered after an hour or more',
    'calc.conv': 'Share of requests that become sales', 'calc.check': 'Average order', 'calc.staff': 'Staff doing repetitive work',
    'calc.hours': 'Hours a day each spends on the same tasks', 'calc.rate': 'One staff hour costs you', 'calc.cta': 'Review my numbers for free',
    'calc.note': 'An estimate based on your numbers, not a promise. The audit gives the real picture: we look at actual requests and chats from recent weeks.',
    'eb.quick': 'Deliverables', 'quick.title': 'What you keep after the evaluation',
    'svc.botI': 'Includes: setup for your services, a requests spreadsheet, 14 days of support.', 'svc.shopI': 'Includes: catalog from your channel, cart, CDEK delivery, 14 days of support.',
    'svc.webI': 'Includes: structure and copy, mobile version, contact buttons.', 'svc.nfcI': 'Includes: the tag and a link straight to your Yandex Maps reviews.',
    'audit.aria': 'Public RAG evaluation summary', 'audit.tag': 'Public example · RAG', 'audit.status': 'evaluation complete', 'audit.title': '32 answers from a local model', 'audit.sub': '16 questions · two configurations · qwen2.5:3b', 'audit.accuracy': 'accuracy after manual review', 'audit.judge': 'LLM-judge mistakes found', 'audit.runs': 'Run failures', 'audit.link': 'Explore all 16 questions',
    'example.title': 'The model made mistakes while evaluating itself', 'example.lead': 'In the public example, a local qwen2.5:3b answered 16 questions in two RAG configurations. Manual review by Kimi corrected five LLM-judge decisions.',
    'example.case': 'Calculation error · k = 4', 'example.question': 'What does Pro cost per year with a 20% discount?', 'example.expected': 'Expected', 'example.received': 'Assistant answer', 'example.conclusion': 'More retrieved fragments do not guarantee a correct calculation. Both retrieval and the final answer need testing.', 'example.limitsTitle': 'What to know about this example', 'example.limit1': 'The document is synthetic; this is not a client case.', 'example.limit2': 'Review was performed by Kimi, not an independent human expert.', 'example.limit3': 'These numbers describe only this test set and do not promise the same accuracy for your system.', 'example.link': 'Open the full report with sources and raw results',
    'del.1': 'Error map', 'del.1t': 'Incorrect facts, omissions, fabrications and irrelevant answers, grouped by cause.', 'del.2': 'Evidence', 'del.2t': 'Question, answer, retrieved sources and expected result. Every conclusion can be checked.', 'del.3': 'Configuration comparison', 'del.3t': 'Retrieval and answer quality by question type, showing where each configuration works better.', 'del.4': 'Speed and cost', 'del.4t': 'Latency, run failures and request cost, to the extent your system data allows.',
    'scope.label': 'Evaluation sprint', 'scope.text': '50% upfront. Includes preparing the test set, running the agreed configurations and reporting. Scope and timing are fixed before payment. Paid APIs and infrastructure are separate and only by agreement.', 'scope.cta': 'Discuss my system',
    'fit.title': 'When you need this', 'fit.1': 'The assistant is already live', 'fit.1t': 'A RAG system, chatbot or agent answers customers or staff, but its quality is judged by gut feel.', 'fit.2': 'You are preparing changes', 'fit.2t': 'You are changing the model, prompt or retrieval and want to compare versions on the same examples before release.', 'fit.3': 'Complaints without causes', 'fit.3t': 'You need to separate retrieval errors from generation errors and decide what to fix first.', 'fit.noTitle': 'Not a fit:', 'fit.no': 'if there is no system yet, no access to its answers, or you need a security audit or legal opinion. This is independent quality evaluation, not certification.',
    'eb.faq': 'Questions & answers', 'faq.title': 'What to know before we start', 'faq.lead': 'Independent control means working on the buyer’s side: I do not sell implementations and take no cut from contractors.',
    'faq.1': 'Do you work with integrators?', 'faq.1t': 'No. I work only on the buyer’s side: I do not sell implementations and take no commission from contractors. My interest is your result.',
    'faq.2': 'What does it cost?', 'faq.2t': 'It depends on the format: one-time acceptance, purchase support or full project supervision. Scope and price are fixed before we start, with no add-ons later.',
    'faq.3': 'Is this a security audit?', 'faq.3t': 'No. This is control of the purchase, quality and running costs, not certification, a pentest or a legal opinion.',
    'faq.4': 'What if the contractor objects?', 'faq.4t': 'That is exactly when to be careful. Acceptance criteria are agreed in advance, so verification becomes a normal stage of the work.',
    'faq.5': 'Do you need data access?', 'faq.5t': 'Only as much as needed. Work inside your perimeter or on depersonalized examples is possible. If there is no permitted method, I do not start.',
    'faq.6': 'Is there a free pilot?', 'faq.6t': 'No. Before paying, you can review the public report and we agree on the task, criteria and scope.',
    'flag.title': 'Independent technical representative', 'flag.lead': 'While the integrator builds, I watch your side: from proposal review to final acceptance. You make the decisions; I give you verifiable facts for them.',
    'flag.1': 'Review before signing', 'flag.1t': 'I read the proposal, estimate and spec like an engineer: what will actually be built, what will not, where the risks and overpayment are.',
    'flag.2': 'Control during the build', 'flag.2t': 'Acceptance criteria are fixed in advance. Every stage is verified on facts, not on the contractor’s words.',
    'flag.3': 'Final acceptance', 'flag.3t': 'I test the system on 100–200 real scenarios before the final payment. What does not work goes back for rework.',
    'flag.label': 'First step', 'flag.price': 'task review', 'flag.text': 'A call or chat: we look at your task, proposal or live system and decide what kind of control you need. Scope and price are fixed before we start, with no add-ons later.', 'flag.cta': 'Discuss my task', 'flag.tg': 'Or message me on Telegram — @n0vacode',
    'proc.title': 'Four steps from task to decision',
    'proc.1': 'Review', 'proc.1p': 'first step', 'proc.1t': 'We look at the task, proposal, spec or live system. I tell you honestly whether independent control is needed at all.',
    'proc.2': 'Criteria', 'proc.2p': 'before work starts', 'proc.2t': 'We fix what counts as an accepted result: scenarios, metrics, scope and price.',
    'proc.3': 'Verification', 'proc.3p': 'on facts', 'proc.3t': 'I test the system on real scenarios or control the implementation stages.',
    'proc.4': 'Decision', 'proc.4p': 'yours', 'proc.4t': 'You pay for a verified result, demand rework or stop the project.',
    'foot.ai': 'For employers'
  };
  const UI = {
    ru: { sent: 'Заявка отправлена. Отвечу в течение дня.', fail: 'Не отправилось. Напишите в Telegram: @n0vacode', fill: 'Заполните все три поля.', sending: 'Отправляю…', copied: 'Скопировано', play: 'Продолжить', pause: 'Пауза', next: 'Следующий шаг', again: 'Сначала', menuOpen: 'Закрыть меню', menuClosed: 'Открыть меню', more: 'Как это было', less: 'Свернуть', was: 'Было', did: 'Сделал', end: 'Итог', hintTouch: 'Посветите фонариком: ведите пальцем', formClose: 'Скрыть заявку' },
    en: { sent: 'Request sent. I’ll reply within a day.', fail: 'Couldn’t send. Message me on Telegram: @n0vacode', fill: 'Please fill in all three fields.', sending: 'Sending…', copied: 'Copied', play: 'Resume', pause: 'Pause', next: 'Next step', again: 'Start over', menuOpen: 'Close menu', menuClosed: 'Open menu', more: 'How it went', less: 'Collapse', was: 'Before', did: 'What I built', end: 'Result', hintTouch: 'Use the flashlight: drag your finger', formClose: 'Hide the form' }
  };

  const PROJECTS = [
    { id: 'yfb', phones: ['img/yfb-1.webp', 'img/yfb-2.webp', 'img/yfb-3.webp'], link: 'https://t.me/YFB_Store_bot', tags: ['Telegram Mini App', 'FastAPI', 'aiogram', 'React', 'Docker'],
      ru: { name: 'YFB Store', kind: 'Магазин одежды в Telegram', line: 'Каталог собирается сам из постов канала продавца. Корзина, СДЭК, 110 автотестов.', open: 'Открыть магазин',
        was: 'Товары в постах канала, заказы в личке, учёт в таблице.', did: 'Магазин из семи экранов внутри Telegram. Бот читает посты канала и сам делает карточки, продавец одобряет их одним нажатием.', end: 'Работает на своём сервере, бэкап каждый день приходит продавцу в личку.' },
      en: { name: 'YFB Store', kind: 'Clothing shop inside Telegram', line: 'The catalog builds itself from the seller’s channel posts. Cart, CDEK delivery, 110 automated tests.', open: 'Open the shop',
        was: 'Products in channel posts, orders in DMs, stock in a spreadsheet.', did: 'A seven-screen shop inside Telegram. The bot reads channel posts and makes product cards itself; the seller approves them with one tap.', end: 'Runs on its own server; a backup lands in the seller’s DMs every day.' } },
    { id: 'jobhunter', shot: 'img/jobhunter-cover.webp', link: 'https://github.com/TsDead/job-hunter', tags: ['Python', 'LLM · Groq', 'REST API', 'SQLite', 'Telegram'],
      ru: { name: 'AI Job-Hunter', kind: 'Умный поиск вакансий с ИИ', line: 'Бот следит за вакансиями (hh.ru + RemoteOK) и оценивает каждую нейросетью — подходит или нет.', open: 'Код на GitHub',
        was: 'Вакансии разбросаны по сайтам, половина — не по уровню или мутные.', did: 'Собирает вакансии из нескольких API, а бесплатная LLM ставит балл 0–100, находит совпадающие и недостающие навыки и красные флаги скама. Ниже порога — не присылает.', end: 'В Telegram приходят только подходящие вакансии с разбором; текущие можно листать кнопками.' },
      en: { name: 'AI Job-Hunter', kind: 'AI-powered job search', line: 'A bot that tracks jobs (hh.ru + RemoteOK) and scores each with an LLM — fit or not.', open: 'Code on GitHub',
        was: 'Jobs scattered across sites; half are off-level or sketchy.', did: 'Aggregates jobs from several APIs; a free LLM rates each 0–100, extracts matched and missing skills and scam red-flags. Below the threshold, it is not sent.', end: 'Only relevant jobs reach Telegram, each with a breakdown; current ones are browsable with buttons.' } },
    { id: 'coverletter', shot: 'img/coverletter-cover.webp', link: 'https://tsdead.github.io/ai-coverletter/', tags: ['Python', 'FastAPI', 'LLM · Groq', 'REST API'],
      ru: { name: 'AI Cover-Letter', kind: 'Генератор сопроводительных с ИИ', line: 'Вставляешь вакансию и резюме — нейросеть пишет письмо под неё, EN/RU, без выдумок.', open: 'Живое демо',
        was: 'Каждый отклик пишешь вручную по 20 минут, подгоняя под вакансию.', did: 'Веб-инструмент на FastAPI: LLM генерит письмо под вакансию из резюме, подсвечивает совпадающие навыки и вставляет нужное слово-маркер. На бесплатной модели.', end: 'Живое демо на GitHub Pages: вставил вакансию — получил готовое письмо за пару секунд.' },
      en: { name: 'AI Cover-Letter', kind: 'AI cover-letter generator', line: 'Paste a job posting and CV — the AI writes a letter tailored to it, EN/RU, no fabrication.', open: 'Live demo',
        was: 'Writing each application by hand, ~20 min, tailoring it to the role.', did: 'A FastAPI web tool: the LLM drafts a letter for the job from your CV, highlights matching skills and inserts a required marker word. Runs on a free model.', end: 'Live demo on GitHub Pages: paste a posting, get a ready letter in seconds.' } },
    { id: 'ragqa', shot: 'img/ragqa-cover.webp', link: 'https://github.com/TsDead/rag-qa', tags: ['Python', 'FastAPI', 'RAG', 'Embeddings', 'LLM · Groq'],
      ru: { name: 'RAG Q&A', kind: 'Вопросы к документу с ИИ', line: 'Загружаешь документ — ИИ отвечает по нему, строго по тексту, с указанием источника.', open: 'Код на GitHub',
        was: 'Обычный чат-бот не знает твои документы и выдумывает ответы.', did: 'Локальные эмбеддинги + поиск по смыслу + LLM: ответ строится только из документа, с цитатами. Встроенный эвал (golden-набор + LLM-судья) измеряет качество.', end: 'На демо-документе retrieval hit-rate 100%, accuracy 100%. Загрузка .txt и .pdf.' },
      en: { name: 'RAG Q&A', kind: 'AI questions over documents', line: 'Upload a document — the AI answers from it, using only the text, with sources.', open: 'Code on GitHub',
        was: 'A plain chatbot does not know your documents and makes answers up.', did: 'Local embeddings + semantic search + LLM: answers come only from the document, with citations. A built-in eval (golden set + LLM-judge) measures quality.', end: 'On the demo doc: retrieval hit-rate 100%, accuracy 100%. Supports .txt and .pdf upload.' } },
    { id: 'aiagent', shot: 'img/ai-agent.webp', link: 'https://tsdead.github.io/ai-agent/', tags: ['Python', 'FastAPI', 'AI agent · ReAct', 'Tool use', 'LLM · Groq'],
      ru: { name: 'AI Agent', kind: 'ИИ-агент с инструментами', line: 'Задаёшь вопрос — агент сам решает, какие инструменты вызвать, и показывает всю цепочку рассуждений.', open: 'Живое демо',
        was: 'Обычная модель не умеет точно считать и не знает свежих фактов — выдумывает.', did: 'ReAct-цикл на чистом Python без фреймворков: LLM рассуждает, выбирает инструмент (Википедия / калькулятор / время), читает результат и повторяет до ответа. UI показывает каждый шаг. Встроенный эвал считает и качество, и продакшн-метрики.', end: 'На golden-наборе: верный инструмент 100%, верный ответ 100%, ~2 шага и ~3s на задачу.' },
      en: { name: 'AI Agent', kind: 'AI agent with tools', line: 'Ask a question — the agent decides which tools to call and shows its whole reasoning chain.', open: 'Live demo',
        was: 'A plain model can not compute exactly and does not know fresh facts — it hallucinates.', did: 'A pure-Python ReAct loop, no frameworks: the LLM reasons, picks a tool (Wikipedia / calculator / time), reads the result and repeats until it answers. The UI shows every step. A built-in eval tracks both quality and production metrics.', end: 'On the golden set: correct tool 100%, correct answer 100%, ~2 steps and ~3s per task.' } },
    { id: 'observability', shot: 'img/observability.webp', link: 'https://github.com/TsDead/observability', tags: ['Python', 'FastAPI', 'SQLite', 'Observability', 'LLM · Groq'],
      ru: { name: 'LLM Observability', kind: 'Стоимость, latency и надёжность', line: 'Каждый вызов модели пишется в журнал — время, токены, деньги, ошибки. Дашборд превращает это в продакшн-метрики.', open: 'Код на GitHub',
        was: 'Вызов модели — чёрный ящик: непонятно, сколько он стоит, тормозит и падает ли.', did: 'Слой наблюдаемости логирует каждый вызов LLM в SQLite. Дашборд считает p50/p95 latency, error-rate, суммарную стоимость и токены по дням. Ровно тот навык, что ценят выше метрик самой модели.', end: 'p95 latency, стоимость и надёжность — по каждому вызову; дизайн в OLED-минимализме.' },
      en: { name: 'LLM Observability', kind: 'Cost, latency & reliability', line: 'Every model call is logged — latency, tokens, money, errors. The dashboard turns it into production metrics.', open: 'Code on GitHub',
        was: 'An LLM call is a black box — you can not see what it costs, how slow it is, or whether it failed.', did: 'An observability layer logs every LLM call into SQLite. The dashboard computes p50/p95 latency, error rate, total cost and tokens over time — the exact skill valued above the model’s own metrics.', end: 'p95 latency, cost and reliability per call; OLED-minimal design.' } },
    { id: 'ragqdrant', shot: 'img/rag-qdrant.webp', link: 'https://github.com/TsDead/rag-qdrant', tags: ['Python', 'FastAPI', 'Qdrant', 'Vector DB · HNSW', 'LLM · Groq'],
      ru: { name: 'RAG · Qdrant', kind: 'RAG на векторной БД', line: 'Тот же RAG, но поиск живёт в настоящей векторной БД Qdrant, а не в памяти — продакшн-стек.', open: 'Код на GitHub',
        was: 'Поиск в памяти (numpy) — это O(N), не персистится и не масштабируется.', did: 'Эмбеддинги хранятся в Qdrant с HNSW-индексом (поиск ~O(log N)), payload и фильтры. Один код работает и локально на диске (без Docker), и против боевого сервера Qdrant (docker-compose).', end: 'Ответы с цитатами и score близости; коллекция/точки видны в UI вживую.' },
      en: { name: 'RAG · Qdrant', kind: 'RAG on a vector database', line: 'The same RAG, but search lives in a real vector DB (Qdrant) instead of memory — a production stack.', open: 'Code on GitHub',
        was: 'In-memory (numpy) search is O(N), non-persistent and does not scale.', did: 'Embeddings live in Qdrant with an HNSW index (~O(log N) search), payloads and filters. One codebase runs both locally on disk (no Docker) and against a real Qdrant server (docker-compose).', end: 'Answers with citations and similarity scores; collection/points shown live in the UI.' } },
    { id: 'mcprag', shot: 'img/mcprag-cover.webp', link: 'https://github.com/TsDead/mcp-rag', tags: ['Python', 'MCP', 'Qdrant', 'Tool server', 'stdio'],
      ru: { name: 'MCP · RAG', kind: 'MCP-сервер с инструментами', line: 'Сервер по протоколу MCP отдаёт инструменты поиска по базе знаний — их вызывает любой клиент (Claude Desktop/Code).', open: 'Код на GitHub',
        was: 'Обычно инструменты зашиты в одно приложение и никуда не переиспользуются.', did: 'MCP-сервер (официальный SDK) поверх Qdrant-базы: search_docs (HNSW-поиск), ingest_text, kb_info + ресурс. Транспорт stdio; сервер только даёт данные, рассуждает модель клиента. Тест-клиент доказывает работу без клиент-приложения.', end: 'Инструменты подключаются к Claude Desktop/Code одной строкой — редкий навык на рынке.' },
      en: { name: 'MCP · RAG', kind: 'MCP tool server', line: 'A Model Context Protocol server exposes knowledge-base search as tools any client (Claude Desktop/Code) can call.', open: 'Code on GitHub',
        was: 'Tools are usually hard-wired into a single app and never reused.', did: 'An MCP server (official SDK) over a Qdrant KB: search_docs (HNSW), ingest_text, kb_info + a resource. stdio transport; the server only provides data, the client model reasons. A test client proves it works with no client app.', end: 'Tools plug into Claude Desktop/Code in one line — a rare skill on the market.' } },
    { id: 'holo', shot: 'img/holo.webp', link: 'https://holo.galoba.ru', tags: ['WordPress', 'Elementor', 'JavaScript'],
      ru: { name: 'Кумиры Северной Пальмиры', kind: 'Виртуальная выставка, Петербург', line: '36 голограмм 2001 года. Портреты поворачиваются за курсором, как настоящие.', open: 'holo.galoba.ru',
        was: 'Коллекцию на стеклянных пластинах можно было увидеть только вживую.', did: 'Шоурум на бесплатном Elementor. Функции Elementor Pro написал своим JavaScript.', end: 'Сайт запущен, через форму приходят запросы на закрытый показ.' },
      en: { name: 'Idols of the Northern Palmyra', kind: 'Virtual exhibition, St. Petersburg', line: '36 holograms from 2001. Portraits turn after your cursor, like the real thing.', open: 'holo.galoba.ru',
        was: 'The glass-plate collection could only be seen in person.', did: 'A showroom on free Elementor. Elementor Pro features rewritten in my own JavaScript.', end: 'The site is live; private viewing requests come in through its form.' } },
    { id: 'barbot', shot: 'img/barbot.webp', tags: ['aiogram 3', 'Google Sheets'],
      ru: { name: 'BarBot', kind: 'Бот для записи в барбершоп', line: 'Услуга, мастер, время. Запись сразу в Google Sheets.',
        was: 'Запись звонками и в переписке, расписание путается.', did: 'Бот с собственным календарём без библиотек и админкой прямо в Telegram.', end: 'Продаю готовым: 3 500 ₽ под ключ.' },
      en: { name: 'BarBot', kind: 'Barbershop booking bot', line: 'Service, barber, time. The booking goes straight into Google Sheets.',
        was: 'Bookings by phone and chat, a tangled schedule.', did: 'A bot with its own library-free calendar and an admin panel right in Telegram.', end: 'Sold ready-made: 3,500 ₽ turnkey.' } },
    { id: 'remont', shot: 'img/remont.webp', tags: ['HTML', 'CSS', 'JS'],
      ru: { name: 'Ремонт квартир', kind: 'Лендинг с калькулятором', line: 'Клиент считает цену ремонта до звонка.',
        was: 'Бригаде нужен был сайт, где стоимость видна сразу.', did: 'Калькулятор цены за м², фото объектов, две языковые версии, форма с маской телефона.', end: 'Заявки приходят от людей, которые уже знают бюджет.' },
      en: { name: 'Apartment renovation', kind: 'Landing page with a calculator', line: 'Clients work out the price before calling.',
        was: 'The crew needed a site that shows the cost right away.', did: 'Price-per-m² calculator, project photos, two languages, a form with a phone mask.', end: 'Requests come from people who already know their budget.' } },
    { id: 'ai', shot: 'img/ai-gen.webp', tags: ['Python', 'AI'],
      ru: { name: 'AI-генератор карточек', kind: 'Для Wildberries и Ozon', line: 'Карточка товара за 5 секунд вместо часа.',
        was: 'На одну карточку уходит около часа ручной работы.', did: 'Программа пишет название, SEO-описание, характеристики, ключи и ответы на отзывы.', end: 'Продаётся лицензией за 15 000 ₽.' },
      en: { name: 'AI card generator', kind: 'For Wildberries and Ozon', line: 'A product card in 5 seconds instead of an hour.',
        was: 'One card takes about an hour of manual work.', did: 'The app writes the title, SEO description, specs, keywords and replies to reviews.', end: 'Sold as a 15,000 ₽ licence.' } },
    { id: 'duallix', shot: 'img/duallix.webp', link: 'https://tsdead.github.io/duallix/', tags: ['HTML', 'CSS', 'JS'],
      ru: { name: 'Duallix', kind: 'Презентация своей студии', line: 'Одна ссылка вместо PDF с коммерческим предложением.', open: 'tsdead.github.io/duallix',
        was: 'Клиентам приходилось объяснять в переписке, чем бот на заказ лучше конструктора.', did: 'Страница с живым макетом магазина и сравнением с конструкторами.', end: 'Отправляю её вместо КП.' },
      en: { name: 'Duallix', kind: 'Presentation for my studio', line: 'One link instead of a PDF proposal.', open: 'tsdead.github.io/duallix',
        was: 'Clients had to be told in chat why a custom bot beats a builder.', did: 'A page with a live shop mockup and a comparison with builders.', end: 'I send it instead of a proposal.' } }
  ];

  const PRICES = [
    { v: 3500, from: true, ru: ['Бот для записи', '1–3 дня', 'Готовый бот, настрою под ваш бизнес'], en: ['Booking bot', '1–3 days', 'Ready-made bot set up for your business'] },
    { v: 15000, from: true, ru: ['Бот под задачу', 'от 5 дней', 'Заявки, оплаты, интеграции с таблицами и CRM'], en: ['Custom bot', 'from 5 days', 'Requests, payments, spreadsheet and CRM integrations'] },
    { v: 15000, from: true, ru: ['Магазин в Telegram', 'от 1 недели', 'Как YFB Store: каталог, корзина, доставка'], en: ['Shop inside Telegram', 'from 1 week', 'Like YFB Store: catalog, cart, delivery'] },
    { v: 5000, from: true, ru: ['Лендинг', '3–5 дней', 'Одна страница с формой заявки'], en: ['Landing page', '3–5 days', 'One page with a request form'] },
    { v: 10000, from: true, ru: ['Сложный лендинг', '5–10 дней', 'Калькулятор, анимация, два языка'], en: ['Complex landing', '5–10 days', 'Calculator, animation, two languages'] },
    { v: 15000, from: false, ru: ['AI-генератор карточек', 'сразу', 'Готовая программа, разовая оплата'], en: ['AI card generator', 'right away', 'Ready app, one-time payment'] }
  ];

  // язык: сохранённый выбор, иначе язык браузера (окно выбора языка убрано)
  const savedLang = store.get('lang');
  let lang = savedLang ? (savedLang === 'en' ? 'en' : 'ru') : (/^en/i.test(navigator.language || '') ? 'en' : 'ru');
  const RU = {};
  const nodes = { text: [...document.querySelectorAll('[data-i18n]')], aria: [...document.querySelectorAll('[data-i18n-aria]')] };
  nodes.text.forEach(el => { RU[el.dataset.i18n] = el.innerHTML; });
  nodes.aria.forEach(el => { RU[el.dataset.i18nAria] = el.getAttribute('aria-label'); });
  const META = PAGE === 'ai' ? 'ai.meta' : 'meta';
  RU[META + '.title'] = document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  RU[META + '.desc'] = metaDesc.content;
  const t = key => (lang === 'en' ? (EN[key] ?? RU[key]) : RU[key]);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* подзаголовок «печатается» по токенам, как ответ LLM */
  function streamLine(el, text) {
    text = String(text);
    if (reduceMotion.matches) { el.textContent = text; return; }
    const parts = text.split(/(\s+)/);
    el.innerHTML = parts.map(p => /^\s+$/.test(p) ? p : `<w>${esc(p)}</w>`).join('') + '<span class="caret" aria-hidden="true"></span>';
    const ws = [...el.querySelectorAll('w')];
    let i = 0;
    (function tick() {
      if (i < ws.length) { ws[i].classList.add('on'); i++; setTimeout(tick, 42); }
      else { const c = el.querySelector('.caret'); if (c) setTimeout(() => c.classList.add('done'), 2200); }
    })();
  }

  function applyLang() {
    document.documentElement.lang = lang;
    nodes.text.forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    const heroLine = document.querySelector('.hero__line'); if (heroLine) streamLine(heroLine, heroLine.textContent);
    nodes.aria.forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    document.title = t(META + '.title');
    metaDesc.content = t(META + '.desc');
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    syncBurger();
    nameFx.split();
    work.render(false);
    game.hint();
    price.build();
    demo.relang();
    chat.relang();
    calc.render();
  }
  document.querySelectorAll('.lang button').forEach(btn => btn.addEventListener('click', () => {
    if (btn.dataset.lang === lang) return;
    lang = btn.dataset.lang; store.set('lang', lang); applyLang();
  }));

  /* ---------------- menu ---------------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  function syncBurger() {
    burger.setAttribute('aria-label', UI[lang][burger.getAttribute('aria-expanded') === 'true' ? 'menuOpen' : 'menuClosed']);
  }
  function setMenu(open, focusBurger) {
    burger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    syncBurger();
    if (open) setTimeout(() => nav.querySelector('a').focus(), 40);
    else if (focusBurger) burger.focus();
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a') && mobileMq.matches) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (!nav.classList.contains('is-open')) return;
    if (e.key === 'Escape') setMenu(false, true);
    if (e.key === 'Tab') {
      const items = [burger, ...nav.querySelectorAll('a')];
      const i = items.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
      else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
    }
  });
  mobileMq.addEventListener('change', () => { if (!mobileMq.matches) setMenu(false); work.place(); });

  /* ---------------- name: letters react to the pointer ---------------- */
  const nameFx = (() => {
    const el = document.getElementById('name');
    const hero = document.querySelector('.hero');
    let chars = [], raf = 0, px = -9999, py = -9999;
    function split() {
      const text = el.textContent;
      el.setAttribute('aria-label', text);
      // каждое слово — неразрывный блок (буквы не рвутся), перенос только между словами
      el.innerHTML = text.split(' ').map(w =>
        `<span class="word">${[...w].map(c => `<span class="ch" aria-hidden="true">${esc(c)}</span>`).join('')}</span>`
      ).join(' ');
      chars = [...el.querySelectorAll('.ch')];
      if (!reduceMotion.matches) wave();
    }
    function paint() {
      raf = 0;
      chars.forEach(ch => {
        const r = ch.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const f = Math.max(0, 1 - d / 260);
        ch.style.setProperty('--w', Math.round(800 - f * 580));
        ch.style.setProperty('--h', f.toFixed(2));
      });
    }
    function move(e) { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(paint); }
    function reset() { px = py = -9999; if (!raf) raf = requestAnimationFrame(paint); }
    function wave() {
      chars.forEach((ch, i) => {
        setTimeout(() => { ch.style.setProperty('--w', 220); ch.style.setProperty('--h', 1); }, 250 + i * 90);
        setTimeout(() => { ch.style.setProperty('--w', 800); ch.style.setProperty('--h', 0); }, 650 + i * 90);
      });
    }
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerdown', move);
    hero.addEventListener('pointerleave', reset);
    hero.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') setTimeout(reset, 500); });
    return { split };
  })();

  /* ---------------- work ---------------- */
  const work = (() => {
    const list = document.getElementById('plist');
    const stage = document.getElementById('stage');
    if (!list || !stage) return { render() {}, place() {}, select() {}, show() {} };
    const body = stage.parentElement;              // .work__body
    let active = 0, hoverTimer = 0, activeCat = PAGE === 'ai' ? 'ai' : 'client', hoverLockUntil = 0;

    // категории кейсов + порядок (AI первыми)
    const CAT = { aiagent:'ai', mcprag:'ai', ragqdrant:'ai', observability:'ai', ragqa:'ai',
                  coverletter:'ai', jobhunter:'ai', yfb:'bots', barbot:'bots',
                  holo:'web', remont:'web', ai:'web', duallix:'web' };
    const ORDER = ['aiagent','mcprag','ragqdrant','observability','ragqa','coverletter','jobhunter',
                   'yfb','barbot','holo','remont','duallix'];   // ai-генератор карточек — в закрытых кейсах, с главной убран
    const TABS = [{ k:'ai', ru:'AI', en:'AI' }, { k:'bots', ru:'Боты', en:'Bots' },
                  { k:'web', ru:'Веб', en:'Web' }, { k:'all', ru:'Все', en:'All' }];
    const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
    const ordered = ORDER.map(id => byId[id]).filter(Boolean);
    const viewOf = () => activeCat === 'all' ? ordered
      : activeCat === 'client' ? ordered.filter(p => CAT[p.id] !== 'ai')
      : ordered.filter(p => CAT[p.id] === activeCat);
    let view = viewOf();

    // панель фильтра над списком
    const filter = document.createElement('div');
    filter.className = 'pfilter';
    filter.setAttribute('role', 'tablist');
    // вкладки больше не показываем: на главной только клиентские кейсы, AI — на ai.html
    function renderFilter() {
      const total = ordered.length;
      const count = k => k === 'all' ? total : ordered.filter(p => CAT[p.id] === k).length;
      filter.innerHTML = TABS.map(tb =>
        `<button type="button" class="ptab${tb.k === activeCat ? ' is-on' : ''}" role="tab"
           aria-selected="${tb.k === activeCat}" data-cat="${tb.k}">${tb[lang]}<i>${count(tb.k)}</i></button>`
      ).join('');
    }
    filter.addEventListener('click', e => {
      const b = e.target.closest('.ptab'); if (!b) return;
      if (b.dataset.cat === activeCat) return;
      activeCat = b.dataset.cat; view = viewOf(); active = 0;
      renderFilter(); renderList(); renderStage(true); place();
    });

    function media(p) {
      const s = p[lang];
      const cover = (small) => `<div class="cover"><b>${esc(s.name)}</b>${small ? '' : `<span>${esc(s.kind)}</span>`}</div>`;
      // у обложек есть лёгкая версия -640.webp: телефон грузит её, компьютер — полную
      const img = (src, responsive) => {
        const set = responsive ? ` srcset="${src.replace(/\.webp$/, '-640.webp')} 640w, ${src} 1200w" sizes="(max-width: 880px) 92vw, 55vw"` : '';
        return `<img src="${src}"${set} alt="" loading="lazy" decoding="async" onerror="this.remove()" style="position:absolute;inset:0;z-index:1">`;
      };
      if (p.phones) return `<div class="fan">${p.phones.map(src => `<figure>${cover(true)}${img(src)}</figure>`).join('')}</div>`;
      return `${cover(false)}${img(p.shot, true)}`;
    }
    function renderList() {
      list.innerHTML = view.map((p, i) => `
        <div class="pitem"><button type="button" class="pitem__btn" id="pb-${p.id}" aria-controls="stage" aria-expanded="${i === active}" data-i="${i}">
          <span class="pitem__name">${esc(p[lang].name)}</span><span class="pitem__kind">${esc(p[lang].kind)}</span>
        </button></div>`).join('');
    }
    function renderStage(animate) {
      const p = view[active], s = p[lang], u = UI[lang];
      stage.setAttribute('aria-labelledby', 'pb-' + p.id);
      stage.innerHTML = `
        <div class="stage__media">${media(p)}</div>
        <div class="stage__info">
          <p class="stage__line">${esc(s.line)}</p>
          ${PAGE === 'ai' ? `<ul class="tags">${p.tags.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          <div class="stage__actions">
            <button type="button" class="more" aria-expanded="false" aria-controls="det-${p.id}"><i aria-hidden="true"></i><span>${u.more}</span></button>
            ${p.link ? `<a class="link" href="${p.link}" target="_blank" rel="noopener">${esc(s.open)}</a>` : ''}
          </div>
          <div class="details" id="det-${p.id}"><dl>
            <div><dt>${u.was}</dt><dd>${esc(s.was)}</dd></div>
            <div><dt>${u.did}</dt><dd>${esc(s.did)}</dd></div>
            <div><dt>${u.end}</dt><dd>${esc(s.end)}</dd></div>
          </dl></div>
        </div>`;
      if (animate && !reduceMotion.matches) { stage.classList.remove('is-in'); void stage.offsetWidth; stage.classList.add('is-in'); }
    }
    function place() {
      if (mobileMq.matches) list.children[active].appendChild(stage);
      else if (stage.parentElement !== body) body.appendChild(stage);
    }
    function set(i, { scroll = false } = {}) {
      if (i === active) return;
      active = i;
      list.querySelectorAll('.pitem__btn').forEach((b, j) => b.setAttribute('aria-expanded', String(j === i)));
      renderStage(true);
      place();
      if (scroll && mobileMq.matches) {
        const b = list.children[i].firstElementChild;
        requestAnimationFrame(() => b.scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'auto' : 'smooth' }));
      }
    }
    list.addEventListener('click', e => { const b = e.target.closest('.pitem__btn'); if (b) set(+b.dataset.i, { scroll: true }); });
    list.addEventListener('focusin', e => { const b = e.target.closest('.pitem__btn'); if (b && !mobileMq.matches) set(+b.dataset.i); });
    list.addEventListener('pointerover', e => {
      if (!finePointer.matches || mobileMq.matches || Date.now() < hoverLockUntil) return;
      const b = e.target.closest('.pitem__btn'); if (!b) return;
      clearTimeout(hoverTimer); hoverTimer = setTimeout(() => set(+b.dataset.i), 90);
    });
    list.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
    stage.addEventListener('click', e => {
      const m = e.target.closest('.more'); if (!m) return;
      const open = m.getAttribute('aria-expanded') !== 'true';
      m.setAttribute('aria-expanded', String(open));
      m.querySelector('span').textContent = UI[lang][open ? 'less' : 'more'];
      stage.querySelector('.details').classList.toggle('is-open', open);
    });
    return { render(anim) { view = viewOf(); if (active >= view.length) active = 0; renderFilter(); renderList(); renderStage(anim); place(); }, place,
      select(id) { const i = view.findIndex(p => p.id === id); if (i < 0) return; hoverLockUntil = Date.now() + 1500; clearTimeout(hoverTimer); set(i); },   // пока страница едет к кейсу, наведение не перебивает выбор
      show(k) { if (!TABS.some(tb => tb.k === k)) return; activeCat = k; view = viewOf(); active = 0; renderFilter(); renderList(); renderStage(true); place(); } };
  })();

  /* ---------------- game: flashlight ---------------- */
  const game = (() => {
    const box = document.getElementById('gameDark');
    if (!box) return { hint() {} };   // блок игры удалён — модуль отключён
    const scene = box.querySelector('.game__scene');
    const hintEl = document.getElementById('gameHint');
    let tx = 0, ty = 0, cx = 0, cy = 0, touched = false, visible = false, raf = 0, t0 = performance.now();
    const radius = () => (window.innerWidth < 600 ? 150 : 210);
    function setVars(x, y) { scene.style.setProperty('--fx', x + 'px'); scene.style.setProperty('--fy', y + 'px'); }
    function frame(now) {
      raf = 0;
      if (!visible) return;
      const w = box.clientWidth, h = box.clientHeight;
      if (!touched) { const k = (now - t0) / 1000; tx = w * (0.5 + 0.28 * Math.sin(k * 0.55)); ty = h * (0.42 + 0.18 * Math.sin(k * 0.9 + 1)); }
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
      setVars(cx, cy);
      raf = requestAnimationFrame(frame);
    }
    function point(e) {
      const r = box.getBoundingClientRect();
      tx = e.clientX - r.left; ty = e.clientY - r.top;
      if (!touched) { touched = true; hintEl.classList.add('is-gone'); }
      if (reduceMotion.matches) setVars(tx, ty);
    }
    box.addEventListener('pointermove', point);
    box.addEventListener('pointerdown', point);
    function init() {
      scene.style.setProperty('--r', (reduceMotion.matches ? radius() * 2 : radius()) + 'px');
      cx = tx = box.clientWidth / 2; cy = ty = box.clientHeight * 0.45; setVars(cx, cy);
    }
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduceMotion.matches && !raf) raf = requestAnimationFrame(frame);
    }).observe(box);
    window.addEventListener('resize', init);
    init();
    return { hint() { hintEl.textContent = finePointer.matches ? t('game.hint') : UI[lang].hintTouch; } };
  })();

  /* ---------------- price picker ---------------- */
  const price = (() => {
    const pick = document.getElementById('pricePick');
    if (!pick) return { build() {} };   // блока цен нет — услуги и цены в карточках
    const val = document.getElementById('priceVal');
    const fromEl = document.getElementById('priceFrom');
    const time = document.getElementById('priceTime');
    const note = document.getElementById('priceNote');
    let cur = 0, shown = PRICES[0].v, anim = 0;
    const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
    function show(i, animate) {
      cur = i;
      const p = PRICES[i], s = p[lang];
      pick.querySelectorAll('.chip').forEach((c, j) => { c.setAttribute('aria-checked', String(j === i)); c.tabIndex = j === i ? 0 : -1; });
      fromEl.style.visibility = p.from ? 'visible' : 'hidden';
      time.textContent = s[1]; note.textContent = s[2];
      cancelAnimationFrame(anim);
      if (!animate || reduceMotion.matches) { shown = p.v; val.textContent = fmt(p.v); return; }
      const a = shown, b = p.v, st = performance.now();
      const step = now => {
        const k = Math.min(1, (now - st) / 550), e = 1 - Math.pow(1 - k, 3);
        shown = a + (b - a) * e; val.textContent = fmt(Math.round(shown / 100) * 100);
        if (k < 1) anim = requestAnimationFrame(step); else { shown = b; val.textContent = fmt(b); }
      };
      anim = requestAnimationFrame(step);
    }
    function build() {
      pick.innerHTML = PRICES.map((p, i) => `<button type="button" class="chip" role="radio" data-i="${i}">${esc(p[lang][0])}</button>`).join('');
      show(cur, false);
    }
    pick.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) show(+c.dataset.i, true); });
    pick.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = (cur + d + PRICES.length) % PRICES.length;
      show(n, true); pick.children[n].focus();
    });
    return { build };
  })();

  /* ---------------- copy + toast ---------------- */
  const toast = document.getElementById('toast');
  let toastT = 0;
  function say(msg) { toast.textContent = msg; toast.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('is-on'), 1800); }
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const v = b.dataset.copy;
    try { await navigator.clipboard.writeText(v); say(UI[lang].copied + ': ' + v); }
    catch (e) { window.location.href = v.startsWith('+') ? 'tel:' + v : 'mailto:' + v; }
  }));

  /* ---------------- service card → example case ---------------- */
  document.querySelectorAll('.svc__ex').forEach(b => b.addEventListener('click', () => {
    work.select(b.dataset.case);
    document.getElementById('work').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }));

  /* ---------------- reveal on scroll ---------------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-shown'); io.unobserve(e.target); } }), { threshold: 0.2 });
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
  }

  /* ---------------- hero demo ---------------- */
  const ICONS = {
    hoodie: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M36 17c4-6 24-6 28 0l18 10 12 31-12 5-6-16v43H24V47l-6 16-12-5 12-31z" fill="#3A332D"/><path d="M38 18c2 12 22 12 24 0" fill="none" stroke="#C9A25B" stroke-width="3"/><path d="M44 34v12M56 34v12" stroke="#C9A25B" stroke-width="2.5" stroke-linecap="round"/><rect x="36" y="62" width="28" height="12" rx="3" fill="#2C2622"/></svg>',
    sleeve: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M37 15c5 6 21 6 26 0l21 11 8 60-12 2-6-44v46H26V44l-6 44-12-2 8-60z" fill="#EDE7DD"/><path d="M37 15c5 6 21 6 26 0" fill="none" stroke="#B9AE9E" stroke-width="3"/></svg>',
    shoe: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 70l3-22c10-1 19-7 26-14l10 7c10 9 24 15 40 17 6 1 8 6 8 12v6H8z" fill="#E9E4DA"/><path d="M8 72h88v7H8z" fill="#3A332D"/><path d="M40 46l6-4M46 51l6-4M52 55l6-4" stroke="#C9A25B" stroke-width="3" stroke-linecap="round"/></svg>',
    cap: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M16 62c0-22 14-34 34-34s34 12 34 34z" fill="#6E4F2E"/><path d="M50 62h44c-2 7-12 10-26 9-8 0-14-3-18-9z" fill="#57401F"/><circle cx="50" cy="29" r="3" fill="#C9A25B"/><path d="M40 48h14" stroke="#C9A25B" stroke-width="3" stroke-linecap="round"/></svg>'
  };
  const TILE_BG = { hoodie: '#D9CDBA', sleeve: '#C8BBA7', shoe: '#CFC9BF', cap: '#E2D6C4' };

  const DEMO = {
    ru: {
      hi: 'Привет! Это YFB Store. Каталог, размеры и&nbsp;доставка прямо здесь.',
      open: 'Открыть магазин',
      catalog: 'Каталог', fresh: 'новинки из канала',
      chips: ['Все', 'Худи', 'Обувь', 'Кепки'],
      items: [['hoodie', 'Худи оверсайз «Смог»', '5 990 ₽'], ['sleeve', 'Лонгслив базовый', '3 490 ₽'], ['shoe', 'Кроссовки Runner', '9 990 ₽'], ['cap', 'Кепка с вышивкой', '1 990 ₽']],
      size: 'Размер', add: 'В корзину', added: 'В корзине',
      cart: 'Корзина', sizeM: 'размер M', total: 'Итого', hint: 'Доставку выберете на следующем шаге', checkout: 'Оформить заказ',
      form: 'Оформление', name: 'Имя', phone: 'Телефон', ship: 'Доставка', point: 'Пункт выдачи',
      cdek: ['СДЭК', 'пункт выдачи, 2–4 дня'], ya: ['Яндекс Доставка', 'курьер, завтра'],
      vName: 'Анна', vPhone: '+7 921 555-14-07', vPoint: 'Невский пр., 28',
      confirm: 'Подтвердить заказ',
      done: '<b>Заказ №1042 принят.</b> Худи «Смог», размер M, 5 990 ₽. СДЭК, пункт выдачи на&nbsp;Невском, 28. Трек-номер пришлю, как только посылка уедет.',
      note: 'Так выглядит YFB Store, живой магазин в Telegram',
      noteEnd: 'Заказ оформлен за полминуты. Сейчас начнём заново'
    },
    en: {
      hi: 'Hi! This is YFB Store. Catalog, sizes and delivery, all right here.',
      open: 'Open the shop',
      catalog: 'Catalog', fresh: 'new from the channel',
      chips: ['All', 'Hoodies', 'Shoes', 'Caps'],
      items: [['hoodie', 'Oversized hoodie “Smog”', '5 990 ₽'], ['sleeve', 'Basic longsleeve', '3 490 ₽'], ['shoe', 'Runner sneakers', '9 990 ₽'], ['cap', 'Embroidered cap', '1 990 ₽']],
      size: 'Size', add: 'Add to cart', added: 'In cart',
      cart: 'Cart', sizeM: 'size M', total: 'Total', hint: 'You’ll choose delivery on the next step', checkout: 'Check out',
      form: 'Checkout', name: 'Name', phone: 'Phone', ship: 'Delivery', point: 'Pickup point',
      cdek: ['CDEK', 'pickup point, 2–4 days'], ya: ['Yandex Delivery', 'courier, tomorrow'],
      vName: 'Anna', vPhone: '+7 921 555-14-07', vPoint: '28 Nevsky Ave',
      confirm: 'Confirm order',
      done: '<b>Order #1042 received.</b> “Smog” hoodie, size M, 5 990 ₽. CDEK pickup point at 28 Nevsky Ave. I’ll send the tracking number as soon as the parcel ships.',
      note: 'This is YFB Store, a live shop inside Telegram',
      noteEnd: 'Order placed in half a minute. Starting over'
    }
  };

  const demo = (() => {
    const tg = document.getElementById('tg');
    if (!tg) return { start() {}, relang() {} };
    const screen = document.getElementById('tgScreen');
    const tapEl = document.getElementById('tgTap');
    const badge = document.getElementById('tgBadge');
    const toggle = document.getElementById('demoToggle');
    const note = document.getElementById('demoNote');
    const ABORT = Symbol('abort');
    let manual = reduceMotion.matches;   // reduced motion: steps only on click
    let userPaused = false, hidden = false, offscreen = false;
    let run = 0, stepIndex = 0, busy = false;
    const L = () => DEMO[lang];
    const paused = () => userPaused || hidden || offscreen;

    /* --- views --- */
    const views = {
      chat(done) {
        const s = L();
        return `<div class="view chat">
          <div class="bubble bubble--me">/start<small>14:31</small></div>
          <div class="bubble">${s.hi}<small>14:31</small></div>
          ${done ? `<div class="bubble is-new">${s.done}<small>14:32</small></div>`
                 : `<div class="chat__open" data-t="open">${s.open}</div>`}
        </div>`;
      },
      catalog() {
        const s = L();
        return `<div class="view app">
          <div class="app__bar"><h5>${s.catalog}</h5><span>${s.fresh}</span></div>
          <div class="chips">${s.chips.map((c, i) => `<span class="${i === 0 ? 'on' : ''}">${c}</span>`).join('')}</div>
          <div class="grid">${s.items.map(([k, n, p], i) => `
            <div class="item" ${i === 0 ? 'data-t="item"' : ''}><div class="item__pic" style="background:${TILE_BG[k]}">${ICONS[k]}</div><p>${n}</p><b>${p}</b></div>`).join('')}
          </div>
        </div>`;
      },
      product() {
        const s = L(), [, n, p] = s.items[0];
        return `<div class="view app">
          <div class="app__bar"><h5>YFB</h5><span>${s.fresh}</span></div>
          <div class="product__pic">${ICONS.hoodie}</div>
          <div class="product__body"><h6>${n}</h6><div class="price">${p}</div>
            <div class="sizes">${['S', 'M', 'L', 'XL'].map(z => `<span data-t="size-${z}">${z}</span>`).join('')}</div>
          </div>
          <div class="app__cta is-muted" data-t="add">${s.add}</div>
        </div>`;
      },
      cart() {
        const s = L(), [, n, p] = s.items[0];
        return `<div class="view app">
          <div class="app__bar"><h5>${s.cart}</h5><span>1</span></div>
          <div class="cart-row"><div class="item__pic">${ICONS.hoodie}</div><p>${n}<br><span>${s.sizeM}</span></p></div>
          <div class="sum"><span>${s.total}</span><b>${p}</b></div>
          <p class="app__hint">${s.hint}</p>
          <div class="app__cta" data-t="checkout">${s.checkout}</div>
        </div>`;
      },
      checkout() {
        const s = L();
        return `<div class="view app">
          <div class="app__bar"><h5>${s.form}</h5><span>5 990 ₽</span></div>
          <div class="field"><label>${s.name}</label><div data-t="f-name"></div></div>
          <div class="field"><label>${s.phone}</label><div data-t="f-phone"></div></div>
          <div class="field"><label>${s.ship}</label></div>
          <div class="ship" style="margin-top:-2px"><span data-t="cdek">${s.cdek[0]}<small>${s.cdek[1]}</small></span><span>${s.ya[0]}<small>${s.ya[1]}</small></span></div>
          <div class="field"><label>${s.point}</label><div data-t="f-point"></div></div>
          <div class="app__cta" data-t="confirm">${s.confirm}</div>
        </div>`;
      }
    };

    function show(name, arg, from = 'right') {
      const old = screen.firstElementChild;
      const wrap = document.createElement('div');
      wrap.innerHTML = views[name](arg).trim();
      const v = wrap.firstElementChild;
      const animate = !manual && old;
      if (animate) v.classList.add(from === 'up' ? 'is-up' : 'is-enter');
      screen.appendChild(v);
      tg.classList.toggle('is-app', name !== 'chat');
      if (animate) {
        v.getBoundingClientRect();
        v.classList.remove('is-enter', 'is-up');
        old.classList.add('is-leave');
        setTimeout(() => old.remove(), 400);
      } else if (old) {
        old.remove();
      }
      return v;
    }
    const $ = key => screen.lastElementChild.querySelector(`[data-t="${key}"]`);

    /* --- timing helpers (pausable, abortable) --- */
    function wait(ms, id) {
      if (manual) return Promise.resolve();
      return new Promise((resolve, reject) => {
        let left = ms;
        const tick = () => {
          if (id !== run) return reject(ABORT);
          if (!paused()) left -= 50;
          if (left <= 0) resolve(); else setTimeout(tick, 50);
        };
        setTimeout(tick, 50);
      });
    }
    async function tap(el, id) {
      if (manual || !el) return;
      const r = el.getBoundingClientRect(), base = tg.getBoundingClientRect();
      tapEl.style.translate = `${r.left - base.left + r.width / 2}px ${r.top - base.top + r.height / 2}px`;
      tapEl.style.opacity = '1';
      await wait(520, id);
      tapEl.classList.remove('is-press'); void tapEl.offsetWidth; tapEl.classList.add('is-press');
      await wait(260, id);
    }
    async function type(el, text, id) {
      if (manual) { el.textContent = text; return; }
      el.classList.add('is-typing');
      for (let i = 1; i <= text.length; i++) { el.textContent = text.slice(0, i); await wait(70, id); }
      el.classList.remove('is-typing');
    }
    function setBadge(n) { badge.textContent = n; badge.classList.toggle('is-on', n > 0); }

    /* --- the story, one visible change per step --- */
    const steps = [
      async id => { await tap($('open'), id); show('catalog', null, 'up'); },
      async id => { await tap($('item'), id); show('product'); },
      async id => {
        const m = $('size-M'); await tap(m, id); m.classList.add('on');
        const add = $('add'); add.classList.remove('is-muted'); await wait(350, id);
        await tap(add, id); add.textContent = L().added; add.classList.add('is-done'); setBadge(1);
      },
      async id => { await tap(tg.querySelector('.tg__cart'), id); show('cart'); },
      async id => { await tap($('checkout'), id); show('checkout'); },
      async id => {
        const s = L();
        await tap($('f-name'), id); await type($('f-name'), s.vName, id);
        await wait(200, id); await type($('f-phone'), s.vPhone, id);
        await wait(250, id); const c = $('cdek'); await tap(c, id); c.classList.add('on');
        await wait(200, id); await tap($('f-point'), id); await type($('f-point'), s.vPoint, id);
      },
      async id => {
        const c = $('confirm'); await tap(c, id); c.classList.add('is-done');
        await wait(450, id);
        tapEl.style.opacity = '0';
        setBadge(0);
        show('chat', true);
        note.textContent = DEMO[lang].noteEnd;
      }
    ];
    const pauses = [1500, 1300, 1100, 1100, 1100, 700, 700];

    function reset() {
      run++;
      stepIndex = 0;
      busy = false;
      screen.innerHTML = '';
      tapEl.style.opacity = '0';
      setBadge(0);
      show('chat', false);
      note.textContent = DEMO[lang].note;
      setToggleLabel();
    }

    async function autoplay() {
      const id = run;
      try {
        while (id === run) {
          for (let i = 0; i < steps.length; i++) { await wait(pauses[i], id); await steps[i](id); }
          await wait(4800, id);
          reset();
          return autoplay();
        }
      } catch (e) { if (e !== ABORT) throw e; }
    }

    async function manualStep() {
      if (busy) return;
      if (stepIndex >= steps.length) { reset(); return; }
      busy = true;
      await steps[stepIndex](run);
      stepIndex++;
      busy = false;
      setToggleLabel();
    }

    function setToggleLabel() {
      if (manual) toggle.textContent = stepIndex >= steps.length ? UI[lang].again : UI[lang].next;
      else toggle.textContent = userPaused ? UI[lang].play : UI[lang].pause;
      toggle.setAttribute('aria-pressed', manual ? 'false' : String(userPaused));
      if (manual) toggle.removeAttribute('aria-pressed');
    }

    toggle.addEventListener('click', () => {
      if (manual) { manualStep(); return; }
      userPaused = !userPaused;
      setToggleLabel();
    });

    document.addEventListener('visibilitychange', () => { hidden = document.hidden; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { offscreen = !e.isIntersecting; }, { threshold: 0.15 }).observe(tg);
    }
    reduceMotion.addEventListener('change', () => { manual = reduceMotion.matches; start(); });

    function start() { reset(); if (!manual) autoplay(); }

    return {
      start,
      relang() { start(); }
    };
  })();


  /* ---------------- ночной чат на первом экране ---------------- */
  const chat = (() => {
    const log = document.getElementById('chatLog');
    if (!log) return { relang() {} };
    const items = [...log.children], replay = document.getElementById('chatReplay'), note = document.getElementById('chatNote');
    const NOTE = { ru: ['Клиент пишет ночью…', 'Менеджер спит. Заявка не потерялась.'], en: ['A customer writes at night…', 'The manager is asleep. The request isn’t lost.'] };
    let playing = false, done = false;
    const wait = ms => new Promise(r => setTimeout(r, reduceMotion.matches ? 0 : ms));
    async function play() {
      if (playing) return; playing = true; replay.disabled = true; done = false;
      items.forEach(i => i.classList.remove('on')); note.textContent = NOTE[lang][0];
      for (const [i, el] of items.entries()) { await wait(i ? 900 : 300); el.classList.add('on'); }
      done = true; note.textContent = NOTE[lang][1];
      playing = false; replay.disabled = false;
    }
    replay.addEventListener('click', play);
    if (reduceMotion.matches || !('IntersectionObserver' in window)) { items.forEach(i => i.classList.add('on')); done = true; }
    else new IntersectionObserver(([e], o) => { if (e.isIntersecting) { play(); o.disconnect(); } }, { threshold: .4 }).observe(log);
    return { relang() { note.textContent = NOTE[lang][done ? 1 : 0]; } };
  })();

  /* ---------------- калькулятор потерь ---------------- */
  const calc = (() => {
    const $ = id => document.getElementById(id);
    if (!$('loss')) return { render() {} };
    let mode = 'leads';
    const money = n => Math.round(n).toLocaleString(lang === 'en' ? 'en-US' : 'ru-RU') + ' ₽';
    const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c; };
    function render() {
      const ru = lang === 'ru';
      if (mode === 'leads') {
        const leads = +$('leads').value, missed = +$('missed').value, conv = +$('conv').value, check = +$('check').value;
        const lost = leads * 30 * missed / 100, sum = lost * conv / 100 * check, k = Math.round(lost);
        $('leadsOut').textContent = leads; $('missedOut').textContent = missed + '%'; $('convOut').textContent = conv + '%'; $('checkOut').textContent = money(check);
        $('resCap0').textContent = ru ? 'В месяц уходит примерно' : 'Each month you lose about';
        $('loss').textContent = money(sum);
        $('resCap').textContent = ru ? 'на заявках, до которых не дошли руки' : 'on requests nobody got to';
        $('resSub').innerHTML = ru
          ? `Это <b>${k}</b> ${plural(k, 'заявка', 'заявки', 'заявок')} в месяц и <b>${money(sum * 12)}</b> в год. Если ИИ отвечает за минуту, хотя бы половину из них можно вернуть.`
          : `That’s <b>${k}</b> requests a month and <b>${money(sum * 12)}</b> a year. If AI replies within a minute, at least half can be won back.`;
      } else {
        const staff = +$('staff').value, hours = +$('hours').value, rate = +$('rate').value;
        const hh = staff * hours * 22, sum = hh * rate, n = Math.round(hh);
        $('staffOut').textContent = staff; $('hoursOut').textContent = ru ? String(hours).replace('.', ',') : hours; $('rateOut').textContent = money(rate);
        $('resCap0').textContent = ru ? 'В месяц вы платите примерно' : 'Each month you pay about';
        $('loss').textContent = money(sum);
        $('resCap').textContent = ru ? 'за однотипную работу, которую может делать ИИ' : 'for repetitive work AI can do';
        $('resSub').innerHTML = ru
          ? `Это <b>${n}</b> ${plural(n, 'час', 'часа', 'часов')} в месяц. Если ИИ заберёт хотя бы половину, вернётся <b>${money(sum / 2)}</b> и <b>${Math.round(hh / 2)}</b>&nbsp;ч.`
          : `That’s <b>${n}</b> hours a month. If AI takes even half, you get back <b>${money(sum / 2)}</b> and <b>${Math.round(hh / 2)}</b>&nbsp;h.`;
      }
    }
    document.querySelectorAll('.calc input').forEach(i => i.addEventListener('input', render));
    document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
      mode = b.dataset.mode;
      document.querySelectorAll('[data-mode]').forEach(x => x.setAttribute('aria-checked', String(x === b)));
      $('fLeads').hidden = mode !== 'leads'; $('fRoutine').hidden = mode !== 'routine';
      render();
    }));
    return { render };
  })();

  applyLang();

})();
