'use client';

// Shared WhatsApp, social-link and informational-page components.


import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import Link from './L';
import { useLang } from '../lib/i18n';
import { paths } from '../lib/paths';
import { Banner } from './ui';

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

// WhatsApp number comes only from NEXT_PUBLIC_WHATSAPP_NUMBER (digits with country code, e.g. 91XXXXXXXXXX).
// When it is not set or not a plausible number, every WhatsApp button stays hidden.
const waDigits = String(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, '');
const waNumber = waDigits.length >= 10 && waDigits.length <= 15 ? waDigits : '';

const links = {
  whatsapp: waNumber,
  instagram: '',
  facebook: '',
  youtube: '',
};

const SITE = process.env.NEXT_PUBLIC_SITE_URL || '';


// Fill these with real details. Nothing is shown while name is empty.
const maker = {
  name: '',
  roleEn: '', // e.g. what you do
  roleGu: '',
  storyEn: '', // 2-3 sentences: why you built this site
  storyGu: '',
};


export function PrivacyPage() {
  const { tx } = useLang();

  const sections = [
    {
      h: { gu: 'ટૂંકમાં', en: 'In short' },
      p: [
        {
          gu: 'આ સાઇટ પર ખાતું બનાવવાની જરૂર નથી અને અમે તમારી અંગત માહિતી સર્વર પર સંગ્રહ કરતા નથી. તમારી ટ્રિપ યોજના ફક્ત તમારા પોતાના બ્રાઉઝરમાં સચવાય છે.',
          en: 'You do not need an account to use this site, and we do not store your personal information on a server. Your trip plan is saved only in your own browser.',
        },
      ],
    },
    {
      h: { gu: 'તમારા બ્રાઉઝરમાં શું સચવાય છે', en: 'What is saved in your browser' },
      p: [
        {
          gu: 'Custom Trip Builder માં પસંદ કરેલા સ્થળો, પ્રવાસનું નામ, તારીખો, પ્રવાસીઓની સંખ્યા, મુસાફરીનું માધ્યમ, તમે દાખલ કરેલા બજેટના અંદાજ, બુકિંગના નામ/રેફરન્સ/તારીખ/સંપર્ક, પ્રવાસ નોંધ, ઇમરજન્સી સંપર્કનું નામ અને ફોન નંબર તથા ચેકલિસ્ટ તમારા ઉપકરણના browser localStorage માં સચવાય છે. City Explorer માં પસંદ કરેલા સ્ટોપ્સ પણ સ્થાનિક સ્ટોરેજમાં સચવાય છે.',
          en: 'The Custom Trip Builder stores selected places, trip name, dates, traveller count, travel mode, your budget estimates, booking names/references/dates/contact details, travel notes, emergency contact name and phone number, and checklist items in browser localStorage on your device. City Explorer selections are also stored locally.',
        },
        {
          gu: 'આ પ્રવાસની વિગતો અમારા સર્વર પર મોકલાતી નથી અને આ સાઇટ localStorage ડેટાને પોતે એન્ક્રિપ્ટ કરતી નથી. તમારા બ્રાઉઝર પ્રોફાઇલ અથવા ઉપકરણનો ઍક્સેસ ધરાવતી વ્યક્તિ આ માહિતી જોઈ શકે છે; તેથી પાસવર્ડ અથવા પેમેન્ટ કાર્ડની વિગતો અહીં સંગ્રહશો નહીં.',
          en: 'These trip details are not sent to our server, and this site does not encrypt its localStorage data. Someone with access to your browser profile or device may be able to view it, so do not store passwords or payment-card details here.',
        },
        {
          gu: 'બ્રાઉઝરનું site data સાફ કરવાથી આ ઉપકરણમાં સચવાયેલો પ્રવાસ ડેટા કાઢી શકાય છે. ડેટા બીજા ઉપકરણ સાથે આપમેળે sync કે cloud backup થતો નથી. અગાઉ અલગ યાદીમાં સચવાયેલા સ્થળો Custom Trip Builder ખોલતાં ત્યાં ખસેડાય છે; City Explorer ના સ્ટોપ્સ સંબંધિત શહેરના પેજમાં જ રહે છે.',
          en: 'Clearing this site’s browser data can remove trip information saved on this device. There is no automatic cross-device sync or cloud backup. Previously saved destination selections are moved into the Custom Trip Builder when it is opened; City Explorer stops remain associated with their city pages.',
        },
      ],
    },
    {
      h: { gu: 'સંપર્ક કરતી વખતે', en: 'When you contact us' },
      p: [
        {
          gu: 'Contact પેજ પરનું ફોર્મ તમારા ઉપકરણની ઇમેઇલ એપ ખોલે છે. તમે જે લખો અને મોકલો તે ફક્ત તમારા ઇમેઇલ સરનામા સાથે અમને મળે છે. અમે તેનો ઉપયોગ ફક્ત તમારા સંદેશનો જવાબ આપવા અથવા સુધારો કરવા માટે કરીએ છીએ.',
          en: 'The form on the Contact page opens your device’s email app. What you write and send reaches us along with your email address. We use it only to reply to your message or to make a correction.',
        },
      ],
    },
    {
      h: { gu: 'Google Maps વાપરતી વખતે', en: 'When you use Google Maps' },
      p: [
        {
          gu: 'કેટલાંક સ્થળોના પેજ પર Google Maps નો નકશો સીધો દેખાય છે. નકશો લોડ થાય ત્યારે તમારું બ્રાઉઝર Google સાથે જોડાય છે અને Google ને તમારું IP સરનામું તથા ઉપકરણ સંબંધિત તકનીકી માહિતી મળી શકે છે. નકશો અથવા રૂટ ખોલતાં પસંદ કરેલું સ્થળ અને રૂટની વિગતો Google ને મોકલાય છે અને Google ની પોતાની ગોપનીયતા નીતિ લાગુ પડે છે.',
          en: 'Some destination pages display an embedded Google Maps map. When it loads, your browser connects directly to Google, which may receive your IP address and device-related technical information. Opening a map or route sends the selected place and route details to Google, and Google’s own privacy policy applies.',
        },
      ],
    },
    {
      h: { gu: 'WhatsApp પર પ્રવાસ શેર કરવો', en: 'Sharing a trip through WhatsApp' },
      p: [
        {
          gu: 'તમે Custom Trip Builder માં WhatsApp બટન દબાવો ત્યારે WhatsApp માં મોકલવા માટે પ્રવાસનું નામ, તારીખ, પ્રવાસીઓની સંખ્યા, દિવસ પ્રમાણે પસંદ કરેલા સ્થળો, બજેટના આંકડા અને Google Maps રૂટની લિંક તૈયાર થાય છે. બુકિંગ રેફરન્સ, બુકિંગ સંપર્ક, પ્રવાસ નોંધ, ઇમરજન્સી સંપર્ક અને ચેકલિસ્ટ આ શેર ટેક્સ્ટમાં સામેલ થતા નથી. WhatsApp ખોલવું અને સંદેશ મોકલવો બંને તમે જાતે શરૂ કરો છો; મોકલતાં પહેલાં તૈયાર કરેલો સંદેશ જોઈ શકો છો. મોકલ્યા પછી WhatsApp ની પોતાની નીતિ લાગુ પડે છે.',
          en: 'When you press the WhatsApp button in the Custom Trip Builder, the prepared message contains your trip name, date, traveller count, day-by-day selected places, budget figures and a Google Maps route link. Booking references, booking contacts, travel notes, emergency contacts and checklist items are excluded. You initiate opening WhatsApp and sending the message yourself, and can review the prepared text before sending. WhatsApp’s own policies apply after you send it.',
        },
      ],
    },
    {
      h: { gu: 'લાઇવ હવામાન', en: 'Live weather' },
      p: [
        {
          gu: 'લાઇવ હવામાનવાળાં સ્થળોનાં પેજ ખોલો ત્યારે તમારું બ્રાઉઝર હવામાનની માહિતી સીધી Open-Meteo.com પાસેથી લે છે. તેથી તે સેવાને તમારું IP સરનામું જેવી તકનીકી માહિતી મળે છે અને તેની પોતાની ગોપનીયતા નીતિ લાગુ પડે છે.',
          en: 'When you open a destination page that shows live weather, your browser gets the weather directly from Open-Meteo.com. That service therefore receives technical information such as your IP address, and its own privacy policy applies.',
        },
      ],
    },
    {
      h: { gu: 'કૂકીઝ અને ટ્રેકિંગ', en: 'Cookies and tracking' },
      p: [
        {
          gu: 'હાલમાં આ સાઇટ કોઈ ઍનાલિટિક્સ, જાહેરાત કે ટ્રેકિંગ કૂકીઝનો ઉપયોગ કરતી નથી.',
          en: 'At present this site does not use analytics, advertising or tracking cookies.',
        },
      ],
    },
    {
      h: { gu: 'બહારની વેબસાઇટ્સની લિંક', en: 'Links to other websites' },
      p: [
        {
          gu: 'અમારા પેજ પર સરકારી, મંદિર, ટિકિટ બુકિંગ અને નકશા જેવી બહારની વેબસાઇટ્સની લિંક હોય છે. તે સાઇટ્સની ગોપનીયતા નીતિ અલગ હોય છે અને તેના પર અમારું નિયંત્રણ નથી. કૃપા કરીને ત્યાં માહિતી આપતા પહેલાં તેમની નીતિ વાંચો.',
          en: 'Our pages link to outside websites such as government, temple, ticket-booking and map sites. Those sites have their own privacy policies and we do not control them. Please read their policies before sharing any information there.',
        },
      ],
    },
    {
      h: { gu: 'ઍનાલિટિક્સ, જાહેરાતો અને એફિલિએટ લિંક', en: 'Analytics, ads and affiliate links' },
      p: [
        {
          gu: 'ભવિષ્યમાં અમે સાઇટ સુધારવા માટે ઍનાલિટિક્સ ઉમેરીએ અથવા જાહેરાત કે એફિલિએટ લિંક વાપરીએ, તો આ પેજ અપડેટ કરીશું અને તેની વિગતો અહીં જણાવીશું.',
          en: 'If we later add analytics to improve the site, or use ads or affiliate links, we will update this page and describe the details here.',
        },
      ],
    },
    {
      h: { gu: 'બાળકો', en: 'Children' },
      p: [
        {
          gu: 'આ સાઇટ સામાન્ય પ્રવાસ માહિતી માટે છે. અમે જાણીજોઈને બાળકોની અંગત માહિતી એકત્ર કરતા નથી.',
          en: 'This site is for general travel information. We do not knowingly collect personal information from children.',
        },
      ],
    },
    {
      h: { gu: 'ફેરફારો', en: 'Changes to this policy' },
      p: [
        {
          gu: 'સાઇટમાં ફેરફાર થાય ત્યારે અમે આ નીતિ અપડેટ કરી શકીએ છીએ. નવીનતમ આવૃત્તિ હંમેશાં આ પેજ પર હશે.',
          en: 'We may update this policy when the site changes. The latest version will always be on this page.',
        },
      ],
    },
  ];

  return (
    <>
      <Banner
        title={tx({ gu: 'ગોપનીયતા નીતિ', en: 'Privacy Policy' })}
        subtitle={tx({ gu: 'તમારી માહિતી સાથે અમે શું કરીએ છીએ.', en: 'What we do, and do not do, with your information.' })}
      />
      <div className="wrap pg-legal" style={{ padding: '30px 16px', maxWidth: 760 }}>
        {sections.map((s) => (
          <section key={s.h.en} className="card stack" style={{ marginBottom: 18 }}>
            <h2 style={{ margin: 0 }}>{tx(s.h)}</h2>
            {s.p.map((para) => (
              <p key={para.en} style={{ margin: 0 }}>{tx(para)}</p>
            ))}
          </section>
        ))}

        <section className="card stack">
          <h2 style={{ margin: 0 }}>{tx({ gu: 'સંપર્ક', en: 'Questions' })}</h2>
          <p style={{ margin: 0 }}>
            {tx({ gu: 'આ નીતિ વિશે પ્રશ્ન હોય તો અમને લખો:', en: 'If you have a question about this policy, write to us:' })}{' '}
            {email ? <a href={`mailto:${email}`}>{email}</a> : tx({ gu: 'Contact પેજ જુઓ.', en: 'see the Contact page.' })}
          </p>
        </section>
      </div>
    </>
  );
}

