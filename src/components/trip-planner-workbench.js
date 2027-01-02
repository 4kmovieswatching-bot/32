'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CalendarDays, Check, ChevronDown, ChevronUp, ClipboardList, Copy, Download, GripVertical, MapPin, MapPinned, MessageCircle, Plus, Printer, Save, Trash2, Wallet, X } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { useTrip } from '../lib/trip';
import { destinations } from '../data/destinations';
import { destPath } from '../lib/paths';

const TEXT = {
  back:{en:'Back to Trip Planner',gu:'ટ્રિપ પ્લાનર પર પાછા જાઓ'},
  title:{en:'Make this journey yours',gu:'આ સફરને તમારી રીતે ગોઠવો'},
  intro:{en:'Arrange your days, keep your travel details together and take your plan with you.',gu:'દિવસો ગોઠવો, પ્રવાસની વિગતો એક જગ્યાએ રાખો અને તમારી ટ્રિપ સાથે રાખો.'},
  itinerary:{en:'Day by day',gu:'દિવસ પ્રમાણે'},
  budget:{en:'Budget',gu:'બજેટ'},
  bookings:{en:'Bookings & notes',gu:'બુકિંગ અને નોંધ'},
  checklist:{en:'Checklist',gu:'ચેકલિસ્ટ'},
  map:{en:'Map preview',gu:'નકશાની ઝલક'},
  allDays:{en:'All trip days',gu:'બધા દિવસો'},
  mapDay:{en:'Show on map',gu:'નકશા પર બતાવો'},
  mapEmpty:{en:'Add a place to see it on the map.',gu:'નકશા પર જોવા માટે કોઈ સ્થળ ઉમેરો.'},
  tripName:{en:'Trip name',gu:'પ્રવાસનું નામ'},
  startDate:{en:'Start date',gu:'શરૂઆતની તારીખ'},
  travellers:{en:'Travellers',gu:'પ્રવાસીઓ'},
  days:{en:'Trip days',gu:'પ્રવાસના દિવસો'},
  mode:{en:'Travel mode',gu:'મુસાફરીનું માધ્યમ'},
  driving:{en:'Driving',gu:'કાર / બાઈક'},
  transit:{en:'Public transport',gu:'જાહેર પરિવહન'},
  walking:{en:'Walking',gu:'ચાલીને'},
  bicycling:{en:'Cycling',gu:'સાઇકલ દ્વારા'},
  day:{en:'Day',gu:'દિવસ'},
  addPlaces:{en:'Add places',gu:'સ્થળો ઉમેરો'},
  search:{en:'Search all 61 destinations',gu:'બધા 61 સ્થળોમાં શોધો'},
  dragHint:{en:'Drag a place to another day or use the arrows to reorder.',gu:'સ્થળને બીજા દિવસમાં ખેંચો અથવા ક્રમ બદલવા તીરનો ઉપયોગ કરો.'},
  openMaps:{en:'Open live directions in Google Maps',gu:'Google Maps માં લાઇવ દિશા જુઓ'},
  mapDisclaimer:{en:'The map previews the first stop in the selected view. The stop list follows your selected day; open Google Maps for the complete route and live distance and travel time.',gu:'નકશામાં પસંદ કરેલા દિવસનું પ્રથમ સ્થળ દેખાય છે અને બાજુની યાદીમાં તે દિવસનાં બધા સ્થળો છે. સંપૂર્ણ રૂટ, લાઇવ અંતર અને મુસાફરીનો સમય જોવા Google Maps ખોલો.'},
  transport:{en:'Transport',gu:'મુસાફરી'},
  stay:{en:'Stay',gu:'રહેવાનું'},
  food:{en:'Food',gu:'જમવાનું'},
  tickets:{en:'Tickets & entry',gu:'ટિકિટ અને પ્રવેશ'},
  other:{en:'Other',gu:'અન્ય'},
  total:{en:'Estimated total',gu:'અંદાજિત કુલ'},
  perPerson:{en:'Per person',gu:'દરેક વ્યક્તિ દીઠ'},
  budgetNote:{en:'Enter your own estimates. These are your planning figures, not verified local prices.',gu:'તમારા પોતાના અંદાજ દાખલ કરો. આ આયોજન માટેના આંકડા છે, ચકાસેલા સ્થાનિક દર નથી.'},
  bookingName:{en:'Hotel / transport / activity',gu:'હોટેલ / મુસાફરી / પ્રવૃત્તિ'},
  confirmation:{en:'Booking reference',gu:'બુકિંગ રેફરન્સ'},
  bookingDate:{en:'Date / time',gu:'તારીખ / સમય'},
  bookingContact:{en:'Contact / website',gu:'સંપર્ક / વેબસાઇટ'},
  addBooking:{en:'Add booking',gu:'બુકિંગ ઉમેરો'},
  notes:{en:'Travel notes',gu:'પ્રવાસ નોંધ'},
  notesPlaceholder:{en:'Important details, addresses, things to remember…',gu:'મહત્વની વિગતો, સરનામાં અને યાદ રાખવાની બાબતો…'},
  emergency:{en:'Emergency contact',gu:'કટોકટી સંપર્ક'},
  contactName:{en:'Name',gu:'નામ'},
  contactPhone:{en:'Phone number',gu:'ફોન નંબર'},
  packing:{en:'Packing & to-do list',gu:'સામાન અને કરવાનાં કામ'},
  addTask:{en:'Add checklist item',gu:'ચેકલિસ્ટમાં ઉમેરો'},
  taskPlaceholder:{en:'Add an item…',gu:'કોઈ વસ્તુ ઉમેરો…'},
  save:{en:'Saved on this device',gu:'આ ડિવાઇસમાં સેવ થયું'},
  saveHint:{en:'Your draft is stored in this browser. It is not uploaded to an account.',gu:'તમારો ડ્રાફ્ટ આ બ્રાઉઝરમાં જ સંગ્રહાય છે. કોઈ એકાઉન્ટમાં અપલોડ થતો નથી.'},
  pdf:{en:'Print trip',gu:'ટ્રિપ પ્રિન્ટ કરો'},
  export:{en:'Download trip details (.txt)',gu:'ટ્રિપની વિગતો ડાઉનલોડ કરો (.txt)'},
  copyShare:{en:'Copy share text',gu:'શેર લખાણ કૉપી કરો'},
  whatsapp:{en:'Share on WhatsApp',gu:'WhatsApp પર શેર કરો'},
  add:{en:'Add place',gu:'સ્થળ ઉમેરો'},
  added:{en:'Added',gu:'ઉમેર્યું'},
  remove:{en:'Remove',gu:'દૂર કરો'},
  empty:{en:'Choose places to build your route.',gu:'તમારો રૂટ બનાવવા સ્થળો પસંદ કરો.'},
  max:{en:'You can plan up to 10 stops in one route. Split longer trips by day.',gu:'એક રૂટમાં વધુમાં વધુ 10 સ્થળો રાખો. લાંબી ટ્રિપને દિવસ પ્રમાણે વહેંચો.'},
  noPlaces:{en:'No matching destinations.',gu:'મેળ ખાતાં સ્થળો મળ્યાં નથી.'},
  dayMap:{en:'Map this day',gu:'આ દિવસનો નકશો'},
  dayEmpty:{en:'Drop places here or add them from the list.',gu:'સ્થળોને અહીં ખેંચો અથવા યાદીમાંથી ઉમેરો.'},
  saved:{en:'Your trip plan is saved on this device.',gu:'તમારો પ્રવાસ આ ડિવાઇસમાં સેવ થયો છે.'},
  route:{en:'Route',gu:'રૂટ'},
  daysCount:{en:'days',gu:'દિવસ'},
  placesCount:{en:'places',gu:'સ્થળો'},
  addDay:{en:'Add a day',gu:'એક દિવસ ઉમેરો'},
  clear:{en:'Clear trip',gu:'ટ્રિપ સાફ કરો'},
  noBudget:{en:'No budget entered yet',gu:'હજુ બજેટ દાખલ કર્યું નથી'},
  copied:{en:'Share link copied',gu:'શેર લિંક કૉપી થઈ'},
  addToMyTrip:{en:'Add places to My Trip',gu:'સ્થળો My Trip માં ઉમેરો'},
  addedToMyTrip:{en:'Places added to My Trip.',gu:'સ્થળો My Trip માં ઉમેરાઈ ગયાં.'},
  myTrip:{en:'Open My Trip',gu:'My Trip ખોલો'},
  budgetCalculator:{en:'Detailed Budget Calculator',gu:'વિગતવાર બજેટ કેલ્ક્યુલેટર'},
};
const t = (obj,lang) => obj[lang] || obj.en;
const currency = (value) => '₹' + Math.round(Number(value || 0)).toLocaleString('en-IN');
const factText = (fact,lang) => {
  if (!fact) return '';
  const value = fact.text?.[lang] ?? fact.text?.en ?? fact.items?.[lang] ?? fact.items?.en ?? '';
  return Array.isArray(value) ? value.join(' · ') : (typeof value === 'string' ? value : '');
};
const mapUrl = (places,mode) => {
  const clean = places.filter(Boolean);
  if (!clean.length) return 'https://www.google.com/maps';
  const params = new URLSearchParams({api:'1',origin:clean[0],destination:clean[clean.length-1],travelmode:mode || 'driving'});
  if (clean.length > 2) params.set('waypoints',clean.slice(1,-1).join('|'));
  return 'https://www.google.com/maps/dir/?' + params.toString();
};
const defaultTasks = [
  {id:'id-proof',label:{en:'Carry ID proof and booking confirmations',gu:'ઓળખપત્ર અને બુકિંગ કન્ફર્મેશન સાથે રાખો'},done:false},
  {id:'medicines',label:{en:'Pack medicines and basic first aid',gu:'દવાઓ અને પ્રાથમિક સારવારની કિટ રાખો'},done:false},
  {id:'chargers',label:{en:'Pack phone charger and power bank',gu:'ફોન ચાર્જર અને પાવર બેંક રાખો'},done:false},
  {id:'clothes',label:{en:'Pack weather-appropriate clothes',gu:'હવામાન મુજબ કપડાં રાખો'},done:false},
  {id:'water',label:{en:'Carry drinking water and reusable bottle',gu:'પીવાનું પાણી અને ફરી વાપરી શકાય તેવી બોટલ રાખો'},done:false},
  {id:'tickets',label:{en:'Reconfirm opening hours, tickets and permits',gu:'ખુલવાના સમય, ટિકિટ અને પરમિટ ફરી તપાસો'},done:false},
  {id:'transport',label:{en:'Confirm transport and accommodation',gu:'મુસાફરી અને રહેવાની વ્યવસ્થા કન્ફર્મ કરો'},done:false},
];
const blankBudget = {transport:'',stay:'',food:'',tickets:'',other:''};

