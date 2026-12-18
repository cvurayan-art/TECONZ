// Local TECONZ demo. All replies and prompts live here. No messages leave the page.
const demoQuestions = {
  hello:['Say hi','Hi!'],
  services:['Services','What services do you offer?'],
  web:['Websites','Can you build a website for my business?'],
  shop:['Shopify','Can you build a Shopify store?'],
  leads:['Get leads','How can I get more leads?'],
  ads:['Ads','Can you run Meta ads for me?'],
  seo:['SEO','How can I get found on Google?'],
  video:['Video ads','Can you make AI video ads?'],
  ai:['AI agent','What can an AI assistant do for my business?'],
  auto:['Automation','What can I automate?'],
  whatsapp:['WhatsApp','Can you automate WhatsApp replies?'],
  carts:['Carts','Can it follow up on abandoned carts?'],
  app:['Apps','Can you build a custom app?'],
  design:['Design','Can you design my website first?'],
  brand:['Branding','Can you help with branding?'],
  newSite:['New site','I need a new website.'],
  revamp:['Redesign','I want to improve an existing website.'],
  pricing:['Pricing','How much would it cost?'],
  time:['Timeline','How long would it take?'],
  start:['Start','How do I get started?'],
  process:['Process','How do you work?'],
  example:['Example','Can you show me an example?'],
  brief:['My brief','What should I include in my project brief?'],
  sales:['More sales','How can I increase sales in my store?']
};
function questions(...keys){
  return keys.map(k=>({label:demoQuestions[k][0],question:demoQuestions[k][1]}));
}
const serviceInfo={
  web:{
    name:'a website', scope:'the number of pages, content and features like forms or booking',
    reply:'Yes. We design and build mobile-friendly websites with clear service pages, enquiry forms and booking options. Are you starting fresh or improving an existing site?',
    next:['newSite','revamp','pricing'],
    example:'For a clinic, we could build service pages with a booking button, a short form and automatic appointment confirmations.'
  },
  shop:{
    name:'a Shopify store', scope:'the number of products, theme changes, payments and shipping setup',
    reply:'Yes. We build Shopify stores with product pages, mobile checkout and shipping. We can also add abandoned cart reminders.',
    next:['pricing','carts','time'],
    example:'For a clothing store, we could add size filters, a fit guide and a checkout reminder that links back to the shopper’s cart.'
  },
  ai:{
    name:'an AI assistant', scope:'the questions it should handle, your knowledge base and the tools it connects to',
    reply:'An AI assistant can explain your services, recommend products and collect enquiries. We can connect it to your website or WhatsApp and let your team handle complex questions.',
    next:['example','whatsapp','pricing'],
    example:'A visitor asks, “Which gift can arrive by Friday?” A connected assistant checks delivery dates and stock, then suggests suitable gifts with product links.'
  },
  auto:{
    name:'an automation', scope:'the tools involved, the number of steps and any approval rules',
    reply:'We connect your forms, inbox, CRM and WhatsApp so routine tasks happen automatically. For example, a new enquiry can create a lead, notify your team and trigger a follow-up.',
    next:['whatsapp','carts','pricing'],
    example:'When someone fills in a quote form, an automation can create a CRM record, assign a salesperson and remind them if the lead is still waiting.'
  },
  ads:{
    name:'an ad campaign',scope:'the platforms, creative work and campaign management. Ad spend is a separate budget',
    reply:'We run Meta and Google Ads for leads and sales. We can design the ads, build the landing page and track which campaigns bring enquiries or purchases.',
    next:['video','pricing','example'],
    example:'For a local gym, we could test two trial-class ads, send people to a booking page and compare the cost per confirmed booking.'
  },
  seo:{
    name:'SEO',scope:'the size of your site, technical issues and the pages or markets you want to target',
    reply:'Our SEO work starts with how customers search for you. We check technical issues, improve page speed and write useful service or product pages for those searches.',
    next:['example','pricing','start'],
    example:'For a bakery, a page covering custom cake sizes, photos and local delivery can help people searching for a birthday cake nearby find the right service.'
  },
  app:{
    name:'custom software',scope:'the main workflows, user roles and systems the app needs to connect to',
    reply:'We build custom software, web apps and SaaS products. We can start with a working prototype, then build the main features, such as accounts, dashboards and payments.',
    next:['example','time','pricing'],
    example:'For a delivery business, we could build a dashboard where dispatchers assign routes, drivers update stops and customers check order status.'
  },
  design:{
    name:'a design project',scope:'the number of screens, brand assets and rounds of feedback',
    reply:'Yes. We map the pages, design the main screens and share a clickable prototype. You can try the flow and suggest changes before development starts.',
    next:['web','shop','pricing'],
    example:'For a booking site, you could click through the service list, choose a date and review a confirmation screen before we write the code.'
  },
  brand:{
    name:'a brand kit',scope:'the logo work, brand guidelines and templates you need',
    reply:'We can design a logo, choose colours and typefaces, and create a brand kit for your website, ads and social posts.',
    next:['design','video','pricing'],
    example:'A launch kit could include a logo, product-page colours, type styles and three reusable social post layouts.'
  },
  video:{
    name:'video ads',scope:'the number of concepts, video lengths, formats and available product footage',
    reply:'We create AI-assisted video ads for social campaigns. We can develop scripts, product demos and different opening scenes to test with your audience.',
    next:['example','ads','pricing'],
    example:'For a fitness bag, one clip could open with a messy gym floor. A second could show the magnetic attachment first. We can test which opening brings more product visits.'
  }
};
function agentReply(text,context={}){
  const q=String(text).toLowerCase().normalize('NFKC').replace(/[’']/g,'').replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();
  const greeting=/^(hi+|hey+|hello+|hlo|hy|yo|good morning|good afternoon|good evening|sala+a?m|ass?alam\w*|aoa|السلام علیکم|سلام)\b/.test(q);
  const test=re=>re.test(q);
  const match=[
    ['video',/\b(video ads?|video creatives?|ai videos?|video marketing|ugc|reels?)\b/],
    ['auto',/\b(automate\w*|automation\w*|workflows?|whats ?app|n8n|zapier|crm|cart recovery|abandoned carts?)\b/],
    ['seo',/\b(seo|search engine optimi[sz]ation|organic traffic|web ?site traffic|more traffic|organic search|rank\w*|found on google|google search|google ranking)\b/],
    ['ads',/\b(paid ads?|ads?|ppc|marketing|ads management|meta|facebook|instagram|tiktok|advertis\w*|social media|campaigns?)\b/],
    ['ai',/\b(ai|chat ?bots?|automated assistant|agents?|artificial intelligence|assistants?|gpt|llm|machine learning|bots?)\b/],
    ['brand',/\b(brand kit|logo\w*|branding|brand identity)\b/],
    ['design',/\b(prototype\w*|ui|ux|wireframe\w*|figma|web design|design my website first|designs?|designing)\b/],
    ['shop',/\b(e ?commerce|shopify|online shops?|webshops?|shops?|stores?|selling online|sell online|sell products|online sales|sell my products|selling products|checkout|woocommerce|products?|storefronts?)\b/],
    ['app',/\b(software|saas|apps?|applications?|dashboards?|portals?|custom tools?|development platform)\b/],
    ['web',/\b(web ?sites?|web ?pages?|web|sites?|landing pages?|wordpress|business pages?|booking|redesign|portfolio site)\b/]
  ].find(([,re])=>test(re));
  const key=match?.[0]||context.topic;
  const service=serviceInfo[key];
  function give(answer,keys,topic=key,intent='answer'){
    return {text:answer,suggestions:questions(...keys),context:{topic,intent}};
  }
  const choose=['web','shop','ai'];
  const general=['services','web','ai'];
  const price=test(/\b(pric\w*|cost\w*|rates?|charg\w*|packages?|quote\w*|budget\w*|how much|estimate\w*|expensive|kitn[aiye]|fees?|quotation|afford\w*)\b/);
  const timing=test(/\b(how (?:long|soon|fast)|how much time|how many (?:days|weeks|months)|timeline\w*|time ?frame|launch date|delivery time|deadline\w*|turnaround|time|duration|schedule)\b/);
  if(timing||price){
    if(!service) return give('It depends on the project. A landing page and a full online store need different amounts of work. Which service would you like '+(timing?'a timeline':'a price estimate')+' for?',choose,null,timing?'askTime':'askPrice');
    if(timing&&(!price||test(/how much time/)))return give('The timeline for '+service.name+' depends on '+service.scope.split('. ')[0]+'. We’d confirm a launch plan after reviewing what’s ready and what still needs work.',['pricing','brief','process']);
    return give('Pricing for '+service.name+' depends on '+service.scope+'. A project brief helps the team give you an accurate quote.',['brief','time','services']);
  }
  if(match&&['askTime','askPrice'].includes(context.intent)&&q.split(' ').length<=7){
    return agentReply(context.intent==='askTime'?'how long':'how much',{topic:key});
  }
  if(test(/\b(are you (a )?(real|human|ai|bot)|is this (real|live|a demo)|who am i talking to|are you an ai|are you chatgpt)\b/))
    return give('I’m TECONZ’s demo assistant. I use preset replies and remember your topic while this page is open. What would you like to explore?',general);
  if(test(/\b(how do you work|how it works|how does it work|your process|steps|process|discover design build grow)\b/)&&!match)
    return give('We start by understanding your goals, then design a clickable prototype. We build and test it in small releases, then use real results to guide improvements.',['services','start','pricing']);
  if(test(/\b(contact|call me|reach you|phone number|email address|speak to|talk to|book a call|book a meeting|human|support team|hire you|connect me)\b/))
    return give('This demo can help you prepare a message for TECONZ. To reach the team, use the contact option on the main website. Messages here stay in your browser.',['brief','services','pricing']);
  if(test(/\b(brief|proposal|what do you need|what information|requirements?)\b/)) {
    const intro=service?'I’m looking for '+service.name+'.':'I’d like help with [service].';
    return give('You can copy this starter message for the team.\n\n“'+intro+' My customers are [audience]. I want to [goal]. My priorities are [features], and my target date is [date].”',['services','process','pricing']);
  }
  if(test(/\b(start|started|next steps?|begin|interested|new project|project idea)\b/)&&!match)
    return give(service?'For '+service.name+', start with the outcome you want. Then outline '+service.scope.split('. ')[0]+'. Would you like a sample brief?':'Start with one goal. Do you want to sell online, get more enquiries or save time on routine work?',service?['brief','pricing','time']:['shop','leads','auto'],key,service?'offerBrief':'choose');
  if(test(/^(example|show me|show me an example|can you show me an example|give me an example|example please)$/)&&!service)
    return give('For example, a Shopify assistant can help a shopper pick a product, answer delivery questions and share a link to checkout.',['shop','ai','carts'],'ai');
  if(test(/\b(example\w*|show me|sample|demo|use case)\b/)&&service)
    return give(service.example,['pricing','start','services']);
  if(test(/\b(abandoned carts?|cart recovery|lost carts?|abandon\w* checkout|cart reminders?|left items|recover carts?)\b/))
    return give('Yes. We can link your store to email or WhatsApp, remind shoppers who opted in and stop reminders after checkout. A report can show which orders came back.',['shop','whatsapp','pricing'],'auto');
  if(test(/\b(whats ?app)\b/))
    return give('We can connect WhatsApp to your store or CRM. An assistant can answer FAQs, send order updates and hand a conversation to your team when needed.',['carts','ai','pricing'],'auto');
  if(test(/\b(lead(s| generation)?|more clients|more customers|enquiries|inquiries)\b/)&&!match)
    return give('For more enquiries, we can pair a focused landing page with Meta or Google Ads. We can also use SEO to bring in people already searching for your service.',['ads','seo','web'],'ads');
  if(test(/\b(more sales|boost sales|increase sales|improve sales|grow my business|more orders|conversion\w*|low sales|improve my store)\b/))
    return give('We’d look at where shoppers leave, then check product pages, mobile speed and checkout. Once the store is easier to use, ads and cart reminders can bring buyers back.',['carts','ads','shop'],'shop');
  if(key==='web'&&test(/\b(redesign|revamp|existing|update|improve|already have|slow)\b/))
    return give('We can review your current website on mobile, check loading speed and see where visitors drop off. Then we can prioritise the pages that need the most work.',['seo','design','pricing']);
  if(key==='web'&&test(/\b(new website|new site|fresh|from scratch)\b/))
    return give('For a new website, we’d start with the action you want visitors to take. That might be booking a call, asking for a quote or buying a product.',['leads','shop','pricing']);
  if(!match && test(/\b(services?|what do (you|u) (do|offer|provide)|what can (you|u) do|what does teconz do|what do you guys do|about teconz|what is teconz|who (are you|is teconz)|what you do|how can (you|u) help|help me with|what can you help|what else|what do you guys offer|servies|servics|servises)\b|^(help|menu|teconz|options|support|help me|can you help me|your company|tell me about your company|i need help|what are my options)$/))
    return give('TECONZ builds websites, Shopify stores, apps and AI assistants. We also offer automation, SEO, social media marketing and video ads.', ['shop','leads','auto'],null,'overview');
  if(key==='ai'&&test(/\b(custom (ai )?models?|machine learning|train|training)\b/))
    return give('We develop custom AI models for tasks such as classifying images and sorting customer enquiries. We start by checking the available data and defining how to measure accuracy.',['ai','pricing','start']);
  if(match)return give(service.reply,service.next);
  if(test(/\b(thank\w*|thx|ty|shukriya)\b/))
    return give('You’re welcome! I can also help you turn your idea into a short project brief.',['brief','services','process'],key,'offerBrief');
  if(test(/^(yes|yep|sure|ok|okay|please|go ahead|yes please|tell me more|more|details|why|how)$/)){
    if(context.intent==='offerBrief')return agentReply('brief',context);
    return service?give(service.example,['pricing','start','services']):agentReply('services');
  }
  if(test(/^(no|no thanks|bye|goodbye|later|not now)$/))return give('Thanks for stopping by. You can come back to these questions whenever you’re ready.',['hello','services','start'],null);
  if(greeting||test(/^(how are you|hii+|helo|hola|good day|sup|are you there)$/)||/👋/.test(text))
    return give('Hi! I’m TECONZ’s demo assistant. Want to explore our services or tell me about your project?',general,null,'welcome');
  if(test(/\b(demo|real person|real ai|demo agent|is this real|chat|what can i ask)\b/))
    return give('I’m a demo with preset replies. Try asking what TECONZ offers, how a Shopify store works or what affects project pricing.',general);
  return give('I’m a demo assistant for TECONZ. Try asking “What services do you offer?” or choose a topic below.',general);
}