export function TermsPage() {
  const { tx } = useLang();

  const sections = [
    {
      h: { gu: 'આ સાઇટનો ઉપયોગ', en: 'Using this site' },
      p: [
        {
          gu: 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ ગુજરાતના પ્રવાસ માટેની સામાન્ય માહિતી આપે છે. આ સાઇટ વાપરીને તમે આ શરતો વાંચી છે તેમ ગણાશે.',
          en: 'Gujarat Travel Assistant gives general information for trips in Gujarat. By using this site you agree to have read these terms.',
        },
      ],
    },
    {
      h: { gu: 'માહિતી સ્ત્રોત પર આધારિત છે', en: 'Information is based on sources' },
      p: [
        {
          gu: 'દરેક સ્થળ પેજ પર સ્ત્રોતની લિંક અને છેલ્લી તપાસની તારીખ આપેલી હોય છે. માહિતી તે સ્ત્રોતો પર આધારિત છે અને તે સ્ત્રોતો બદલાય તો અમારી માહિતી જૂની થઈ શકે છે.',
          en: 'Each place page shows source links and the date it was last checked. The information is based on those sources, and it can become out of date if the sources change.',
        },
      ],
    },
    {
      h: { gu: 'ભાવ અને સમય બદલાય છે', en: 'Prices and timings change' },
      p: [
        {
          gu: 'ટિકિટના ભાવ, સમય, બંધ દિવસો, પરમિટ અને સફારી બુકિંગ કોઈ પણ સમયે બદલાઈ શકે છે. મુસાફરી પહેલાં સત્તાવાર સ્ત્રોતથી ખાતરી કરો. વધુ વિગત અસ્વીકરણ પેજ પર છે.',
          en: 'Ticket prices, timings, closed days, permits and safari bookings can change at any time. Confirm with the official source before you travel. More detail is on the Disclaimer page.',
        },
      ],
    },
    {
      h: { gu: '“ચકાસેલ” અને “બાકી” નો અર્થ', en: 'What “verified” and “pending” mean' },
      p: [
        {
          gu: '“ચકાસેલ” (checked) એટલે તે વિગત અમે સત્તાવાર પેજ પર જોઈ છે. “બાકી” (pending) એટલે સત્તાવાર પેજ પર તે મળી નથી અથવા ખાતરી થઈ નથી, તેથી સ્થાનિક રીતે ખાતરી કરો. “અંદાજ” (estimate) એટલે સૂચન, સત્તાવાર આંકડો નહીં.',
          en: '“Checked” means we saw the detail on an official page. “Pending” means it was not found or not confirmed on an official page, so confirm locally. “Estimate” means a suggestion, not an official figure.',
        },
      ],
    },
    {
      h: { gu: 'બહારની વેબસાઇટ્સની લિંક', en: 'Links to other websites' },
      p: [
        {
          gu: 'અમે સરકારી, મંદિર, ટિકિટ બુકિંગ અને નકશા જેવી બહારની વેબસાઇટ્સની લિંક આપીએ છીએ. તે સાઇટ્સ અમારા નિયંત્રણમાં નથી અને તેમની સામગ્રી કે સેવાઓ માટે અમે જવાબદાર નથી.',
          en: 'We link to outside websites such as government, temple, ticket-booking and map sites. We do not control them and we are not responsible for their content or services.',
        },
      ],
    },
    {
      h: { gu: 'અમે ટિકિટ વેચતા નથી', en: 'We do not sell tickets' },
      p: [
        {
          gu: 'આ સાઇટ સરકારી કે કોઈ પ્રવાસન સંસ્થાની સત્તાવાર સાઇટ નથી. અમે ટિકિટ વેચતા નથી કે બુકિંગ કરતા નથી.',
          en: 'This is not an official website of any government or tourism body. We do not sell tickets or make bookings.',
        },
      ],
    },
    {
      h: { gu: 'યુઝર સામગ્રી', en: 'User content' },
      p: [
        {
          gu: 'આ સાઇટ પર ખાતું, કોમેન્ટ કે યુઝર દ્વારા મૂકેલી સામગ્રી નથી. Custom Trip Builder ની વિગતો ફક્ત તમારા બ્રાઉઝરમાં સચવાય છે (ગોપનીયતા નીતિ જુઓ).',
          en: 'There are no accounts, comments or user-submitted content on this site. Custom Trip Builder details are saved only in your own browser (see the Privacy Policy).',
        },
      ],
    },
    {
      h: { gu: 'ફેરફારો', en: 'Changes' },
      p: [
        {
          gu: 'અમે આ શરતો સમય સમય પર બદલી શકીએ છીએ. નવી આવૃત્તિ આ પેજ પર મુકાશે.',
          en: 'We may change these terms from time to time. The new version will be placed on this page.',
        },
      ],
    },
  ];

  return (
    <>
      <Banner
        title={tx({ gu: 'ઉપયોગની શરતો', en: 'Terms of use' })}
        subtitle={tx({ gu: 'આ સાઇટ વાપરતા પહેલાં આટલું વાંચો.', en: 'Please read this before you use the site.' })}
      />
      <div className="wrap pg-legal" style={{ padding: '30px 16px', maxWidth: 760 }}>
        <section className="card stack" style={{ marginBottom: 18 }}>
          <p style={{ margin: 0 }}>
            <b>{tx({ gu: 'આ ડ્રાફ્ટ છે, પ્રકાશિત કરતા પહેલાં વકીલ પાસે ચેક કરાવો.', en: 'This is a draft. Have a lawyer check it before you publish.' })}</b>
          </p>
        </section>
        {sections.map((s) => (
          <section key={s.h.en} className="card stack" style={{ marginBottom: 18 }}>
            <h2 style={{ margin: 0 }}>{tx(s.h)}</h2>
            {s.p.map((para) => (
              <p key={para.en} style={{ margin: 0 }}>{tx(para)}</p>
            ))}
          </section>
        ))}
        <section className="card stack">
          <h2 style={{ margin: 0 }}>{tx({ gu: 'સંપર્ક', en: 'Contact' })}</h2>
          <p style={{ margin: 0 }}>
            <Link href={paths.contact}>{tx({ gu: 'સંપર્ક પેજ પર જાઓ.', en: 'Go to the Contact page.' })}</Link>
          </p>
        </section>
      </div>
    </>
  );
}