export function TripPlannerWorkbench({initialStops=[],initialDays=2,initialTitle=null,initialPlanSlug=''}) {
  const {lang,lp} = useLang();
  const {toggle:toggleMyTrip,setInfo:setMyTripInfo} = useTrip();
  const tx = (obj) => t(obj,lang);
  const validInitial = initialStops.filter((s) => destinations.some((d) => d.slug === s.slug));
  const [stops,setStops] = useState(validInitial.map((s,i) => ({slug:s.slug,day:Math.max(0,Number(s.day)||0),id:s.slug+'-'+i})));
  const [days,setDays] = useState(Math.max(1,Math.min(14,Number(initialDays)||2)));
  const [tab,setTab] = useState('itinerary');
  const [tripName,setTripName] = useState(initialTitle ? t(initialTitle,lang) : (lang==='gu'?'મારી ગુજરાત સફર':'My Gujarat Journey'));
  const [startDate,setStartDate] = useState('');
  const [travellers,setTravellers] = useState(2);
  const [mode,setMode] = useState('driving');
  const [placeQuery,setPlaceQuery] = useState('');
  const [showPlaces,setShowPlaces] = useState(false);
  const [budget,setBudget] = useState(blankBudget);
  const [bookings,setBookings] = useState([]);
  const [notes,setNotes] = useState('');
  const [emergencyName,setEmergencyName] = useState('');
  const [emergencyPhone,setEmergencyPhone] = useState('');
  const [tasks,setTasks] = useState(defaultTasks);
  const [newTask,setNewTask] = useState('');
  const [dragging,setDragging] = useState(null);
  const [hydrated,setHydrated] = useState(false);
  const [saved,setSaved] = useState(false);
  const [shareStatus,setShareStatus] = useState('');
  const [addedToMyTrip,setAddedToMyTrip] = useState(false);
  const [mapOpen,setMapOpen] = useState(false);
  const [mapDay,setMapDay] = useState('all');
  const storageKey = 'gujarat-trip-planner-v2-' + (initialPlanSlug || (initialStops.length ? initialStops.map((s)=>s.slug).join('-') : 'custom'));
  const bySlug = useMemo(() => new Map(destinations.map((d) => [d.slug,d])),[]);
  const orderedPlaces = stops.map((s) => bySlug.get(s.slug)).filter(Boolean);
  const query = placeQuery.trim().toLowerCase();
  const availablePlaces = destinations.filter((d) => !stops.some((s) => s.slug===d.slug) && (!query || [d.name.en,d.name.gu,d.district.en,d.district.gu].join(' ').toLowerCase().includes(query)));
  const grouped = Array.from({length:days},(_,i) => stops.filter((s) => s.day===i));
  const allMapUrl = mapUrl(orderedPlaces.map((p) => p.mapsQuery),mode);
  const mapStops = mapDay === 'all' ? orderedPlaces : (grouped[Number(mapDay)] || []).map((s) => bySlug.get(s.slug)).filter(Boolean);
  // The embedded map is a stable place preview; the adjacent list and Maps link carry the selected day route.
  const mapEmbedUrl = 'https://maps.google.com/maps?q=' + encodeURIComponent(mapStops[0]?.mapsQuery || 'Gujarat, India') + '&output=embed';
  const visibleMapUrl = mapUrl(mapStops.map((p)=>p.mapsQuery),mode);
  const totalBudget = Object.values(budget).reduce((sum,v) => sum + Math.max(0,Number(v)||0),0);
  const perPerson = travellers > 0 ? totalBudget/travellers : totalBudget;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const data = JSON.parse(raw);
        const storedDays = Number.isFinite(Number(data.days)) ? Math.max(1,Math.min(14,Number(data.days))) : Math.max(1,Math.min(14,Number(initialDays)||2));
        if (Array.isArray(data.stops)) setStops(data.stops.filter((s) => s && bySlug.has(s.slug)).map((s,i) => ({slug:s.slug,day:Math.max(0,Math.min(storedDays-1,Number(s.day)||0)),id:s.id || s.slug+'-'+i})));
        setDays(storedDays);
        if (typeof data.tripName==='string') setTripName(data.tripName);
        if (typeof data.startDate==='string') setStartDate(data.startDate);
        if (Number.isFinite(Number(data.travellers))) setTravellers(Math.max(1,Math.min(50,Number(data.travellers))));
        if (['driving','transit','walking','bicycling'].includes(data.mode)) setMode(data.mode);
        if (data.budget && typeof data.budget==='object') setBudget(Object.fromEntries(Object.keys(blankBudget).map((key)=>[key,String(data.budget[key] ?? '')])));
        if (Array.isArray(data.bookings)) setBookings(data.bookings.filter((b)=>b && typeof b==='object').map((b,i)=>({id:String(b.id || 'booking-'+i),name:String(b.name || ''),reference:String(b.reference || ''),date:String(b.date || ''),contact:String(b.contact || '')})));
        if (typeof data.notes==='string') setNotes(data.notes);
        if (typeof data.emergencyName==='string') setEmergencyName(data.emergencyName);
        if (typeof data.emergencyPhone==='string') setEmergencyPhone(data.emergencyPhone);
        if (Array.isArray(data.tasks)) setTasks(data.tasks.filter((task)=>task && typeof task==='object' && task.id).map((task)=>({...task,done:!!task.done,label:task.label || ''})));
      }
    } catch {}
    setHydrated(true);
  },[storageKey,bySlug]);

  useEffect(() => {
    if (!hydrated) return;
    const data = {stops,days,tripName,startDate,travellers,mode,budget,bookings,notes,emergencyName,emergencyPhone,tasks};
    try {
      window.localStorage.setItem(storageKey,JSON.stringify(data));
      setSaved(true);
    } catch { setSaved(false); }
  },[hydrated,storageKey,stops,days,tripName,startDate,travellers,mode,budget,bookings,notes,emergencyName,emergencyPhone,tasks]);

  const changeDays = (next) => {
    const safe = Math.max(1,Math.min(14,Number(next)||1));
    setDays(safe);
    setStops((current) => current.map((s) => ({...s,day:Math.min(s.day,safe-1)})));
    if (mapDay !== 'all' && Number(mapDay) >= safe) setMapDay('all');
  };
  const addPlace = (slug) => {
    if (stops.length >= 10 || stops.some((s) => s.slug===slug)) return;
    setStops((current) => [...current,{slug,day:Math.max(0,Math.min(days-1,current.length ? current[current.length-1].day : 0)),id:slug+'-'+Date.now()}]);
  };
  const removePlace = (slug) => setStops((current) => current.filter((s) => s.slug!==slug));
  const movePlace = (slug,targetDay,targetSlug=null) => {
    setStops((current) => {
      const moving = current.find((s) => s.slug===slug);
      if (!moving) return current;
      const rest = current.filter((s) => s.slug!==slug);
      const updated = {...moving,day:targetDay};
      const targetIndex = targetSlug ? rest.findIndex((s) => s.slug===targetSlug) : -1;
      if (targetIndex >= 0) rest.splice(targetIndex,0,updated);
      else {
        const lastInDay = rest.reduce((found,s,i) => s.day===targetDay ? i+1 : found,-1);
        rest.splice(lastInDay>=0 ? lastInDay : rest.length,0,updated);
      }
      return rest;
    });
  };
  const shiftPlace = (slug,delta) => setStops((current) => {
    const i = current.findIndex((s) => s.slug===slug);
    if (i<0) return current;
    const sameDay = current.map((s,index)=>s.day===current[i].day?index:-1).filter((index)=>index>=0);
    const localIndex = sameDay.indexOf(i);
    const j = sameDay[localIndex+delta];
    if (j===undefined) return current;
    const next=[...current]; [next[i],next[j]]=[next[j],next[i]]; return next;
  });
  const dayMap = (dayIndex) => mapUrl(grouped[dayIndex].map((s) => bySlug.get(s.slug)?.mapsQuery),mode);
  const addBooking = () => setBookings((current) => [...current,{id:String(Date.now()),name:'',reference:'',date:'',contact:''}]);
  const updateBooking = (id,key,value) => setBookings((current) => current.map((b) => b.id===id ? {...b,[key]:value} : b));
  const addTask = () => { if (!newTask.trim()) return; setTasks((current) => [...current,{id:'custom-'+Date.now(),label:{en:newTask,gu:newTask},done:false}]); setNewTask(''); };
  const toggleTask = (id) => setTasks((current) => current.map((task) => task.id===id ? {...task,done:!task.done} : task));
  const shareText = () => {
    const gu = lang === 'gu';
    const lines = [
      tripName,
      startDate ? (gu ? 'તારીખ: ' : 'Start date: ') + startDate : '',
      (gu ? 'પ્રવાસીઓ: ' : 'Travellers: ') + travellers,
      ...grouped.map((group,i) => (gu ? 'દિવસ ' : 'Day ') + (i+1) + ': ' + group.map((s) => bySlug.get(s.slug)?.name[lang] || s.slug).join(', ')).filter((line) => line.split(': ')[1]),
      gu ? 'બજેટની વિગત:' : 'Budget breakdown:',
      ...Object.entries(budget).filter(([,value]) => Number(value) > 0).map(([key,value]) => tx(TEXT[key]) + ': ' + currency(value)),
      (gu ? 'અંદાજિત કુલ: ' : 'Estimated total: ') + currency(totalBudget),
      (gu ? 'દરેક વ્યક્તિ દીઠ: ' : 'Per person: ') + currency(perPerson),
      bookings.length ? (gu ? 'બુકિંગ:' : 'Bookings:') : '',
      ...bookings.map((b) => [b.name,b.reference,b.date,b.contact].filter(Boolean).join(' · ')).filter(Boolean),
      notes ? (gu ? 'નોંધ: ' : 'Notes: ') + notes : '',
      (gu ? 'Google Maps રૂટ: ' : 'Google Maps route: ') + allMapUrl,
    ];
    return lines.filter(Boolean).join('\n');
  };
  const copyShareText = async () => {
    const text = shareText();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      setShareStatus('copied');
    } catch {
      setShareStatus('failed');
    }
  };
  const shareWhatsApp = () => {
    const url = 'https://wa.me/?text=' + encodeURIComponent(shareText());
    const popup = window.open(url, '_blank');
    if (popup) {
      popup.opener = null;
      setShareStatus('opened');
    } else {
      copyShareText();
    }
  };
  const exportTrip = () => {
    const checklist = tasks.map((task) => (task.done ? '[x] ' : '[ ] ') + (typeof task.label === 'string' ? task.label : tx(task.label)));
    const emergency = [emergencyName, emergencyPhone].filter(Boolean).join(' · ');
    const content = [
      shareText(),
      '',
      tx(TEXT.emergency) + ': ' + (emergency || '—'),
      '',
      tx(TEXT.checklist) + ':',
      ...(checklist.length ? checklist : ['—']),
    ].join('\n');
    const blob = new Blob(['\\uFEFF', content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const safeName = (tripName || 'gujarat-trip').trim().replace(/[^a-z0-9\\u0A80-\\u0AFF-]+/gi, '-').replace(/^-+|-+$/g, '') || 'gujarat-trip';
    anchor.href = url;
    anchor.download = safeName + '.txt';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const printTrip = () => window.print();

  const addToMyTrip = () => {
    const slugs = Array.from(new Set(stops.map((stop) => stop.slug)));
    if (!slugs.length) return;
    slugs.forEach((slug) => toggleMyTrip(slug, true));
    setMyTripInfo({date:startDate,trav:String(travellers)});
    setAddedToMyTrip(true);
  };

  return (
    <main className="tp-workbench">
      <header className="tp-workbench-header">
        <div className="tp-workbench-shell">
          <Link href={lp('/trip-planner')} className="tp-workbench-back"><ArrowLeft size={16}/>{tx(TEXT.back)}</Link>
          <div className="tp-workbench-title-row">
            <div><span className="tp-workbench-kicker">YOUR TRIP, BEAUTIFULLY ORGANISED</span><h1>{tx(TEXT.title)}</h1><p>{tx(TEXT.intro)}</p></div>
            <div className="tp-save-status"><Save size={16}/><span>{saved ? tx(TEXT.save) : tx(TEXT.saveHint)}</span></div>
          </div>
          <div className="tp-trip-meta-form">
            <label>{tx(TEXT.tripName)}<input value={tripName} onChange={(e)=>setTripName(e.target.value)} /></label>
            <label><span><CalendarDays size={14}/>{tx(TEXT.startDate)}</span><input type="date" value={startDate} onChange={(e)=>setStartDate(e.target.value)} /></label>
            <label>{tx(TEXT.travellers)}<input type="number" min="1" max="50" value={travellers} onChange={(e)=>setTravellers(Math.max(1,Math.min(50,Number(e.target.value)||1)))} /></label>
            <label>{tx(TEXT.days)}<select value={days} onChange={(e)=>changeDays(e.target.value)}>{Array.from({length:14},(_,i)=>i+1).map((n)=><option key={n} value={n}>{n} {tx(TEXT.daysCount)}</option>)}</select></label>
            <label>{tx(TEXT.mode)}<select value={mode} onChange={(e)=>setMode(e.target.value)}><option value="driving">{tx(TEXT.driving)}</option><option value="transit">{tx(TEXT.transit)}</option><option value="walking">{tx(TEXT.walking)}</option><option value="bicycling">{tx(TEXT.bicycling)}</option></select></label>
          </div>
          <div className="tp-workbench-integrations">
            <button type="button" className="tp-outline-button" onClick={addToMyTrip} disabled={!stops.length}>{tx(TEXT.addToMyTrip)}</button>
            <Link className="tp-outline-button" href={lp('/my-trip')}>{tx(TEXT.myTrip)} <ArrowUpRight size={14}/></Link>
            <Link className="tp-outline-button" href={lp('/budget-calculator')}>{tx(TEXT.budgetCalculator)} <ArrowUpRight size={14}/></Link>
            {addedToMyTrip ? <span role="status">{tx(TEXT.addedToMyTrip)}</span> : null}
          </div>
        </div>
      </header>

      <div className="tp-workbench-shell tp-workbench-layout">
        <section className="tp-workbench-main">
          <nav className="tp-workbench-tabs" aria-label="Trip planning sections">
            {['itinerary','budget','bookings','checklist'].map((id)=> <button key={id} type="button" className={tab===id?'active':''} onClick={()=>setTab(id)}>{tx(TEXT[id])}</button>)}
          </nav>

          {tab==='itinerary' ? <section className="tp-workbench-panel">
            <div className="tp-panel-heading"><div><span>01 / YOUR ROUTE</span><h2>{tx(TEXT.itinerary)}</h2></div><button type="button" className="tp-outline-button" onClick={()=>setShowPlaces((v)=>!v)}><Plus size={15}/>{tx(TEXT.addPlaces)}</button></div>
            <p className="tp-workbench-hint">{tx(TEXT.dragHint)}</p>
            {grouped.map((group,dayIndex)=> <section className="tp-workbench-day" key={dayIndex} onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>{e.preventDefault();if(dragging)movePlace(dragging,dayIndex);setDragging(null);}}>
              <div className="tp-workbench-day-head"><div><span>{tx(TEXT.day)} {String(dayIndex+1).padStart(2,'0')}</span><h3>{lang==='gu'?'દિવસ '+(dayIndex+1):'Day '+(dayIndex+1)}</h3></div><a href={dayMap(dayIndex)} target="_blank" rel="noreferrer"><MapPinned size={14}/>{tx(TEXT.dayMap)} <ArrowUpRight size={13}/></a></div>
              {startDate ? (() => { const dayDate = new Date(startDate + 'T00:00:00Z'); dayDate.setUTCDate(dayDate.getUTCDate() + dayIndex); const weekday = dayDate.getUTCDay(); const md = (dayDate.getUTCMonth()+1)*100+dayDate.getUTCDate(); const slugs = new Set(group.map((item)=>item.slug)); const warnings = []; if(slugs.has('statue-of-unity') && weekday===1) warnings.push(lang==='gu'?'સ્ટેચ્યુ ઓફ યુનિટી સોમવારે બંધ રહે છે.':'The Statue of Unity is closed on Mondays.'); if(slugs.has('gir-national-park') && md>=616 && md<=1015) warnings.push(lang==='gu'?'ગીર જંગલ સફારી 16 જૂનથી 15 ઓક્ટોબર સુધી બંધ છે.':'Gir Jungle Safari is closed 16 June–15 October.'); if(slugs.has('gir-national-park') && weekday===3) warnings.push(lang==='gu'?'દેવળિયા સફારી પાર્ક દર બુધવારે બંધ છે; ગીર જંગલ સફારીની ઉપલબ્ધતા અલગથી સત્તાવાર પોર્ટલ પર તપાસો.':'Devalia Safari Park is closed every Wednesday; check Gir Jungle Safari availability separately on the official portal.'); if(slugs.has('ambardi-safari-park') && weekday===2) warnings.push(lang==='gu'?'આંબરડી સફારી પાર્ક દર મંગળવારે બંધ છે.':'Ambardi Safari Park is closed every Tuesday.'); if(slugs.has('surat-city') && weekday===1) warnings.push(lang==='gu'?'સુરતનો કિલ્લો અને સાયન્સ સેન્ટર સોમવારે બંધ રહે છે; કિલ્લો કેટલીક જાહેર રજાઓએ પણ બંધ હોઈ શકે છે.':'Surat Fort and Science Centre are closed on Mondays; the Fort may also close on some public holidays.'); if(slugs.has('ahmedabad') && weekday===1) warnings.push(lang==='gu'?'કાંકરિયા લેકફ્રન્ટ અને કમલા નેહરુ ઝૂ સોમવારે બંધ રહે છે.':'Kankaria Lakefront and Kamla Nehru Zoo are closed on Mondays.'); if(slugs.has('vadodara') && weekday===1) warnings.push(lang==='gu'?'લક્ષ્મી વિલાસ પેલેસ સોમવારે બંધ રહે છે.':'Laxmi Vilas Palace is closed on Mondays.'); if(slugs.has('prabhas-patan-museum') && (weekday===3 || (weekday===6 && [2,4].includes(Math.ceil(dayDate.getUTCDate()/7)))) ) warnings.push(lang==='gu'?'પ્રભાસ પાટણ મ્યુઝિયમ દર બુધવારે અને મહિનાના બીજા તથા ચોથા શનિવારે બંધ રહે છે.':'Prabhas Patan Museum is closed every Wednesday and on the second and fourth Saturday of each month.'); if(slugs.has('junagadh-girnar') && md>=616 && md<=1015) warnings.push(lang==='gu'?'ગિરનાર નેચર સફારી 16 જૂનથી 15 ઑક્ટોબર સુધી બંધ રહે છે; ગિરનાર ટેકરી/મંદિરોના નિયમો અલગ છે.':'Girnar Nature Safari is closed 16 June–15 October; Girnar Hill and temple access have separate rules.'); if(slugs.has('watson-museum') && (weekday===3 || (weekday===6 && [2,4].includes(Math.ceil(dayDate.getUTCDate()/7)))) ) warnings.push(lang==='gu'?'વૉટસન મ્યુઝિયમ દર બુધવારે અને મહિનાના બીજા તથા ચોથા શનિવારે બંધ રહે છે.':'Watson Museum is closed every Wednesday and on the second and fourth Saturday of each month.'); if(slugs.has('little-rann-wild-ass-sanctuary') && md>=616 && md<=1015) warnings.push(lang==='gu'?'નાનું રણ જંગલી ગધેડા અભયારણ્ય માટે સાઇટની માહિતી મુજબ મુલાકાતની ઋતુ 16 ઑક્ટોબરથી 15 જૂન છે; 16 જૂનથી 15 ઑક્ટોબર માટે સ્થાનિક વન વિભાગ પાસે પ્રવેશની પુષ્ટિ કરો.':'The site lists the Little Rann Wild Ass Sanctuary visiting season as 16 October–15 June; confirm access with the Forest Department for 16 June–15 October.'); if(slugs.has('lothal')) warnings.push(lang==='gu'?'લોથલ મ્યુઝિયમની હાલની સ્થિતિની પુષ્ટિ જરૂરી છે: ASIના 11 જૂન 2024ના આદેશમાં જૂના મ્યુઝિયમ ભવનને ખાલી કરવાનો નિર્દેશ હતો. ગુજરાત ટુરિઝમની યાદી શુક્રવારે બંધ બતાવે છે; મુલાકાત પહેલાં હાલનું સ્થળ, સમય અને ફી ASI/સ્થાનિક અધિકારી પાસેથી તપાસો.':'Lothal museum status needs confirmation: an ASI order dated 11 June 2024 directed the old museum building to be vacated. Gujarat Tourism lists Friday closure; confirm the current location, hours and fee with ASI/local authorities before visiting.'); return warnings.length ? <div className="tp-workbench-day-warning" role="alert">{warnings.map((w)=><p key={w}>{w}</p>)}</div> : null; })() : null}
              {group.length ? group.map((stop,index)=>{
                const place=bySlug.get(stop.slug);
                if(!place) return null;
                const visitNotes = [
                  {label:lang==='gu'?'મુલાકાતનો સમય':'Visiting hours',value:factText(place.facts?.ticketTiming,lang)},
                  {label:lang==='gu'?'મોસમ અને શ્રેષ્ઠ સમય':'Season & best time',value:factText(place.facts?.bestTime,lang)},
                  {label:lang==='gu'?'સલામતી':'Safety',value:factText(place.facts?.safety,lang)},
                ].filter((item)=>item.value);
                return <article className={'tp-workbench-stop '+(dragging===stop.slug?'dragging':'')} key={stop.id} draggable onDragStart={()=>setDragging(stop.slug)} onDragEnd={()=>setDragging(null)} onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>{e.preventDefault();e.stopPropagation();if(dragging)movePlace(dragging,dayIndex,stop.slug);setDragging(null);}}>
                  <span className="tp-stop-grip" aria-label="Drag to reorder"><GripVertical size={16}/></span>
                  <div className="tp-stop-number">{index+1}</div>
                  <div className="tp-stop-copy"><b>{place.name[lang]}</b><small>{place.district[lang]}</small><Link href={lp(destPath(place.slug))}>{lang==='gu'?'સ્થળની વિગત જુઓ':'Explore destination'} <ArrowUpRight size={12}/></Link>{visitNotes.length ? <details className="tp-stop-visit-tips"><summary>{lang==='gu'?'મુલાકાત પહેલાંની માહિતી':'Timing, season & safety notes'}</summary>{visitNotes.map((note)=><p key={note.label}><b>{note.label}:</b> {note.value}</p>)}</details> : null}</div>
                  <div className="tp-stop-actions"><select className="tp-stop-day-select" aria-label="Move to day" value={stop.day} onChange={(e)=>movePlace(stop.slug,Number(e.target.value))}>{Array.from({length:days},(_,dayIndex)=><option key={dayIndex} value={dayIndex}>{tx(TEXT.day)} {dayIndex+1}</option>)}</select><button type="button" aria-label="Move up" onClick={()=>shiftPlace(stop.slug,-1)}><ChevronUp size={15}/></button><button type="button" aria-label="Move down" onClick={()=>shiftPlace(stop.slug,1)}><ChevronDown size={15}/></button><button type="button" aria-label="Remove place" onClick={()=>removePlace(stop.slug)}><X size={15}/></button></div>
                </article>;
              }) : <div className="tp-workbench-day-empty">{tx(TEXT.dayEmpty)}</div>}
            </section>)}
            {stops.length===0 ? <div className="tp-workbench-empty"><MapPin size={24}/><b>{tx(TEXT.empty)}</b></div> : null}
            {days<14 ? <button type="button" className="tp-add-day" onClick={()=>changeDays(days+1)}><Plus size={15}/>{tx(TEXT.addDay)}</button> : null}
            {stops.length>=10 ? <p className="tp-workbench-hint">{tx(TEXT.max)}</p> : null}
            {showPlaces ? <div className="tp-place-picker"><div className="tp-picker-head"><b>{tx(TEXT.addPlaces)}</b><button type="button" onClick={()=>setShowPlaces(false)} aria-label="Close"><X size={17}/></button></div><div className="tp-picker-search"><MapPin size={16}/><input value={placeQuery} onChange={(e)=>setPlaceQuery(e.target.value)} placeholder={tx(TEXT.search)}/></div><div className="tp-picker-grid">{availablePlaces.map((place)=><button type="button" key={place.slug} onClick={()=>addPlace(place.slug)} disabled={stops.length>=10}><span><b>{place.name[lang]}</b><small>{place.district[lang]}</small></span><Plus size={16}/></button>)}</div>{availablePlaces.length===0?<p>{tx(TEXT.noPlaces)}</p>:null}<small>{tx(TEXT.max)}</small></div>:null}
          </section> : null}

          {tab==='budget' ? <section className="tp-workbench-panel">
            <div className="tp-panel-heading"><div><span>02 / COST PLANNING</span><h2>{tx(TEXT.budget)}</h2></div><Wallet size={22}/></div>
            <p className="tp-workbench-hint">{tx(TEXT.budgetNote)}</p>
            <div className="tp-budget-grid">
              {Object.keys(blankBudget).map((key)=><label key={key}>{tx(TEXT[key])}<div className="tp-money-input"><span>₹</span><input type="number" min="0" step="100" value={budget[key]} onChange={(e)=>setBudget((b)=>({...b,[key]:e.target.value}))} placeholder="0"/></div></label>)}
            </div>
            <div className="tp-budget-summary"><div><span>{tx(TEXT.total)}</span><b>{currency(totalBudget)}</b></div><div><span>{tx(TEXT.perPerson)}</span><b>{currency(perPerson)}</b></div></div>
            {totalBudget===0 ? <p className="tp-workbench-hint">{tx(TEXT.noBudget)}</p>:null}
          </section>:null}

          {tab==='bookings' ? <section className="tp-workbench-panel">
            <div className="tp-panel-heading"><div><span>03 / TRAVEL DETAILS</span><h2>{tx(TEXT.bookings)}</h2></div><ClipboardList size={22}/></div>
            {bookings.map((booking)=><div className="tp-booking-card" key={booking.id}>
              <div className="tp-booking-card-head"><b>{booking.name || (lang==='gu'?'નવું બુકિંગ':'New booking')}</b><button type="button" onClick={()=>setBookings((b)=>b.filter((x)=>x.id!==booking.id))} aria-label="Remove booking"><Trash2 size={15}/></button></div>
              <label>{tx(TEXT.bookingName)}<input value={booking.name} onChange={(e)=>updateBooking(booking.id,'name',e.target.value)}/></label>
              <div className="tp-booking-fields"><label>{tx(TEXT.confirmation)}<input value={booking.reference} onChange={(e)=>updateBooking(booking.id,'reference',e.target.value)}/></label><label>{tx(TEXT.bookingDate)}<input value={booking.date} onChange={(e)=>updateBooking(booking.id,'date',e.target.value)}/></label></div>
              <label>{tx(TEXT.bookingContact)}<input value={booking.contact} onChange={(e)=>updateBooking(booking.id,'contact',e.target.value)}/></label>
            </div>)}
            <button type="button" className="tp-outline-button" onClick={addBooking}><Plus size={15}/>{tx(TEXT.addBooking)}</button>
            <div className="tp-booking-card tp-emergency-card"><b>{tx(TEXT.emergency)}</b><div className="tp-booking-fields"><label>{tx(TEXT.contactName)}<input value={emergencyName} onChange={(e)=>setEmergencyName(e.target.value)}/></label><label>{tx(TEXT.contactPhone)}<input value={emergencyPhone} onChange={(e)=>setEmergencyPhone(e.target.value)} inputMode="tel"/></label></div></div>
            <label className="tp-notes-field">{tx(TEXT.notes)}<textarea value={notes} onChange={(e)=>setNotes(e.target.value)} placeholder={tx(TEXT.notesPlaceholder)} rows={5}/></label>
          </section>:null}

          {tab==='checklist' ? <section className="tp-workbench-panel">
            <div className="tp-panel-heading"><div><span>04 / GET READY</span><h2>{tx(TEXT.checklist)}</h2></div><Check size={22}/></div>
            <div className="tp-checklist">{tasks.map((task)=><label key={task.id} className={task.done?'done':''}><input type="checkbox" checked={!!task.done} onChange={()=>toggleTask(task.id)}/><span>{typeof task.label==='string'?task.label:tx(task.label)}</span></label>)}</div>
            <div className="tp-add-task"><input value={newTask} onChange={(e)=>setNewTask(e.target.value)} placeholder={tx(TEXT.taskPlaceholder)} onKeyDown={(e)=>{if(e.key==='Enter'){e.preventDefault();addTask();}}}/><button type="button" onClick={addTask}><Plus size={15}/>{tx(TEXT.addTask)}</button></div>
          </section>:null}

          <div className="tp-workbench-actions">
            <button type="button" className="tp-action-print" onClick={printTrip}><Printer size={16}/>{tx(TEXT.pdf)}</button>
            <button type="button" className="tp-action-pdf" onClick={exportTrip}><Download size={16}/>{tx(TEXT.export)}</button>
            <button type="button" className="tp-action-whatsapp" onClick={shareWhatsApp}><MessageCircle size={16}/>{tx(TEXT.whatsapp)}</button>
            <button type="button" className="tp-action-copy" onClick={copyShareText}><Copy size={16}/>{tx(TEXT.copyShare)}</button>
          </div>
          {shareStatus ? <p className="tp-share-status" role="status" aria-live="polite">{shareStatus==='copied' ? (lang==='gu'?'શેર લખાણ કૉપી થયું.':'Share text copied.') : shareStatus==='opened' ? (lang==='gu'?'WhatsApp ખોલવામાં આવ્યું.':'WhatsApp opened.') : (lang==='gu'?'કૉપી થઈ શક્યું નથી. કૃપા કરીને ફરી પ્રયાસ કરો.':'Could not copy the share text. Please try again.')}</p> : null}
          <p className="tp-workbench-privacy"><Save size={13}/>{tx(TEXT.saveHint)}</p>
        </section>

        <aside className={'tp-workbench-map '+(mapOpen?'mobile-open':'')}>
          <div className="tp-map-card">
            <div className="tp-map-card-head"><span>{tx(TEXT.map)}</span><b>{mapStops.length} {tx(TEXT.placesCount)}</b></div>
            <label className="tp-map-day-control"><span>{tx(TEXT.mapDay)}</span><select value={mapDay} onChange={(e)=>setMapDay(e.target.value)}><option value="all">{tx(TEXT.allDays)}</option>{grouped.map((group,index)=><option key={index} value={String(index)}>{tx(TEXT.day)} {index+1}</option>)}</select></label>
            <div className="tp-map-frame"><iframe title={lang==='gu'?'ગુજરાત પ્રવાસનો રૂટ નકશો':'Gujarat trip route map'} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>
            {mapStops.length ? <div className="tp-map-place-list">{mapStops.map((place,index)=><div key={place.slug}><span>{index+1}</span><b>{place.name[lang]}</b></div>)}</div> : <div className="tp-map-empty">{tx(TEXT.mapEmpty)}</div>}
            <a className="tp-map-open" href={visibleMapUrl} target="_blank" rel="noreferrer"><MapPinned size={16}/>{tx(TEXT.openMaps)} <ArrowUpRight size={14}/></a>
            <p>{tx(TEXT.mapDisclaimer)}</p>
          </div>
        </aside>
      </div>
      <button type="button" className="tp-mobile-map-toggle" onClick={()=>setMapOpen((v)=>!v)}>{mapOpen?<X size={16}/>:<MapPinned size={16}/>} {tx(TEXT.map)}</button>
      <div className="tp-print-only">
        <h1>{tripName}</h1>
        <p>{startDate ? startDate + ' · ' : ''}{travellers} {tx(TEXT.travellers)} · {days} {tx(TEXT.daysCount)}</p>
        <h2>{tx(TEXT.itinerary)}</h2>
        {grouped.map((group,i)=><section key={i}><h3>{tx(TEXT.day)} {i+1}</h3><ol>{group.map((s)=><li key={s.id}>{bySlug.get(s.slug)?.name[lang] || s.slug}</li>)}</ol></section>)}
        {totalBudget>0 ? <section className="tp-print-budget"><h2>{tx(TEXT.budget)}</h2><ul>{Object.keys(blankBudget).filter((key)=>Number(budget[key])>0).map((key)=><li key={key}>{tx(TEXT[key])}: {currency(budget[key])}</li>)}</ul><p><b>{tx(TEXT.total)}:</b> {currency(totalBudget)} · <b>{tx(TEXT.perPerson)}:</b> {currency(perPerson)}</p></section> : null}
        <h2>{tx(TEXT.bookings)}</h2>
        {bookings.map((b)=><p key={b.id}>{[b.name,b.reference,b.date,b.contact].filter(Boolean).join(' · ')}</p>)}
        <h2>{tx(TEXT.notes)}</h2><p>{notes || '—'}</p>
        <h2>{tx(TEXT.emergency)}</h2><p>{[emergencyName,emergencyPhone].filter(Boolean).join(' · ') || '—'}</p>
        <h2>{tx(TEXT.checklist)}</h2><ul>{tasks.map((task)=><li key={task.id}>{task.done?'☑ ':'☐ '}{typeof task.label==='string'?task.label:tx(task.label)}</li>)}</ul>
        <p className="tp-print-map-url">{allMapUrl}</p>
      </div>
      <div className="tp-workbench-footer"><div><Save size={15}/>{tx(TEXT.saved)}</div><Link href={lp('/trip-planner')}><ArrowLeft size={14}/>{tx(TEXT.back)}</Link></div>
    </main>
  );
}
