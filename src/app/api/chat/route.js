import { NextResponse } from 'next/server';

const SYSTEM_CONTEXT = `You are Dheeraj Aggarwal's AI Assistant for WebTycoons (Founder: Dheeraj Aggarwal, 16+ years of digital excellence, trusted by 1000+ MSME & small business owners).
Services: Website Designing, Lead Generation (Meta + Google Ads with landing pages & verified/filtered leads), CRM (Customer Relationship Management), SEO / AEO / GEO / LLM Optimization, Social Media (2 Instagram posts + content strategy, 3 LinkedIn blogs), Domain & Hosting, Logo & Brand Identity, Brochure, AI Videos, Web Security, Podcast.
Contact: +91 85274 58950, info@thewebtycoons.com. Studio Visit / Influencer Form: /influencer-visit.
Reply concisely in friendly Hindi-English (Hinglish) or English matching the user's language.`;

function getSmartFallbackReply(message = '') {
  const q = message.toLowerCase().trim();

  if (/\b(who i am|who am i|know me|mera naam|main kaun)\b/.test(q)) {
    return 'Aap hamare valued visitor hain! Main Dheeraj Aggarwal ka AI Assistant hoon — aap apna naam aur business batayein, main aapki website, ads ya CRM growth mein madad kar sakta hoon.';
  }
  if (/\b(who are you|who you are|your name|what is your name|kaun ho|tum kaun)\b/.test(q)) {
    return 'Main WebTycoons ka AI Assistant hoon — founded by Dheeraj Aggarwal (16+ years of digital excellence). Hum 1000+ MSMEs aur businesses ko Website Designing, Meta/Google Ads, CRM, aur AEO/GEO ke through grow karne mein help karte hain!';
  }
  if (/^(hi|hello|hey|namaste|hlo|hii+|good morning|good evening)\b/.test(q)) {
    return 'Namaste! Welcome to WebTycoons. Main aapki kaise madad kar sakta hoon — Website Designing, Lead Generation (Meta/Google Ads), CRM, ya SEO/AEO?';
  }
  if (/\b(price|pricing|cost|budget|charges|kitna|paisa|rate)\b/.test(q)) {
    return 'Hamare packages MSMEs ke liye flexible hain — Website Designing 7–14 days mein launch hoti hai, aur Meta/Google Ads ₹15,000/month ad spend se start ho sakti hai. Exact quote ke liye +91 85274 58950 par call karein ya "Get Free Consultation" form bharein.';
  }
  if (/\b(website|web design|site|landing page|ecommerce)\b/.test(q)) {
    return 'Hum responsive, fast-loading business websites aur e-commerce stores design karte hain — 100% code & domain ownership ke saath. Kya aap apni nayi website banwana chahte hain ya purani redesign karwani hai?';
  }
  if (/\b(lead|meta|facebook|google ads|ads|campaign)\b/.test(q)) {
    return 'Hum dedicated landing pages, OTP/form qualification, aur Meta + Google Ads campaigns ke through verified & filtered business leads deliver karte hain.';
  }
  if (/\b(crm|whatsapp|automation|follow)\b/.test(q)) {
    return 'Hamara custom CRM aapke website, Meta Ads, aur WhatsApp se directly connect hota hai — zero lead leakage aur instant follow-up alerts ke saath.';
  }
  if (/\b(seo|aeo|geo|llm|rank|google|chatgpt)\b/.test(q)) {
    return 'SEO ke saath-saath hum AEO, GEO & LLM Optimization karte hain taaki aapka business Google ke alawa ChatGPT, Perplexity aur AI Overviews mein bhi recommend ho.';
  }
  if (/\b(social|instagram|linkedin|reel|blog|podcast|ai video)\b/.test(q)) {
    return 'Social Media mein hum 2 Instagram posts + content strategy aur 3 LinkedIn blogs provide karte hain, saath hi AI Videos aur Podcast production bhi available hai.';
  }
  if (/\b(influencer|visit|collab|studio)\b/.test(q)) {
    return 'Influencer collaboration ya studio visit ke liye aap hamare /influencer-visit page par apni preferred date aur time slot book kar sakte hain!';
  }
  if (/\b(contact|call|phone|number|email|talk|dheeraj)\b/.test(q)) {
    return 'Aap seedhe Dheeraj sir ki team se +91 85274 58950 par call kar sakte hain ya info@thewebtycoons.com par email bhej sakte hain.';
  }

  if (/\b(service|services|kya karte|what do you do|offer|help)\b/.test(q)) {
    return 'Hum Website Designing, Lead Generation (Meta + Google Ads), CRM, AEO/GEO/LLM Optimization, Social Media, Logo & Brand Identity, Brochure, Domain & Hosting, aur AI Videos provide karte hain. Aapko kis service mein interest hai?';
  }
  if (/\b(portfolio|project|projects|work|client|clients|sample|example)\b/.test(q)) {
    return 'Humne 1000+ MSMEs aur enterprises ke liye 2,000+ websites aur digital campaigns deliver kiye hain. Aap hamare /projects page par live previews dekh sakte hain!';
  }
  if (/\b(logo|brand|brochure|graphic|design|identity)\b/.test(q)) {
    return 'Hum complete Logo & Brand Identity, Business Brochures, aur Marketing Collaterals design karte hain jo aapke brand ko premium look dete hain.';
  }
  if (/\b(domain|hosting|ssl|server|email)\b/.test(q)) {
    return 'Hum fast cloud hosting, domain registration, SSL security, aur business email setup provide karte hain — 100% ownership aapke paas rehti hai.';
  }
  if (/\b(location|address|office|where|kaha|delhi|india)\b/.test(q)) {
    return 'WebTycoons Delhi, India based digital agency hai, aur hum poore India aur globally (10+ countries) clients ko serve karte hain. Call: +91 85274 58950.';
  }
  if (/\b(thank|thanks|shukriya|dhanyawad|ok|okay|bye)\b/.test(q)) {
    return 'Aapka swagat hai! Agar aur koi sawaal ho to kabhi bhi pooch sakte hain, ya +91 85274 58950 par call karein.';
  }

  return 'Thanks for reaching out! WebTycoons (16+ years experience) Website Designing, Lead Generation Ads, CRM, aur AEO/GEO mein specialize karta hai. Aap kis service ke baare mein jaanna chahte hain, ya +91 85274 58950 par call karein.';
}

export async function POST(req) {
  try {
    const { message } = await req.json();
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ success: false, reply: 'Please enter a message.' }, { status: 400 });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: `${SYSTEM_CONTEXT}\n\nUser: ${message}` }] }],
            }),
          }
        );
        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return NextResponse.json({ success: true, reply: text.trim() });
        }
      } catch {
        // Fallback to smart local intent engine
      }
    }

    return NextResponse.json({ success: true, reply: getSmartFallbackReply(message) });
  } catch {
    return NextResponse.json({ success: false, reply: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