export function DisclaimerPage() {
  const { tx } = useLang();

  const sections = [
    {
      h: { gu: 'માહિતી બદલાઈ શકે છે', en: 'Information can change' },
      p: [
        {
          gu: 'સમય, પ્રવેશ ટિકિટ, ભાવ, સફારી બુકિંગ, તહેવારની તારીખો અને રસ્તાની સ્થિતિ જેવી વિગતો કોઈ પણ સમયે બદલાઈ શકે છે. અમે માહિતી સાચી રાખવા પ્રયત્ન કરીએ છીએ, પરંતુ દરેક વિગત હંમેશાં તાજી હોવાની ખાતરી આપી શકતા નથી.',
          en: 'Details such as timings, entry tickets, prices, safari bookings, festival dates and road conditions can change at any time. We try to keep information accurate, but we cannot promise that every detail is always up to date.',
        },
      ],
    },
    {
      h: { gu: 'મુસાફરી પહેલાં ખાતરી કરો', en: 'Confirm before you travel' },
      p: [
        {
          gu: 'દરેક સ્થળ પેજ પર સ્ત્રોતની લિંક અને છેલ્લી તપાસની તારીખ આપેલી હોય છે. ટિકિટ, સમય, બુકિંગ કે પરમિટ માટે મુસાફરી પહેલાં તે સ્થળના સત્તાવાર સ્ત્રોતથી જરૂર ખાતરી કરો.',
          en: 'Each place page shows source links and the date it was last checked. Before you travel, please confirm tickets, timings, bookings and permits with the official source for that place.',
        },
      ],
    },
    {
      h: { gu: 'અંદાજિત ખર્ચ', en: 'Estimated costs' },
      p: [
        {
          gu: 'બજેટ કેલ્ક્યુલેટર અને ટ્રિપ પ્લાનમાં બતાવેલા ખર્ચ અંદાજ છે. વાસ્તવિક ખર્ચ તમારી મુસાફરી, સીઝન, હોટેલ અને ખોરાક પર આધારિત રહેશે.',
          en: 'Costs shown in the budget calculator and trip plans are estimates. Your actual costs will depend on your travel, the season, your hotel and your food.',
        },
      ],
    },
    {
      h: { gu: 'આ સત્તાવાર સાઇટ નથી', en: 'We are not an official body' },
      p: [
        {
          gu: 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ સરકારી, મંદિર ટ્રસ્ટ કે કોઈ પ્રવાસન સંસ્થાની સત્તાવાર વેબસાઇટ નથી. અમે ટિકિટ વેચતા નથી અને બુકિંગ કરતા નથી.',
          en: 'Gujarat Travel Assistant is not the official website of any government, temple trust or tourism body. We do not sell tickets or make bookings.',
        },
      ],
    },
    {
      h: { gu: 'સલામતી અને આરોગ્ય', en: 'Safety and health' },
      p: [
        {
          gu: 'પ્રવાસમાં હવામાન, દરિયો, ધોધ, જંગલ કે ભીડ જેવા જોખમ હોઈ શકે છે. સ્થાનિક સૂચનાઓ અને સત્તાવાર માર્ગદર્શન અનુસરો. આ સાઇટ તબીબી, કાનૂની કે સલામતી અંગેની વ્યાવસાયિક સલાહ નથી.',
          en: 'Travel can involve risks from weather, sea, waterfalls, forests or crowds. Please follow local instructions and official guidance. This site is not professional medical, legal or safety advice.',
        },
      ],
    },
    {
      h: { gu: 'બહારની વેબસાઇટ્સ', en: 'External websites' },
      p: [
        {
          gu: 'અમે બહારની વેબસાઇટ્સની લિંક આપીએ છીએ, પરંતુ તેમની સામગ્રી, ઉપલબ્ધતા કે સેવાઓ માટે જવાબદાર નથી.',
          en: 'We link to outside websites, but we are not responsible for their content, availability or services.',
        },
      ],
    },
    {
      h: { gu: 'જવાબદારીની મર્યાદા', en: 'Limits of responsibility' },
      p: [
        {
          gu: 'આ સાઇટ પરની માહિતી પર આધાર રાખીને લીધેલા નિર્ણયો, મુસાફરી, ખર્ચ કે નુકસાન માટે અમે કાયદા દ્વારા મંજૂર હદ સુધી જવાબદાર નથી. માહિતી તમારા પોતાના જોખમે વાપરો.',
          en: 'To the extent permitted by law, we are not responsible for decisions, trips, costs or losses that result from relying on information on this site. Please use it at your own risk.',
        },
      ],
    },
  ];

  return (
    <>
      <Banner
        title={tx({ gu: 'અસ્વીકરણ', en: 'Disclaimer' })}
        subtitle={tx({ gu: 'મુસાફરી પહેલાં આટલું જાણી લો.', en: 'Please read this before you travel.' })}
      />
      <div className="wrap pg-legal" style={{ padding: '30px 16px', maxWidth: 760 }}>
        {sections.map((s) => (
          <section key={s.h.en} className="card stack" style={{ marginBottom: 18 }}>
            <h2 style={{ margin: 0 }}>{tx(s.h)}</h2>
            {s.p.map((para) => (
              <p key={para.en} style={{ margin: 0 }}>{tx(para)}</p>
            ))}
          </section>
        ))}

        <section className="card stack">
          <h2 style={{ margin: 0 }}>{tx({ gu: 'ભૂલ મળી?', en: 'Found a mistake?' })}</h2>
          <p style={{ margin: 0 }}>
            {tx({ gu: 'કોઈ માહિતી ખોટી કે જૂની લાગે તો સ્ત્રોત સાથે અમને જણાવો:', en: 'If something looks wrong or out of date, please tell us, with a source if you have one:' })}{' '}
            {email ? <a href={`mailto:${email}`}>{email}</a> : tx({ gu: 'Contact પેજ જુઓ.', en: 'see the Contact page.' })}
          </p>
        </section>
      </div>
    </>
  );
}

export function AboutPage() {
  const { tx } = useLang();

  const sections = [
    {
      h: { gu: 'આ સાઇટ શું છે', en: 'What this site is' },
      p: [
        {
          gu: 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ ગુજરાત માટેની ગુજરાતી-અંગ્રેજી પ્રવાસ માર્ગદર્શિકા છે. તે સ્થળોની માહિતી, ટ્રિપ પ્લાન અને ખર્ચનો અંદાજ એક જ જગ્યાએ આપે છે, જેથી પ્રવાસ ગોઠવવો સરળ બને.',
          en: 'Gujarat Travel Assistant is a Gujarati and English travel guide for Gujarat. It brings place information, trip plans and cost estimates together, so planning a trip is easier.',
        },
      ],
    },
    {
      h: { gu: 'તમે અહીં શું કરી શકો', en: 'What you can do here' },
      list: [
        { gu: 'સ્થળો જુઓ અને Custom Trip Builder માં તમારી પ્રવાસ યાદી બનાવો.', en: 'Browse places and build your itinerary in the Custom Trip Builder.' },
        { gu: 'તૈયાર ટ્રિપ પ્લાનમાંથી પ્રવાસ પસંદ કરો.', en: 'Pick a journey from ready-made trip plans.' },
        { gu: 'બજેટ કેલ્ક્યુલેટરથી ખર્ચનો અંદાજ કાઢો.', en: 'Estimate costs with the budget calculator.' },
        { gu: 'ખોરાક, સુવિધાઓ અને મુસાફરી સલામતીની માહિતી જુઓ.', en: 'Read about food, facilities and travel safety.' },
      ],
    },
    {
      h: { gu: 'અમે માહિતી કેવી રીતે તપાસીએ છીએ', en: 'How we check information' },
      p: [
        {
          gu: 'સ્થળ પેજ પર સ્ત્રોતની લિંક અને છેલ્લી તપાસની તારીખ બતાવવામાં આવે છે. શક્ય હોય ત્યાં અમે સત્તાવાર સ્ત્રોતનો ઉપયોગ કરીએ છીએ. ટિકિટ કે સમય જેવી વિગતો બદલાઈ શકે છે, તેથી મુસાફરી પહેલાં સત્તાવાર સ્ત્રોતથી ખાતરી કરો.',
          en: 'Place pages show a source link and the date they were last checked. Where possible we use official sources. Details such as tickets and timings can change, so please confirm with the official source before you travel.',
        },
      ],
    },
    {
      h: { gu: 'અમે શું નથી', en: 'What we are not' },
      p: [
        {
          gu: 'અમે કોઈ સરકારી કે સત્તાવાર પ્રવાસન સંસ્થા નથી. અમે ટિકિટ વેચતા નથી કે બુકિંગ કરતા નથી.',
          en: 'We are not a government or official tourism body. We do not sell tickets or make bookings.',
        },
      ],
    },
  ];

  const showMaker = Boolean(maker.name);

  return (
    <>
      <Banner
        title={tx({ gu: 'અમારા વિશે', en: 'About' })}
        subtitle={tx({ gu: 'આખા ગુજરાત માટેની પ્રવાસ માર્ગદર્શિકા.', en: 'A travel guide for Gujarat.' })}
      />
      <div className="wrap pg-legal" style={{ padding: '30px 16px', maxWidth: 760 }}>
        {sections.map((s) => (
          <section key={s.h.en} className="card stack" style={{ marginBottom: 18 }}>
            <h2 style={{ margin: 0 }}>{tx(s.h)}</h2>
            {s.p && s.p.map((para) => <p key={para.en} style={{ margin: 0 }}>{tx(para)}</p>)}
            {s.list && (
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {s.list.map((li) => <li key={li.en}>{tx(li)}</li>)}
              </ul>
            )}
          </section>
        ))}

        {showMaker && (
          <section className="card stack" style={{ marginBottom: 18 }}>
            <h2 style={{ margin: 0 }}>{tx({ gu: 'આ સાઇટ કોણે બનાવી', en: 'Who built this' })}</h2>
            <p style={{ margin: 0 }}>
              <strong>{maker.name}</strong>
              {(maker.roleEn || maker.roleGu) && <> · {tx({ gu: maker.roleGu || maker.roleEn, en: maker.roleEn || maker.roleGu })}</>}
            </p>
            {(maker.storyEn || maker.storyGu) && (
              <p style={{ margin: 0 }}>{tx({ gu: maker.storyGu || maker.storyEn, en: maker.storyEn || maker.storyGu })}</p>
            )}
          </section>
        )}

        <section className="card stack">
          <h2 style={{ margin: 0 }}>{tx({ gu: 'સુધારો કે સૂચન', en: 'Corrections and suggestions' })}</h2>
          <p style={{ margin: 0 }}>
            {tx({
              gu: 'કોઈ માહિતી ખોટી લાગે અથવા નવા સ્થળનું સૂચન હોય તો અમને જણાવો.',
              en: 'If something looks wrong, or you want to suggest a new place, let us know.',
            })}{' '}
            <Link href={paths.contact}>{tx({ gu: 'સંપર્ક કરો', en: 'Contact us' })}</Link>
            {email && <> · <a href={`mailto:${email}`}>{email}</a></>}
          </p>
        </section>
      </div>
    </>
  );
}

// Normal button: opens a chat with you.
// share={true}: opens WhatsApp so the visitor can send the current page to anyone.
export function WhatsAppButton({ share = false, label }) {
  const { tx } = useLang();
  const pathname = usePathname();

  if (!share && !links.whatsapp) return null;

  const pageUrl = SITE ? `${SITE.replace(/\/$/, '')}${pathname}` : '';
  const text = share
    ? `${tx({ gu: 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ પર આ જુઓ:', en: 'Have a look at this on Gujarat Travel Assistant:' })} ${pageUrl}`.trim()
    : tx({ gu: 'નમસ્તે, મને ગુજરાત પ્રવાસ વિશે પૂછવું છે.', en: 'Hello, I would like to ask about a Gujarat trip.' });

  const href = share
    ? `https://wa.me/?text=${encodeURIComponent(text)}`
    : `https://wa.me/${links.whatsapp}?text=${encodeURIComponent(text)}`;

  const defaultLabel = share
    ? { gu: 'WhatsApp પર શેર કરો', en: 'Share on WhatsApp' }
    : { gu: 'WhatsApp પર સંદેશ મોકલો', en: 'Message us on WhatsApp' };

  return (
    <a className="btn out" href={href} target="_blank" rel="noopener noreferrer">
      {tx(label || defaultLabel)}
    </a>
  );
}

const WA_ICON = <MessageCircle size={24} aria-hidden="true" />;

function pageInfo(pathname) {
  const url = SITE ? `${SITE.replace(/\/$/, '')}${pathname}` : '';
  return url;
}

// Floating button (mobile only, bottom right). Hidden when no WhatsApp number is set.
export function WhatsAppFloat() {
  const { tx } = useLang();
  const pathname = usePathname() || '/';
  if (!waNumber) return null;
  const url = pageInfo(pathname);
  const text = `${tx({ gu: 'નમસ્તે, મને ગુજરાત પ્રવાસ વિશે પૂછવું છે.', en: 'Hello, I would like to ask about a Gujarat trip.' })}${url ? ' ' + url : ''}`;
  return (
    <a className="wa-float" href={`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" aria-label={tx({ gu: 'WhatsApp પર સંદેશ મોકલો', en: 'Message us on WhatsApp' })}>
      {WA_ICON}
    </a>
  );
}

// Footer link. Hidden when no WhatsApp number is set.
export function WhatsAppFooterLink() {
  const { tx } = useLang();
  if (!waNumber) return null;
  return (
    <p>
      <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer">
        {tx({ gu: 'WhatsApp પર સંદેશ મોકલો', en: 'Message us on WhatsApp' })}
      </a>
    </p>
  );
}

// "Report a correction on WhatsApp" for a place page. Hidden when no WhatsApp number is set.
export function WhatsAppCorrection({ name }) {
  const { tx } = useLang();
  const pathname = usePathname() || '/';
  if (!waNumber) return null;
  const url = pageInfo(pathname);
  const text = `${tx({ gu: 'સુધારો સૂચવવો છે – પેજ:', en: 'Correction for this page:' })} ${name}${url ? ' ' + url : ''}\n`;
  return (
    <p style={{ margin: '8px 0 0' }}>
      <a className="btn out sm" href={`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">
        {tx({ gu: 'WhatsApp પર સુધારો જણાવો', en: 'Report a correction on WhatsApp' })}
      </a>
    </p>
  );
}

export function SocialLinks() {
  const { tx } = useLang();

  const items = [
    { key: 'instagram', url: links.instagram, label: 'Instagram' },
    { key: 'facebook', url: links.facebook, label: 'Facebook' },
    { key: 'youtube', url: links.youtube, label: 'YouTube' },
  ].filter((i) => i.url);

  if (items.length === 0) return null;

  return (
    <nav aria-label={tx({ gu: 'સોશિયલ મીડિયા', en: 'Social media' })} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {items.map((i) => (
        <a key={i.key} href={i.url} target="_blank" rel="noopener noreferrer">
          {i.label}
        </a>
      ))}
    </nav>
  );
}
