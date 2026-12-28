import { Children, cloneElement, isValidElement, useEffect, useState } from 'react';
import {
  BarChart3, Calendar, Check, ChevronLeft, ChevronRight, Clock, Coffee, Copy,
  Download, KeyRound, Lock, MapPin, Plus, Settings, ShieldCheck, Sparkles, Upload,
  User, X
} from 'lucide-react';

const BRANCHES = ['Dhalugama', 'Kelaniya', 'Jude Place'];
const LANGUAGE_KEY = 'staff_self_language_v1';
const LANGUAGES = [
  ['si', 'සිංහල'],
  ['ta', 'தமிழ்'],
  ['en', 'English']
];
const TRANSLATIONS = {
  'Welcome back': ['නැවත සාදරයෙන් පිළිගනිමු', 'மீண்டும் வரவேற்கிறோம்'],
  Language: ['භාෂාව', 'மொழி'],
  'Personal Roster': ['පුද්ගලික වැඩ මුර සටහන', 'தனிப்பட்ட பணி அட்டவணை'],
  'PIN ඇතුළත් කරන්න': ['PIN ඇතුළත් කරන්න', 'PIN ஐ உள்ளிடவும்'],
  Hide: ['සඟවන්න', 'மறை'],
  Show: ['පෙන්වන්න', 'காட்டு'],
  'Hide PIN': ['PIN සඟවන්න', 'PIN ஐ மறை'],
  'Show PIN': ['PIN පෙන්වන්න', 'PIN ஐ காட்டு'],
  'Default PIN: 1111': ['පෙරනිමි PIN: 1111', 'இயல்புநிலை PIN: 1111'],
  'Unlock Roster': ['වැඩ මුර සටහන විවෘත කරන්න', 'பணி அட்டவணையைத் திறக்கவும்'],
  'Device එකේම සුරැකේ · Cloud sync නැත': ['මෙම උපාංගයේ පමණක් සුරැකේ · Cloud sync නැත', 'இந்தச் சாதனத்தில் மட்டும் சேமிக்கப்படும் · Cloud sync இல்லை'],
  'Replay animation': ['සජීවිකරණය නැවත පෙන්වන්න', 'அனிமேஷனை மீண்டும் இயக்கு'],
  'Local Vault': ['උපාංගයේ දත්ත', 'சாதனச் சேமிப்பு'],
  Lock: ['අගුළු දමන්න', 'பூட்டவும்'],
  'Previous day': ['පෙර දිනය', 'முந்தைய நாள்'],
  'Next day': ['ඊළඟ දිනය', 'அடுத்த நாள்'],
  'Poya Day': ['පෝය දිනය', 'பௌர்ணமி நாள்'],
  'Government Holiday': ['රජයේ නිවාඩු දිනය', 'அரசு விடுமுறை'],
  Saturday: ['සෙනසුරාදා', 'சனிக்கிழமை'],
  Sunday: ['ඉරිදා', 'ஞாயிற்றுக்கிழமை'],
  'Poya Day OT rule apply වෙයි': ['පෝය දිනයේ OT නීතිය ක්‍රියාත්මක වේ', 'பௌர்ணமி நாள் OT விதி பொருந்தும்'],
  'Government Holiday OT rule apply වෙයි': ['රජයේ නිවාඩු දිනයේ OT නීතිය ක්‍රියාත්මක වේ', 'அரசு விடுமுறை OT விதி பொருந்தும்'],
  'Saturday OT rule apply වෙයි': ['සෙනසුරාදා OT නීතිය ක්‍රියාත්මක වේ', 'சனிக்கிழமை OT விதி பொருந்தும்'],
  'Sunday OT rule apply වෙයි': ['ඉරිදා OT නීතිය ක්‍රියාත්මක වේ', 'ஞாயிற்றுக்கிழமை OT விதி பொருந்தும்'],
  'Normal weekday OT rule apply වෙයි': ['සාමාන්‍ය සතියේ දින OT නීතිය ක්‍රියාත්මක වේ', 'சாதாரண வாரநாள் OT விதி பொருந்தும்'],
  Poya: ['පෝය', 'பௌர்ணமி'],
  'Poya ✓': ['පෝය ✓', 'பௌர்ணமி ✓'],
  Holiday: ['නිවාඩු', 'விடுமுறை'],
  'Holiday ✓': ['නිවාඩු ✓', 'விடுமுறை ✓'],
  'මෙම Government Holiday එකේ OT rule': ['මෙම රජයේ නිවාඩු දිනයේ OT නීතිය', 'இந்த அரசு விடுமுறைக்கான OT விதி'],
  'පැය ගණනින්': ['පැය ගණනින්', 'மணி அடிப்படையில்'],
  'වෙලාවින්': ['වේලාව අනුව', 'நேர அடிப்படையில்'],
  'OT Hourly Rate (LKR)': ['OT පැයක ගාස්තුව (LKR)', 'OT மணிநேரக் கட்டணம் (LKR)'],
  Status: ['තත්ත්වය', 'நிலை'],
  'Day Total': ['දවසේ මුළු පැය', 'நாளின் மொத்தம்'],
  'OFF DAY': ['නිවාඩු දිනය', 'விடுமுறை நாள்'],
  Overtime: ['අතිකාල', 'கூடுதல் நேரம்'],
  'OT Pay': ['OT ගෙවීම', 'OT ஊதியம்'],
  'Full Shift': ['සම්පූර්ණ වැඩ මුරය', 'முழு பணி நேரம்'],
  '3h Break': ['පැය 3ක විවේකය', '3 மணி இடைவேளை'],
  'Mark OFF': ['නිවාඩු ලෙස සලකුණු කරන්න', 'விடுமுறையாகக் குறிக்கவும்'],
  'Session 1': ['සැසිය 1', 'அமர்வு 1'],
  'Session 2': ['සැසිය 2', 'அமர்வு 2'],
  'Add Second Shift': ['දෙවන වැඩ මුරය එක් කරන්න', 'இரண்டாவது பணி நேரத்தைச் சேர்க்கவும்'],
  Remove: ['ඉවත් කරන්න', 'அகற்று'],
  In: ['පැමිණීම', 'உள்ளே'],
  Out: ['පිටවීම', 'வெளியே'],
  Break: ['විවේකය', 'இடைவேளை'],
  'මාසය තෝරන්න': ['මාසය තෝරන්න', 'மாதத்தைத் தேர்ந்தெடுக்கவும்'],
  'Worked Days': ['වැඩ කළ දින', 'வேலை செய்த நாட்கள்'],
  'OFF Days': ['නිවාඩු දින', 'விடுமுறை நாட்கள்'],
  'Total Hours': ['මුළු පැය', 'மொத்த மணிநேரம்'],
  'OT Hours': ['OT පැය', 'OT மணிநேரம்'],
  'Basic Salary': ['මූලික වැටුප', 'அடிப்படை சம்பளம்'],
  'Monthly Bonus': ['මාසික ප්‍රසාද දීමනාව', 'மாதாந்திர போனஸ்'],
  'Gross Salary': ['මුළු වැටුප', 'மொத்த சம்பளம்'],
  'Copy Report': ['වාර්තාව පිටපත් කරන්න', 'அறிக்கையை நகலெடுக்கவும்'],
  'Save PNG': ['PNG ලෙස සුරකින්න', 'PNG ஆகச் சேமிக்கவும்'],
  'මෙම මාසයට records නැහැ.': ['මෙම මාසයට වාර්තා නැත.', 'இந்த மாதத்திற்கான பதிவுகள் இல்லை.'],
  Settings: ['සැකසුම්', 'அமைப்புகள்'],
  'සැකසුම් ලැයිස්තුව': ['සැකසුම් ලැයිස්තුව', 'அமைப்புகள் பட்டியல்'],
  Profile: ['පැතිකඩ', 'சுயவிவரம்'],
  'නම සහ branch': ['නම සහ ශාඛාව', 'பெயர் மற்றும் கிளை'],
  'OT Rules': ['OT නීති', 'OT விதிகள்'],
  'වැටුප් සැකසුම්': ['වැටුප් සැකසුම්', 'சம்பள அமைப்புகள்'],
  Holidays: ['නිවාඩු', 'விடுமுறைகள்'],
  'Government holidays': ['රජයේ නිවාඩු', 'அரசு விடுமுறைகள்'],
  Salary: ['වැටුප', 'சம்பளம்'],
  'Basic & bonus': ['මූලික වැටුප සහ ප්‍රසාද දීමනාව', 'அடிப்படை மற்றும் போனஸ்'],
  Security: ['ආරක්ෂාව', 'பாதுகாப்பு'],
  'PIN protection': ['PIN ආරක්ෂාව', 'PIN பாதுகாப்பு'],
  Backup: ['උපස්ථය', 'காப்புப்பிரதி'],
  'Import & export': ['ආයාත කිරීම සහ නිර්යාත කිරීම', 'இறக்குமதி மற்றும் ஏற்றுமதி'],
  'Profile Settings': ['පැතිකඩ සැකසුම්', 'சுயவிவர அமைப்புகள்'],
  නම: ['නම', 'பெயர்'],
  'OT Calculate කිරීම': ['OT ගණනය කිරීම', 'OT கணக்கீடு'],
  'OT Start Time': ['OT ආරම්භක වේලාව', 'OT தொடக்க நேரம்'],
  'මුළු පැය ගණනෙන් පස්සේ OT': ['මෙම පැය ගණනෙන් පසු OT', 'இந்த மணிநேரத்திற்குப் பிறகு OT'],
  'Special Day OT Rules': ['විශේෂ දින OT නීති', 'சிறப்பு நாள் OT விதிகள்'],
  '✓ Auto Poya Calendar ON': ['✓ ස්වයංක්‍රීය පෝය දින දර්ශනය ක්‍රියාත්මකයි', '✓ தானியங்கி பௌர்ணமி நாட்காட்டி இயக்கத்தில்'],
  'Auto Poya Calendar OFF': ['ස්වයංක්‍රීය පෝය දින දර්ශනය අක්‍රියයි', 'தானியங்கி பௌர்ணமி நாட்காட்டி முடக்கப்பட்டுள்ளது'],
  'සෙනසුරාදා': ['සෙනසුරාදා', 'சனிக்கிழமை'],
  'ඉරිදා': ['ඉරිදා', 'ஞாயிற்றுக்கிழமை'],
  'පෝය දවස': ['පෝය දිනය', 'பௌர்ணமி நாள்'],
  'Government Holiday (default)': ['රජයේ නිවාඩු (පෙරනිමි)', 'அரசு விடுமுறை (இயல்புநிலை)'],
  'රජයේ නිවාඩු දින': ['රජයේ නිවාඩු දින', 'அரசு விடுமுறை நாட்கள்'],
  Add: ['එක් කරන්න', 'சேர்க்கவும்'],
  'Government holiday දින එකතු කර නැත.': ['රජයේ නිවාඩු දින එක් කර නැත.', 'அரசு விடுமுறை நாட்கள் எதுவும் சேர்க்கப்படவில்லை.'],
  'මසික වැටුප් සැකසුම්': ['මාසික වැටුප් සැකසුම්', 'மாதாந்திர சம்பள அமைப்புகள்'],
  'Basic Salary (LKR)': ['මූලික වැටුප (LKR)', 'அடிப்படை சம்பளம் (LKR)'],
  Month: ['මාසය', 'மாதம்'],
  'Bonus (LKR)': ['ප්‍රසාද දීමනාව (LKR)', 'போனஸ் (LKR)'],
  'Add / Update Bonus': ['ප්‍රසාද දීමනාව එක් කරන්න / යාවත්කාලීන කරන්න', 'போனஸைச் சேர்க்கவும் / புதுப்பிக்கவும்'],
  'Saved Monthly Bonuses': ['සුරැකූ මාසික ප්‍රසාද දීමනා', 'சேமித்த மாதாந்திர போனஸ்'],
  'Change PIN': ['PIN වෙනස් කරන්න', 'PIN ஐ மாற்றவும்'],
  'New PIN (min 4)': ['නව PIN (අවම ඉලක්කම් 4)', 'புதிய PIN (குறைந்தது 4)'],
  Save: ['සුරකින්න', 'சேமிக்கவும்'],
  'Export JSON': ['JSON නිර්යාත කරන්න', 'JSON ஏற்றுமதி'],
  'Import JSON': ['JSON ආයාත කරන්න', 'JSON இறக்குமதி'],
  Roster: ['වැඩ මුර සටහන', 'பணி அட்டவணை'],
  'My Report': ['මගේ වාර්තාව', 'எனது அறிக்கை'],
  'New PIN': ['නව PIN', 'புதிய PIN'],
  'Report copy වුණා.': ['වාර්තාව පිටපත් වුණා.', 'அறிக்கை நகலெடுக்கப்பட்டது.'],
  'Copy කරන්න බැරි වුණා.': ['පිටපත් කළ නොහැකි විය.', 'நகலெடுக்க முடியவில்லை.'],
  'PNG එක සකස් කරන්න බැරි වුණා.': ['PNG ගොනුව සෑදිය නොහැකි විය.', 'PNG கோப்பை உருவாக்க முடியவில்லை.'],
  'PNG download වුණා.': ['PNG ගොනුව බාගත වුණා.', 'PNG பதிவிறக்கப்பட்டது.'],
  'Backup export වුණා.': ['උපස්ථය නිර්යාත වුණා.', 'காப்புப்பிரதி ஏற்றுமதி செய்யப்பட்டது.'],
  'Backup restore වුණා.': ['උපස්ථය ප්‍රතිස්ථාපනය වුණා.', 'காப்புப்பிரதி மீட்டமைக்கப்பட்டது.'],
  'Invalid backup file.': ['උපස්ථ ගොනුව වලංගු නැත.', 'காப்புப்பிரதி கோப்பு தவறானது.'],
  'PIN එක අඩුම තරමේ අංක 4ක් වත් තියෙන්න ඕනේ.': ['PIN එකේ අවම වශයෙන් ඉලක්කම් 4ක් තිබිය යුතුයි.', 'PIN குறைந்தது 4 இலக்கங்களைக் கொண்டிருக்க வேண்டும்.'],
  'PIN update වුණා.': ['PIN යාවත්කාලීන වුණා.', 'PIN புதுப்பிக்கப்பட்டது.'],
  'PIN එක වැරදියි.': ['PIN එක වැරදියි.', 'PIN தவறானது.'],
  'Local storage limit reached.': ['උපාංගයේ ගබඩා සීමාවට ළඟා වී ඇත.', 'சாதனச் சேமிப்பு வரம்பை எட்டிவிட்டது.'],
  'Full Shift apply වුණා.': ['සම්පූර්ණ වැඩ මුරය යෙදුවා.', 'முழு பணி நேரம் பயன்படுத்தப்பட்டது.'],
  '3h Break shift apply වුණා.': ['පැය 3ක විවේක වැඩ මුරය යෙදුවා.', '3 மணி இடைவேளை பணி நேரம் பயன்படுத்தப்பட்டது.'],
  'OFF Day mark වුණා.': ['නිවාඩු දිනය ලෙස සලකුණු කළා.', 'விடுமுறை நாளாகக் குறிக்கப்பட்டது.'],
  'Poya Day remove වුණා.': ['පෝය දිනය ඉවත් කළා.', 'பௌர்ணமி நாள் அகற்றப்பட்டது.'],
  'Auto Poya remove වුණා.': ['ස්වයංක්‍රීය පෝය දිනය ඉවත් කළා.', 'தானியங்கி பௌர்ணமி நாள் அகற்றப்பட்டது.'],
  'Poya Day mark වුණා.': ['පෝය දිනය ලෙස සලකුණු කළා.', 'பௌர்ணமி நாளாகக் குறிக்கப்பட்டது.'],
  'Government Holiday remove වුණා.': ['රජයේ නිවාඩුව ඉවත් කළා.', 'அரசு விடுமுறை அகற்றப்பட்டது.'],
  'Government Holiday mark වුණා.': ['රජයේ නිවාඩුව ලෙස සලකුණු කළා.', 'அரசு விடுமுறையாகக் குறிக்கப்பட்டது.'],
  'මෙම දවසත් Government Holiday ලෙස ඇත.': ['මෙම දිනය දැනටමත් රජයේ නිවාඩුවක් ලෙස ඇත.', 'இந்த நாள் ஏற்கனவே அரசு விடுமுறையாக உள்ளது.'],
  'Government Holiday add වුණා.': ['රජයේ නිවාඩුව එක් කළා.', 'அரசு விடுமுறை சேர்க்கப்பட்டது.'],
  'Bonus month එකක් තෝරන්න.': ['ප්‍රසාද දීමනාව සඳහා මාසයක් තෝරන්න.', 'போனஸுக்கான மாதத்தைத் தேர்ந்தெடுக்கவும்.'],
  'Monthly Bonus save වුණා.': ['මාසික ප්‍රසාද දීමනාව සුරැකුවා.', 'மாதாந்திர போனஸ் சேமிக்கப்பட்டது.'],
  'Monthly Bonus remove වුණා.': ['මාසික ප්‍රසාද දීමනාව ඉවත් කළා.', 'மாதாந்திர போனஸ் அகற்றப்பட்டது.'],
  'Report copy': ['වාර්තාව පිටපත් කරන්න', 'அறிக்கையை நகலெடுக்கவும்'],
  'MY MONTHLY REPORT': ['මගේ මාසික වාර්තාව', 'எனது மாதாந்திர அறிக்கை'],
  'BASIC + BONUS': ['මූලික වැටුප + ප්‍රසාද දීමනාව', 'அடிப்படை + போனஸ்'],
  'WORKED DAYS': ['වැඩ කළ දින', 'வேலை செய்த நாட்கள்'],
  'OFF DAYS': ['නිවාඩු දින', 'விடுமுறை நாட்கள்'],
  'TOTAL HOURS': ['මුළු පැය', 'மொத்த மணிநேரம்'],
  'OT HOURS': ['OT පැය', 'OT மணிநேரம்'],
  'OT PAY': ['OT ගෙවීම', 'OT ஊதியம்'],
  'GROSS SALARY': ['මුළු වැටුප', 'மொத்த சம்பளம்'],
  Days: ['දින', 'நாட்கள்'],
  Role: ['තනතුර', 'பதவி'],
  'Local Only': ['මෙම උපාංගයේ පමණක්', 'இந்தச் சாதனத்தில் மட்டும்'],
  saved: ['සුරැකුවා', 'சேமிக்கப்பட்டது'],
  removed: ['ඉවත් කළා', 'அகற்றப்பட்டது'],
  OFF: ['නිවාඩු', 'விடுமுறை']
};
const ENGLISH_TRANSLATIONS = {
  'PIN ඇතුළත් කරන්න': 'Enter PIN',
  'නම': 'Name',
  'Device එකේම සුරැකේ · Cloud sync නැත': 'Saved on this device only · No cloud sync',
  'Poya Day OT rule apply වෙයි': 'Poya day overtime rule applies',
  'Government Holiday OT rule apply වෙයි': 'Government holiday overtime rule applies',
  'Saturday OT rule apply වෙයි': 'Saturday overtime rule applies',
  'Sunday OT rule apply වෙයි': 'Sunday overtime rule applies',
  'Normal weekday OT rule apply වෙයි': 'Normal weekday overtime rule applies',
  'මෙම Government Holiday එකේ OT rule': 'Overtime rule for this government holiday',
  'පැය ගණනින්': 'By hours',
  'වෙලාවින්': 'By time',
  'මාසය තෝරන්න': 'Select month',
  'සැකසුම් ලැයිස්තුව': 'Settings menu',
  'නම සහ branch': 'Name and branch',
  'වැටුප් සැකසුම්': 'Salary settings',
  'රජයේ නිවාඩු දින': 'Government holidays',
  'මසික වැටුප් සැකසුම්': 'Monthly salary settings',
  'මුළු පැය ගණනෙන් පස්සේ OT': 'Overtime after hours',
  'Government holiday දින එකතු කර නැත.': 'No government holidays added.',
  'මෙම මාසයට records නැහැ.': 'No records for this month.',
  'සෙනසුරාදා': 'Saturday',
  'ඉරිදා': 'Sunday',
  'පෝය දවස': 'Poya day',
  'Bonus month එකක් තෝරන්න.': 'Select a bonus month.',
  'PIN එක වැරදියි.': 'Incorrect PIN.',
  'PIN එක අඩුම තරමේ අංක 4ක් වත් තියෙන්න ඕනේ.': 'PIN must be at least 4 digits.',
  'PIN update වුණා.': 'PIN updated.',
  'Report copy වුණා.': 'Report copied.',
  'Copy කරන්න බැරි වුණා.': 'Unable to copy the report.',
  'PNG එක සකස් කරන්න බැරි වුණා.': 'Unable to create the PNG.',
  'PNG download වුණා.': 'PNG downloaded.',
  'Backup export වුණා.': 'Backup exported.',
  'Backup restore වුණා.': 'Backup restored.',
  'Invalid backup file.': 'Invalid backup file.',
  'Local storage limit reached.': 'Local storage limit reached.',
  'Full Shift apply වුණා.': 'Full shift applied.',
  '3h Break shift apply වුණා.': '3-hour break shift applied.',
  'OFF Day mark වුණා.': 'Day marked as off.',
  'Poya Day remove වුණා.': 'Poya day removed.',
  'Auto Poya remove වුණා.': 'Automatic poya day removed.',
  'Poya Day mark වුණා.': 'Poya day marked.',
  'Government Holiday remove වුණා.': 'Government holiday removed.',
  'Government Holiday mark වුණා.': 'Government holiday marked.',
  'මෙම දවසත් Government Holiday ලෙස ඇත.': 'This date is already a government holiday.',
  'Government Holiday add වුණා.': 'Government holiday added.',
  'Monthly Bonus save වුණා.': 'Monthly bonus saved.',
  'Monthly Bonus remove වුණා.': 'Monthly bonus removed.'
};
const translateText = (text, language) => {
  const translation = TRANSLATIONS[text];
  if (language === 'en') return ENGLISH_TRANSLATIONS[text] || text;
  if (!translation) return text;
  return language === 'si' ? translation[0] : translation[1];
};
const localizeTree = (node, language) => {
  if (typeof node === 'string') {
    const trimmed = node.trim();
    if (!trimmed) return node;
    const translated = translateText(trimmed, language);
    if (translated === trimmed) return node;
    const start = node.indexOf(trimmed);
    return `${node.slice(0, start)}${translated}${node.slice(start + trimmed.length)}`;
  }
  if (Array.isArray(node)) return Children.toArray(node).map((child) => localizeTree(child, language));
  if (!isValidElement(node)) return node;
  const props = { ...node.props };
  ['placeholder', 'aria-label', 'title'].forEach((attribute) => {
    if (typeof props[attribute] === 'string') props[attribute] = translateText(props[attribute], language);
  });
  if (props.children !== undefined) props.children = localizeTree(props.children, language);
  return cloneElement(node, props);
};
const KEYS = {
  pin: 'staff_self_pin_v1',
  profile: 'staff_self_profile_v1',
  roster: 'staff_self_roster_v1',
  session: 'staff_self_unlocked_v1'
};
const DEFAULT_PROFILE = {
  name: 'My Name',
  role: 'Staff',
  defaultBranch: BRANCHES[0],
  otMode: 'hours',
  otThresholdHours: 8,
  otThresholdTime: '21:00',
  specialOtRules: {
    saturday: { otMode: 'hours', otThresholdHours: 8, otThresholdTime: '21:00', otHourlyRate: 0 },
    sunday: { otMode: 'hours', otThresholdHours: 8, otThresholdTime: '21:00', otHourlyRate: 0 },
    poya: { otMode: 'hours', otThresholdHours: 8, otThresholdTime: '21:00', otHourlyRate: 0 },
    publicHoliday: { otMode: 'hours', otThresholdHours: 8, otThresholdTime: '21:00', otHourlyRate: 0 }
  },
  autoPoyaEnabled: true,
  poyaDates: [],
  poyaExcludedDates: [],
  publicHolidayDates: [],
  publicHolidayOtRules: {},
  basicSalary: 0,
  monthlyBonus: 0,
  otHourlyRate: 0
};
const today = () => new Date().toLocaleDateString('en-CA');
const julianToDate = (jd) => {
  const z = Math.floor(jd + 0.5);
  const f = jd + 0.5 - z;
  let a = z;
  if (z >= 2299161) {
    const alpha = Math.floor((z - 1867216.25) / 36524.25);
    a = z + 1 + alpha - Math.floor(alpha / 4);
  }
  const b = a + 1524;
  const c = Math.floor((b - 122.1) / 365.25);
  const d = Math.floor(365.25 * c);
  const e = Math.floor((b - d) / 30.6001);
  const day = b - d - Math.floor(30.6001 * e) + f;
  const month = e < 14 ? e - 1 : e - 13;
  const year = month > 2 ? c - 4716 : c - 4715;
  return `${year}-${String(month).padStart(2, '0')}-${String(Math.floor(day)).padStart(2, '0')}`;
};
const getPoyaDatesForYear = (year) => {
  const startK = Math.floor((year - 2000) * 12.3685) - 2;
  const endK = Math.ceil((year + 1 - 2000) * 12.3685) + 2;
  const dates = new Set();
  for (let k = startK; k <= endK; k += 1) {
    const jd = 2451550.09765 + 29.530588853 * k + 14.7652944265;
    const date = julianToDate(jd);
    if (date.startsWith(String(year))) dates.add(date);
  }
  return [...dates].sort();
};
const isCalculatedPoyaDate = (date, profile) => {
  if (profile?.autoPoyaEnabled === false) return false;
  if ((profile?.poyaExcludedDates || []).includes(date)) return false;
  const year = Number(date.slice(0, 4));
  return getPoyaDatesForYear(year).includes(date);
};
const hoursBetween = (start, end) => {
  if (!start || !end) return 0;
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  let endMinutes = eh * 60 + em;
  const startMinutes = sh * 60 + sm;
  if (endMinutes < startMinutes) endMinutes += 1440;
  return Math.max(0, (endMinutes - startMinutes) / 60);
};
const timeToMinutes = (time) => {
  if (!time) return 0;
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
};
const overtimeAfterTime = (record, thresholdTime) => {
  if (!thresholdTime) return 0;
  const threshold = timeToMinutes(thresholdTime);
  let overtimeMinutes = 0;

  ['s1In', 's2In'].forEach((inField, index) => {
    const outField = index === 0 ? 's1Out' : 's2Out';
    const startTime = record[inField];
    const endTime = record[outField];
    if (!startTime || !endTime) return;

    let start = timeToMinutes(startTime);
    let end = timeToMinutes(endTime);
    if (end < start) end += 1440;

    for (let cycle = 0; cycle <= 2; cycle += 1) {
      const periodStart = threshold + (cycle * 1440);
      const periodEnd = periodStart + 1440;
      overtimeMinutes += Math.max(0, Math.min(end, periodEnd) - Math.max(start, periodStart));
    }
  });

  return Math.max(0, overtimeMinutes / 60);
};
const getSpecialDay = (date, profile) => {
  if (!date) return null;
  if ((profile?.publicHolidayDates || []).includes(date)) return 'publicHoliday';
  if ((profile?.poyaDates || []).includes(date) || isCalculatedPoyaDate(date, profile)) return 'poya';
  const [year, month, day] = date.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  if (weekday === 6) return 'saturday';
  if (weekday === 0) return 'sunday';
  return null;
};
const getEffectiveOtProfile = (date, profile) => {
  const specialDay = getSpecialDay(date, profile);
  if (!specialDay) return profile;
  if (specialDay === 'publicHoliday') {
    return {
      ...profile,
      ...(profile?.publicHolidayOtRules?.[date]
        || profile?.specialOtRules?.publicHoliday
        || {})
    };
  }
  return {
    ...profile,
    ...(profile?.specialOtRules?.[specialDay] || {})
  };
};
const calculateOvertime = (record, profile, date) => {
  if (record.isOff) return 0;
  const first = hoursBetween(record.s1In, record.s1Out);
  const second = hoursBetween(record.s2In, record.s2Out);
  const total = first + second;
  const effectiveProfile = getEffectiveOtProfile(date, profile);

  if ((effectiveProfile?.otMode || 'hours') === 'time') {
    return overtimeAfterTime(record, effectiveProfile?.otThresholdTime || '21:00');
  }

  const thresholdHours = Number(effectiveProfile?.otThresholdHours ?? 8);
  return Math.max(0, total - (Number.isFinite(thresholdHours) ? thresholdHours : 8));
};
const getOtHourlyRate = (date, profile) => {
  const effectiveProfile = getEffectiveOtProfile(date, profile);
  if (effectiveProfile?.otHourlyRate !== undefined && effectiveProfile.otHourlyRate !== null) {
    return Math.max(0, Number(effectiveProfile.otHourlyRate) || 0);
  }
  return Math.max(0, Number(profile?.otHourlyRate) || 0);
};
const formatHours = (hours) => {
  const minutes = Math.round(hours * 60);
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
};
const formatCurrency = (amount) => {
  const value = Number.isFinite(Number(amount)) ? Number(amount) : 0;
  return `LKR ${value.toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
const formatTime = (time) => {
  if (!time) return '';
  const [hour, minute] = time.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`;
};
const shiftDate = (date, offset) => {
  const [year, month, day] = date.split('-').map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + offset));
  return next.toISOString().slice(0, 10);
};
const readStored = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') || fallback;
  } catch {
    return fallback;
  }
};
const normalizeProfile = (storedProfile) => {
  const normalized = { ...DEFAULT_PROFILE, ...storedProfile };
  const monthlyBonuses = storedProfile?.monthlyBonuses;
  normalized.monthlyBonuses = monthlyBonuses
    && typeof monthlyBonuses === 'object'
    && !Array.isArray(monthlyBonuses)
    ? monthlyBonuses
    : { [today().slice(0, 7)]: Math.max(0, Number(storedProfile?.monthlyBonus) || 0) };
  return normalized;
};

export default function StaffPersonalApp() {
  const [pin, setPin] = useState(() => localStorage.getItem(KEYS.pin) || '1111');
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(KEYS.session) === '1');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [welcomeStage, setWelcomeStage] = useState('walk');
  const [welcomeRun, setWelcomeRun] = useState(0);
  const [profile, setProfile] = useState(() => normalizeProfile(readStored(KEYS.profile, DEFAULT_PROFILE)));
  const [roster, setRoster] = useState(() => readStored(KEYS.roster, {}));
  const [activeTab, setActiveTab] = useState('roster');
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedMonth, setSelectedMonth] = useState(() => today().slice(0, 7));
  const [secondShiftOpen, setSecondShiftOpen] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [newPublicHolidayDate, setNewPublicHolidayDate] = useState(today);
  const [settingsCategory, setSettingsCategory] = useState('profile');
  const [toast, setToast] = useState('');
  const [bonusMonth, setBonusMonth] = useState(() => today().slice(0, 7));
  const [bonusAmount, setBonusAmount] = useState(() => {
    const storedProfile = readStored(KEYS.profile, DEFAULT_PROFILE);
    const normalizedProfile = normalizeProfile(storedProfile);
    return Math.max(0, Number(normalizedProfile.monthlyBonuses?.[today().slice(0, 7)]) || 0);
  });
  const [language, setLanguage] = useState(() => {
    const storedLanguage = localStorage.getItem(LANGUAGE_KEY);
    return ['si', 'ta', 'en'].includes(storedLanguage) ? storedLanguage : 'si';
  });
  const t = (text) => translateText(text, language);
  const changeLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    localStorage.setItem(LANGUAGE_KEY, nextLanguage);
  };
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const LanguageSelector = () => (
    <div className="flex items-center gap-1.5 rounded-2xl border border-slate-700 bg-slate-950/90 p-1" aria-label={t('Language')}>
      {LANGUAGES.map(([code, label]) => (
        <button
          key={code}
          type="button"
          onClick={() => changeLanguage(code)}
          aria-pressed={language === code}
          className={`rounded-xl px-2 py-1.5 text-[10px] font-extrabold transition ${language === code ? 'bg-emerald-400 text-slate-950' : 'text-slate-300 hover:bg-slate-800'}`}
        >
          {label}
        </button>
      ))}
    </div>
  );

  useEffect(() => {
    if (unlocked) return undefined;

    setWelcomeStage('walk');
    const throwTimer = window.setTimeout(() => setWelcomeStage('throw'), 1250);
    const revealTimer = window.setTimeout(() => setWelcomeStage('reveal'), 1750);
    const exitTimer = window.setTimeout(() => setWelcomeStage('exit'), 2350);
    return () => {
      window.clearTimeout(throwTimer);
      window.clearTimeout(revealTimer);
      window.clearTimeout(exitTimer);
    };
  }, [unlocked, welcomeRun]);

  const notify = (message) => {
    setToast(t(message));
    window.setTimeout(() => setToast(''), 2500);
  };
  useEffect(() => localStorage.setItem(KEYS.profile, JSON.stringify(profile)), [profile]);
  useEffect(() => {
    try {
      localStorage.setItem(KEYS.roster, JSON.stringify(roster));
    } catch {
      window.alert(t('Local storage limit reached.'));
    }
  }, [roster]);
  useEffect(() => {
    const record = roster[selectedDate];
    setSecondShiftOpen(Boolean(record?.s2In || record?.s2Out));
  }, [selectedDate, roster]);

  const rawShift = roster[selectedDate] || {};
  const defaultBranch = rawShift.branch || profile.defaultBranch || BRANCHES[0];
  const shift = {
    branch: defaultBranch,
    s1Branch: rawShift.s1Branch || defaultBranch,
    s2Branch: rawShift.s2Branch || rawShift.s1Branch || defaultBranch,
    s1In: rawShift.s1In || '',
    s1Out: rawShift.s1Out || '',
    s2In: rawShift.s2In || '',
    s2Out: rawShift.s2Out || '',
    isOff: Boolean(rawShift.isOff)
  };
  const saveShift = (next) => setRoster((previous) => ({ ...previous, [selectedDate]: next }));
  const updateShift = (field, value) => {
    const next = { ...shift, [field]: value };
    if (field === 's1Branch') next.branch = value;
    if (['s1In', 's1Out', 's2In', 's2Out'].includes(field) && value) next.isOff = false;
    saveShift(next);
  };
  const setPreset = (preset) => {
    if (preset === 'full') {
      setSecondShiftOpen(false);
      saveShift({ ...shift, s1In: '05:30', s1Out: '21:00', s2In: '', s2Out: '', s2Branch: shift.s1Branch, isOff: false });
      notify('Full Shift apply වුණා.');
    } else if (preset === 'split') {
      setSecondShiftOpen(true);
      saveShift({ ...shift, s1In: '05:30', s1Out: '13:00', s2In: '16:00', s2Out: '21:00', isOff: false });
      notify('3h Break shift apply වුණා.');
    } else {
      setSecondShiftOpen(false);
      saveShift({ ...shift, s1In: '', s1Out: '', s2In: '', s2Out: '', isOff: true });
      notify('OFF Day mark වුණා.');
    }
  };

  const monthlySummary = (() => {
    let workedDays = 0;
    let offDays = 0;
    let totalHours = 0;
    let totalOt = 0;
    let otPay = 0;
    const logs = [];
    Object.keys(roster).filter((date) => date.startsWith(selectedMonth)).sort().forEach((date) => {
      const record = roster[date];
      const branch = record.branch || profile.defaultBranch || BRANCHES[0];
      const s1Branch = record.s1Branch || branch;
      const s2Branch = record.s2Branch || s1Branch;
      if (record.isOff) {
        offDays += 1;
        logs.push({ date, isOff: true, branch, sessions: [], total: 0, ot: 0 });
        return;
      }
      const first = hoursBetween(record.s1In, record.s1Out);
      const second = hoursBetween(record.s2In, record.s2Out);
      const total = first + second;
      if (!total) return;
      workedDays += 1;
      totalHours += total;
      const ot = calculateOvertime(record, profile, date);
      totalOt += ot;
      otPay += ot * getOtHourlyRate(date, profile);
      const sessions = [];
      if (record.s1In && record.s1Out) sessions.push(`S1 (${s1Branch}): ${formatTime(record.s1In)} - ${formatTime(record.s1Out)}`);
      if (record.s2In && record.s2Out) sessions.push(`S2 (${s2Branch}): ${formatTime(record.s2In)} - ${formatTime(record.s2Out)}`);
      logs.push({
        date,
        isOff: false,
        branch: record.s2In && record.s2Out && s1Branch !== s2Branch ? `${s1Branch} / ${s2Branch}` : s1Branch,
        sessions,
        total,
        ot,
        otPay: ot * getOtHourlyRate(date, profile)
      });
    });
    const basicSalary = Math.max(0, Number(profile.basicSalary) || 0);
    const monthlyBonus = Math.max(0, Number(profile.monthlyBonuses?.[selectedMonth]) || 0);
    const otHourlyRate = Math.max(0, Number(profile.otHourlyRate) || 0);
    const grossSalary = basicSalary + monthlyBonus + otPay;
    return { workedDays, offDays, totalHours, totalOt, logs, basicSalary, monthlyBonus, otHourlyRate, otPay, grossSalary };
  })();
  const firstHours = shift.isOff ? 0 : hoursBetween(shift.s1In, shift.s1Out);
  const secondHours = shift.isOff ? 0 : hoursBetween(shift.s2In, shift.s2Out);
  const dayTotal = firstHours + secondHours;
  const dayOt = shift.isOff ? 0 : calculateOvertime(shift, profile, selectedDate);
  const dayOtPay = dayOt * getOtHourlyRate(selectedDate, profile);
  const breakHours = shift.s1Out && shift.s2In ? hoursBetween(shift.s1Out, shift.s2In) : 0;
  const specialDay = getSpecialDay(selectedDate, profile);
  const specialDayLabel = specialDay === 'poya'
    ? 'Poya Day'
    : specialDay === 'publicHoliday'
      ? 'Government Holiday'
    : specialDay === 'saturday'
      ? 'Saturday'
      : specialDay === 'sunday'
        ? 'Sunday'
        : '';
  const togglePoya = () => {
    const poyaDates = profile.poyaDates || [];
    const excludedDates = profile.poyaExcludedDates || [];
    const calculatedPoya = isCalculatedPoyaDate(selectedDate, profile);
    if (poyaDates.includes(selectedDate)) {
      setProfile({ ...profile, poyaDates: poyaDates.filter((date) => date !== selectedDate) });
      notify('Poya Day remove වුණා.');
    } else if (calculatedPoya) {
      setProfile({ ...profile, poyaExcludedDates: [...excludedDates, selectedDate] });
      notify('Auto Poya remove වුණා.');
    } else {
      setProfile({ ...profile, poyaDates: [...poyaDates, selectedDate], poyaExcludedDates: excludedDates.filter((date) => date !== selectedDate) });
      notify('Poya Day mark වුණා.');
    }
  };
  const togglePublicHoliday = () => {
    const dates = profile.publicHolidayDates || [];
    const isHoliday = dates.includes(selectedDate);
    const nextDates = isHoliday
      ? dates.filter((date) => date !== selectedDate)
      : [...dates, selectedDate];
    const nextRules = { ...(profile.publicHolidayOtRules || {}) };
    if (!isHoliday) {
      nextRules[selectedDate] = {
        ...(profile.specialOtRules?.publicHoliday
          || DEFAULT_PROFILE.specialOtRules.publicHoliday)
      };
    } else {
      delete nextRules[selectedDate];
    }
    setProfile({ ...profile, publicHolidayDates: nextDates, publicHolidayOtRules: nextRules });
    notify(isHoliday ? 'Government Holiday remove වුණා.' : 'Government Holiday mark වුණා.');
  };
  const updatePublicHolidayRule = (date, field, value) => {
    const fallback = profile.specialOtRules?.publicHoliday || DEFAULT_PROFILE.specialOtRules.publicHoliday;
    setProfile({
      ...profile,
      publicHolidayOtRules: {
        ...(profile.publicHolidayOtRules || {}),
        [date]: {
          ...((profile.publicHolidayOtRules || {})[date] || fallback),
          [field]: value
        }
      }
    });
  };
  const addPublicHoliday = () => {
    if (!newPublicHolidayDate) return;
    const dates = profile.publicHolidayDates || [];
    if (dates.includes(newPublicHolidayDate)) {
      notify('මෙම දවසත් Government Holiday ලෙස ඇත.');
      return;
    }
    setProfile({
      ...profile,
      publicHolidayDates: [...dates, newPublicHolidayDate].sort(),
      publicHolidayOtRules: {
        ...(profile.publicHolidayOtRules || {}),
        [newPublicHolidayDate]: {
          ...(profile.specialOtRules?.publicHoliday
            || DEFAULT_PROFILE.specialOtRules.publicHoliday)
        }
      }
    });
    notify('Government Holiday add වුණා.');
  };
  const removePublicHoliday = (date) => {
    const nextRules = { ...(profile.publicHolidayOtRules || {}) };
    delete nextRules[date];
    setProfile({
      ...profile,
      publicHolidayDates: (profile.publicHolidayDates || []).filter((item) => item !== date),
      publicHolidayOtRules: nextRules
    });
  };
  const updateSpecialOtRule = (day, field, value) => {
    const currentRules = profile.specialOtRules || DEFAULT_PROFILE.specialOtRules;
    setProfile({
      ...profile,
      specialOtRules: {
        ...currentRules,
        [day]: {
          ...(currentRules[day] || DEFAULT_PROFILE.specialOtRules[day]),
          [field]: value
        }
      }
    });
  };
  const selectBonusMonth = (month) => {
    setBonusMonth(month);
    setBonusAmount(Math.max(0, Number(profile.monthlyBonuses?.[month]) || 0));
  };
  const saveMonthlyBonus = () => {
    if (!bonusMonth) {
      notify('Bonus month එකක් තෝරන්න.');
      return;
    }
    const amount = Math.max(0, Number(bonusAmount) || 0);
    setProfile({
      ...profile,
      monthlyBonuses: {
        ...(profile.monthlyBonuses || {}),
        [bonusMonth]: amount
      }
    });
    setBonusAmount(amount);
    notify(`${bonusMonth} ${t('Monthly Bonus')} ${t('saved')}.`);
  };
  const removeMonthlyBonus = (month) => {
    const nextBonuses = { ...(profile.monthlyBonuses || {}) };
    delete nextBonuses[month];
    setProfile({ ...profile, monthlyBonuses: nextBonuses });
    if (month === bonusMonth) setBonusAmount(0);
    notify(`${month} ${t('Monthly Bonus')} ${t('removed')}.`);
  };

  const reportText = () => [
    `📊 *${t('MY MONTHLY REPORT')} (${selectedMonth})*`,
    `👤 ${profile.name} (${profile.role})`,
    `✅ ${t('Worked Days')}: *${monthlySummary.workedDays}*`,
    `🔴 ${t('OFF Days')}: *${monthlySummary.offDays}*`,
    `⏱️ ${t('Total Hours')}: *${formatHours(monthlySummary.totalHours)}*`,
    `⚡ ${t('OT Hours')}: *${formatHours(monthlySummary.totalOt)}*`,
    `💵 ${t('Basic Salary')}: *${formatCurrency(monthlySummary.basicSalary)}*`,
    `🎁 ${t('Monthly Bonus')}: *${formatCurrency(monthlySummary.monthlyBonus)}*`,
    `🧮 ${t('OT Pay')}: *${formatCurrency(monthlySummary.otPay)}*`,
    `💰 ${t('Gross Salary')}: *${formatCurrency(monthlySummary.grossSalary)}*`,
    '',
    ...monthlySummary.logs.map((log) => log.isOff
      ? `• ${log.date} (${log.branch}) — 🔴 ${t('OFF')}`
      : `• ${log.date} (${log.branch}) — *${formatHours(log.total)}*${log.ot > 0 ? ` (+${formatHours(log.ot)} OT / ${formatCurrency(log.otPay)} ${t('OT Pay')})` : ''}`)
  ].join('\n');
  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(reportText());
      notify('Report copy වුණා.');
    } catch {
      window.alert(t('Copy කරන්න බැරි වුණා.'));
    }
  };
  const downloadPng = () => {
    const width = 720;
    const rowHeight = 64;
    const height = Math.max(880, 462 + monthlySummary.logs.length * (rowHeight + 10));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) {
      window.alert(t('PNG එක සකස් කරන්න බැරි වුණා.'));
      return;
    }
    context.fillStyle = '#060a10';
    context.fillRect(0, 0, width, height);
    const gradient = context.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, '#10b981');
    gradient.addColorStop(1, '#38bdf8');
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, 12);
    context.fillStyle = '#34d399';
    context.font = 'bold 30px sans-serif';
    context.fillText(`${profile.name.toUpperCase()} — ${t('My Report').toUpperCase()}`, 32, 64);
    context.fillStyle = '#cbd5e1';
    context.font = 'bold 20px sans-serif';
    context.fillText(`${t('Month')}: ${selectedMonth}  •  ${t('Role')}: ${profile.role}  •  ${t('Local Only')}`, 32, 100);
    const stats = [
      [t('WORKED DAYS'), `${monthlySummary.workedDays} ${t('Days')}`],
      [t('OFF DAYS'), `${monthlySummary.offDays} ${t('Days')}`],
      [t('TOTAL HOURS'), formatHours(monthlySummary.totalHours)],
      [t('OT HOURS'), formatHours(monthlySummary.totalOt)],
      [t('BASIC + BONUS'), formatCurrency(monthlySummary.basicSalary + monthlySummary.monthlyBonus)],
      [t('OT PAY'), formatCurrency(monthlySummary.otPay)],
      [t('GROSS SALARY'), formatCurrency(monthlySummary.grossSalary)]
    ];
    const cardWidth = (width - 80) / 2;
    stats.forEach(([label, value], index) => {
      const x = 32 + (index % 2) * (cardWidth + 16);
      const y = 126 + Math.floor(index / 2) * 76;
      context.fillStyle = '#0f172a';
      context.fillRect(x, y, cardWidth, 64);
      context.fillStyle = '#94a3b8';
      context.font = 'bold 14px sans-serif';
      context.fillText(label, x + 14, y + 24);
      context.fillStyle = '#f8fafc';
      context.font = 'bold 22px sans-serif';
      context.fillText(value, x + 14, y + 50);
    });
    let y = 438;
    monthlySummary.logs.forEach((log) => {
      context.fillStyle = '#0b1220';
      context.fillRect(32, y, width - 64, rowHeight);
      context.fillStyle = '#fff';
      context.font = 'bold 20px sans-serif';
      context.fillText(`${log.date}  •  ${log.branch}`, 46, y + 28);
      context.fillStyle = log.isOff ? '#fda4af' : '#34d399';
      context.textAlign = 'right';
      context.fillText(log.isOff ? t('OFF') : `${formatHours(log.total)}${log.ot > 0 ? ` (+${formatHours(log.ot)} OT)` : ''}`, width - 46, y + 38);
      context.textAlign = 'left';
      y += rowHeight + 10;
    });
    const link = document.createElement('a');
    link.download = `MyReport-${selectedMonth}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    notify('PNG download වුණා.');
  };
  const exportBackup = () => {
    const blob = new Blob([JSON.stringify({ version: 1, localOnly: true, profile, rosterData: roster }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `MyRoster-Backup-${today()}.json`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify('Backup export වුණා.');
  };
  const importBackup = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed.profile && typeof parsed.profile === 'object') setProfile(normalizeProfile(parsed.profile));
        if (parsed.rosterData && typeof parsed.rosterData === 'object' && !Array.isArray(parsed.rosterData)) setRoster(parsed.rosterData);
        notify('Backup restore වුණා.');
      } catch {
        window.alert(t('Invalid backup file.'));
      } finally {
        event.target.value = '';
      }
    };
    reader.readAsText(file);
  };
  const savePin = () => {
    const clean = newPin.trim();
    if (clean.length < 4) {
      window.alert(t('PIN එක අඩුම තරමේ අංක 4ක් වත් තියෙන්න ඕනේ.'));
      return;
    }
    setPin(clean);
    localStorage.setItem(KEYS.pin, clean);
    setNewPin('');
    notify('PIN update වුණා.');
  };
  const unlock = (event) => {
    event.preventDefault();
    if (pinInput.trim() === pin) {
      setUnlocked(true);
      sessionStorage.setItem(KEYS.session, '1');
      setPinInput('');
      setPinError('');
    } else {
      setPinError(t('PIN එක වැරදියි.'));
    }
  };
  const lock = () => {
    setUnlocked(false);
    sessionStorage.removeItem(KEYS.session);
    setPinInput('');
  };

  if (!unlocked) {
    return localizeTree((
      <div key={welcomeRun} className="welcome-scene">
        <div className="absolute top-4 left-1/2 z-10 -translate-x-1/2">
          <LanguageSelector />
        </div>
        <svg className={`splash-wrap ${welcomeStage !== 'walk' ? 'active' : ''}`} viewBox="0 0 400 400" aria-hidden="true">
          <path d="M200 28c24 0 28 38 48 44s40-26 60-12-8 46 6 62 48-6 58 18-32 34-30 56 38 30 28 54-46 2-58 20 12 46-12 60-38-24-58-16-14 48-40 48-24-38-46-42-42 28-62 12 10-44-6-60-50 4-58-20 34-32 32-54-38-32-26-56 46 0 58-18-10-46 14-58 38 24 58 16 14-52 38-52z" fill="#f59e0b" stroke="#b45309" strokeWidth="5" />
          <circle cx="80" cy="86" r="10" fill="#fbbf24" />
          <circle cx="328" cy="96" r="12" fill="#fbbf24" />
          <circle cx="72" cy="306" r="9" fill="#fbbf24" />
          <circle cx="334" cy="296" r="11" fill="#fbbf24" />
        </svg>

        <svg className={`paint-stream ${welcomeStage !== 'walk' ? 'active' : ''}`} viewBox="0 0 220 200" aria-hidden="true">
          <path d="M18 180 C60 110 120 70 196 28 C168 62 132 105 84 150Z" fill="#f59e0b" stroke="#b45309" strokeWidth="3" />
          <circle cx="152" cy="40" r="8" fill="#fbbf24" />
          <circle cx="192" cy="60" r="6" fill="#fbbf24" />
          <circle cx="118" cy="64" r="7" fill="#fbbf24" />
        </svg>

        <svg className={`boy-actor ${welcomeStage === 'walk' ? 'walk-in' : ''} ${['throw', 'reveal'].includes(welcomeStage) ? 'throw' : ''} ${welcomeStage === 'exit' ? 'exit' : ''}`} viewBox="0 0 120 150" aria-hidden="true">
          <g className="leg-l">
            <rect x="44" y="102" width="12" height="32" rx="6" fill="#374151" />
            <ellipse cx="52" cy="134" rx="11" ry="6" fill="#111827" />
          </g>
          <g className="leg-r">
            <rect x="58" y="102" width="12" height="32" rx="6" fill="#1f2937" />
            <ellipse cx="66" cy="134" rx="11" ry="6" fill="#111827" />
          </g>
          <rect x="40" y="92" width="34" height="18" rx="6" fill="#1f2937" />
          <rect x="38" y="60" width="38" height="36" rx="10" fill="#fff" stroke="#111827" strokeWidth="2.5" />
          <circle cx="57" cy="40" r="20" fill="#fed7aa" stroke="#111827" strokeWidth="2.5" />
          <path d="M37 36c3-18 35-19 40 0-8-6-30-6-40 0z" fill="#1f2937" />
          <circle cx="50" cy="42" r="2" fill="#111827" />
          <circle cx="64" cy="42" r="2" fill="#111827" />
          <path d="M52 51q5 4 10 0" fill="none" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
          <g className="arm-bucket">
            <path d="M72 70l12 16" stroke="#fed7aa" strokeWidth="9" strokeLinecap="round" />
            <path d="M79 82h25l-4 22H83z" fill="#f59e0b" stroke="#92400e" strokeWidth="2.5" />
            <path d="M81 82q10-14 21 0" fill="none" stroke="#92400e" strokeWidth="2.5" />
          </g>
          <path d="M39 71l-9 12" stroke="#fed7aa" strokeWidth="8" strokeLinecap="round" />
        </svg>

        <main className={`login-card ${['reveal', 'exit'].includes(welcomeStage) ? 'show' : ''}`}>
          <div className="login-card-heading">
            <div className="welcome-lock"><Lock className="w-6 h-6" /></div>
            <h1>Welcome back</h1>
            <p>{profile.name} · {t('Personal Roster')}</p>
          </div>
          <form onSubmit={unlock}>
            <label className="pin-label" htmlFor="welcome-pin">PIN</label>
            <div className="pin-field">
              <input id="welcome-pin" type={showPin ? 'text' : 'password'} inputMode="numeric" autoComplete="current-password" value={pinInput} onChange={(event) => setPinInput(event.target.value)} placeholder="PIN ඇතුළත් කරන්න" required />
              <button type="button" className="toggle-pass" onClick={() => setShowPin((visible) => !visible)} aria-label={showPin ? 'Hide PIN' : 'Show PIN'}>{showPin ? 'Hide' : 'Show'}</button>
            </div>
            <p className="pin-hint">Default PIN: 1111</p>
            {pinError && <p className="pin-error" role="alert">{pinError}</p>}
            <button type="submit" className="login-btn">Unlock Roster</button>
          </form>
          <div className="welcome-note"><ShieldCheck className="w-4 h-4" /><span>Device එකේම සුරැකේ · Cloud sync නැත</span></div>
        </main>

        <button type="button" className="replay-btn" onClick={() => { setWelcomeStage('walk'); setWelcomeRun((run) => run + 1); }}>Replay animation</button>
      </div>
    ), language);
  }

  const inputClass = 'w-full bg-slate-950 border border-slate-800 focus:border-emerald-400 outline-none rounded-2xl px-3 py-2.5 text-xs font-semibold text-white';
  const branchSelect = (field, value) => (
    <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2 py-1">
      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
      <select value={value} onChange={(event) => updateShift(field, event.target.value)} className="bg-transparent text-xs font-semibold text-slate-200 outline-none">
        {BRANCHES.map((branch) => <option key={branch} value={branch} className="bg-slate-900">{branch}</option>)}
      </select>
    </div>
  );
  const timeField = (label, field, value, accent = 'emerald') => (
    <div className="space-y-1">
      <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold pl-1">{label}</label>
      <input type="time" value={value} onChange={(event) => updateShift(field, event.target.value)} className={`${inputClass} ${accent === 'amber' ? 'focus:border-amber-400' : 'focus:border-emerald-400'}`} />
    </div>
  );
  const tabClass = (tab, selectedColor) => `app-tab flex flex-col items-center gap-0.5 px-4 py-1 rounded-xl text-[10px] font-extrabold transition ${activeTab === tab ? `${selectedColor} bg-white/5 active` : 'text-slate-400 hover:text-slate-200'}`;

  return localizeTree((
    <div className="app-shell min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 text-slate-100 pb-28">
      <header className="app-header sticky top-0 z-20 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 py-3.5">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="app-avatar w-9 h-9 rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-500 text-slate-950 font-black text-sm flex items-center justify-center">{(profile.name || 'U').slice(0, 1).toUpperCase()}</div>
            <div><h1 className="text-sm font-extrabold text-white">{profile.name}</h1><p className="text-[11px] text-emerald-400 font-medium flex items-center gap-1"><Sparkles className="w-3 h-3" />{profile.role} • {t('Local Vault')}</p></div>
          </div>
          <button type="button" onClick={lock} className="app-button text-xs bg-slate-900 border border-slate-700 text-amber-300 px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" />Lock</button>
        </div>
      </header>
      {toast && <div className="app-toast fixed top-20 left-1/2 -translate-x-1/2 z-30 bg-emerald-400 text-slate-950 text-xs font-extrabold px-4 py-2 rounded-full shadow-xl flex items-center gap-1.5"><Check className="w-3.5 h-3.5" />{toast}</div>}
      <main key={activeTab} className="app-main max-w-lg mx-auto p-4 space-y-4">
        {activeTab === 'roster' && <>
          <section className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-4 space-y-4 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <button type="button" onClick={() => setSelectedDate((date) => shiftDate(date, -1))} aria-label="Previous day" className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300"><ChevronLeft className="w-4 h-4" /></button>
              <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-2xl px-3 py-1.5"><Calendar className="w-4 h-4 text-emerald-400" /><input type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} className="bg-transparent text-sm font-semibold text-white outline-none" /></div>
              <button type="button" onClick={() => setSelectedDate((date) => shiftDate(date, 1))} aria-label="Next day" className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300"><ChevronRight className="w-4 h-4" /></button>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-800 bg-slate-950/70 px-3 py-2">
              <div className="text-[11px] font-bold text-slate-400">
                {specialDayLabel ? <span className="text-amber-300">{t(`${specialDayLabel} OT rule apply වෙයි`)}</span> : <span>Normal weekday OT rule apply වෙයි</span>}
              </div>
              <div className="flex gap-1.5">
                <button type="button" onClick={togglePoya} className={`text-[11px] font-extrabold px-2.5 py-1.5 rounded-xl border ${specialDay === 'poya' ? 'bg-violet-400 text-slate-950 border-violet-300' : 'bg-slate-900 text-violet-300 border-violet-500/30'}`}>
                  {specialDay === 'poya' ? 'Poya ✓' : 'Poya'}
                </button>
                <button type="button" onClick={togglePublicHoliday} className={`text-[11px] font-extrabold px-2.5 py-1.5 rounded-xl border ${(profile.publicHolidayDates || []).includes(selectedDate) ? 'bg-rose-400 text-slate-950 border-rose-300' : 'bg-slate-900 text-rose-300 border-rose-500/30'}`}>
                  {(profile.publicHolidayDates || []).includes(selectedDate) ? 'Holiday ✓' : 'Holiday'}
                </button>
              </div>
            </div>
            {specialDay === 'publicHoliday' && (() => {
              const rule = profile.publicHolidayOtRules?.[selectedDate]
                || profile.specialOtRules?.publicHoliday
                || DEFAULT_PROFILE.specialOtRules.publicHoliday;
              return (
                <div className="rounded-2xl border border-rose-500/30 bg-slate-950/70 p-3 space-y-2.5">
                  <p className="text-[11px] font-extrabold text-rose-300">මෙම Government Holiday එකේ OT rule</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" onClick={() => updatePublicHolidayRule(selectedDate, 'otMode', 'hours')} className={`border rounded-xl px-2 py-2 text-[11px] font-bold ${rule.otMode === 'hours' ? 'bg-rose-400 text-slate-950 border-rose-300' : 'bg-slate-950 text-slate-300 border-slate-800'}`}>පැය ගණනින්</button>
                    <button type="button" onClick={() => updatePublicHolidayRule(selectedDate, 'otMode', 'time')} className={`border rounded-xl px-2 py-2 text-[11px] font-bold ${rule.otMode === 'time' ? 'bg-rose-400 text-slate-950 border-rose-300' : 'bg-slate-950 text-slate-300 border-slate-800'}`}>වෙලාවින්</button>
                  </div>
                  {rule.otMode === 'time' ? (
                    <input type="time" value={rule.otThresholdTime || '21:00'} onChange={(event) => updatePublicHolidayRule(selectedDate, 'otThresholdTime', event.target.value)} className={inputClass} />
                  ) : (
                    <input type="number" min="0" step="0.5" value={rule.otThresholdHours ?? 8} onChange={(event) => updatePublicHolidayRule(selectedDate, 'otThresholdHours', Math.max(0, Number(event.target.value) || 0))} className={inputClass} />
                  )}
                  <input type="number" min="0" step="0.01" value={rule.otHourlyRate ?? 0} onChange={(event) => updatePublicHolidayRule(selectedDate, 'otHourlyRate', Math.max(0, Number(event.target.value) || 0))} className={inputClass} placeholder="OT Hourly Rate (LKR)" />
                </div>
              );
            })()}
            <div className="bg-gradient-to-r from-emerald-500/15 to-sky-500/15 border border-emerald-400/25 rounded-2xl p-3.5 flex items-center justify-between">
              <div><p className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">{shift.isOff ? 'Status' : 'Day Total'}</p><p className="text-lg font-black text-emerald-300">{shift.isOff ? 'OFF DAY' : formatHours(dayTotal)}</p></div>
              {!shift.isOff && <div className="text-right"><p className="text-[11px] uppercase text-slate-400 font-bold">Overtime</p><p className="text-sm font-extrabold text-amber-300">+{formatHours(dayOt)}</p><p className="text-[10px] font-bold text-sky-300">{formatCurrency(dayOtPay)} OT Pay</p></div>}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button type="button" onClick={() => setPreset('full')} className="bg-slate-950 border border-slate-800 text-slate-200 text-xs font-bold py-2.5 rounded-2xl">Full Shift</button>
              <button type="button" onClick={() => setPreset('split')} className="bg-slate-950 border border-slate-800 text-amber-200 text-xs font-bold py-2.5 rounded-2xl">3h Break</button>
              <button type="button" onClick={() => setPreset('off')} className="bg-rose-950/60 border border-rose-900/70 text-rose-300 text-xs font-bold py-2.5 rounded-2xl">Mark OFF</button>
            </div>
          </section>
          {!shift.isOff && <div className="space-y-3">
            <section className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /><span className="text-xs font-extrabold text-emerald-300">Session 1</span>{firstHours > 0 && <span className="text-[11px] bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded-full font-bold">{formatHours(firstHours)}</span>}</div>{branchSelect('s1Branch', shift.s1Branch)}</div>
              <div className="grid grid-cols-2 gap-2.5">{timeField('In', 's1In', shift.s1In)}{timeField('Out', 's1Out', shift.s1Out)}</div>
            </section>
            {!secondShiftOpen && !shift.s2In && !shift.s2Out ? <button type="button" onClick={() => setSecondShiftOpen(true)} className="w-full bg-slate-900/60 border border-dashed border-slate-700 text-amber-300 text-xs font-bold py-3.5 rounded-3xl flex items-center justify-center gap-1.5"><Plus className="w-4 h-4" />Add Second Shift</button> : (
              <section className="bg-slate-900/75 border border-amber-500/30 rounded-3xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2"><div className="flex items-center gap-1.5"><Coffee className="w-4 h-4 text-amber-300" /><span className="text-xs font-extrabold text-amber-300">Session 2</span>{breakHours > 0 && <span className="text-[11px] bg-amber-500/15 text-amber-200 px-2 py-0.5 rounded-full font-bold">Break {formatHours(breakHours)}</span>}</div><div className="flex items-center gap-2">{branchSelect('s2Branch', shift.s2Branch)}<button type="button" onClick={() => { setSecondShiftOpen(false); saveShift({ ...shift, s2Branch: shift.s1Branch, s2In: '', s2Out: '' }); }} className="text-xs text-rose-400 flex items-center gap-0.5 font-bold"><X className="w-3.5 h-3.5" />Remove</button></div></div>
                <div className="grid grid-cols-2 gap-2.5">{timeField('In', 's2In', shift.s2In, 'amber')}{timeField('Out', 's2Out', shift.s2Out, 'amber')}</div>
              </section>
            )}
          </div>}
        </>}
        {activeTab === 'report' && <div className="space-y-3.5">
          <div className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-4 flex items-center justify-between"><span className="text-xs font-extrabold text-slate-200">මාසය තෝරන්න</span><input type="month" value={selectedMonth} onChange={(event) => setSelectedMonth(event.target.value)} className="bg-slate-950 border border-slate-800 rounded-2xl px-3 py-2 text-sm font-semibold text-white outline-none" /></div>
          <div className="grid grid-cols-2 gap-2.5">{[
            ['Worked Days', monthlySummary.workedDays, 'text-white'],
            ['OFF Days', monthlySummary.offDays, 'text-rose-400'],
            ['Total Hours', formatHours(monthlySummary.totalHours), 'text-emerald-400'],
            ['OT Hours', formatHours(monthlySummary.totalOt), 'text-amber-300'],
            ['Basic Salary', formatCurrency(monthlySummary.basicSalary), 'text-sky-300'],
            ['Monthly Bonus', formatCurrency(monthlySummary.monthlyBonus), 'text-fuchsia-300'],
            ['OT Pay', formatCurrency(monthlySummary.otPay), 'text-amber-300'],
            ['Gross Salary', formatCurrency(monthlySummary.grossSalary), 'text-emerald-300']
          ].map(([label, value, color]) => <div key={label} className="bg-slate-900/75 border border-slate-800/90 rounded-2xl p-4"><p className="text-[11px] text-slate-400 font-semibold">{label}</p><p className={`text-base sm:text-lg font-black mt-1 ${color}`}>{value}</p></div>)}</div>
          <div className="grid grid-cols-2 gap-2.5"><button type="button" onClick={copyReport} className="bg-slate-900 border border-sky-500/30 text-sky-300 text-xs font-extrabold py-3 rounded-2xl flex items-center justify-center gap-1.5"><Copy className="w-4 h-4" />Copy Report</button><button type="button" onClick={downloadPng} className="bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 text-xs font-extrabold py-3 rounded-2xl flex items-center justify-center gap-1.5"><Download className="w-4 h-4" />Save PNG</button></div>
          <div className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-3.5 space-y-2">{monthlySummary.logs.length === 0 ? <p className="text-xs text-slate-400 text-center py-6">මෙම මාසයට records නැහැ.</p> : monthlySummary.logs.map((log) => <div key={log.date} className="bg-slate-950/90 border border-slate-800/80 rounded-2xl p-3 flex justify-between items-center text-xs"><div className="space-y-0.5"><p className="font-bold text-white">{log.date} • <span className="text-sky-300">{log.branch}</span></p>{!log.isOff && log.sessions.map((session) => <p key={session} className="text-[11px] text-slate-400">{session}</p>)}</div><div className="text-right"><span className={`font-black ${log.isOff ? 'text-rose-400' : 'text-emerald-400'}`}>{log.isOff ? 'OFF' : formatHours(log.total)}</span>          {!log.isOff && log.ot > 0 && <p className="text-[10px] text-amber-300 font-bold">+{formatHours(log.ot)} OT</p>}{!log.isOff && log.otPay > 0 && <p className="text-[10px] text-sky-300 font-bold">{formatCurrency(log.otPay)} OT Pay</p>}</div></div>)}</div>
        </div>}
        {activeTab === 'settings' && <div className="space-y-3.5">
          <section className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-3.5 flex items-center justify-between gap-3">
            <span className="text-xs font-extrabold text-slate-200">Language</span>
            <LanguageSelector />
          </section>
          <section className="settings-category-list bg-slate-900/75 border border-slate-800/90 rounded-3xl p-3.5">
            <div className="mb-3 flex items-center justify-between">
              <div><p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Settings</p><h2 className="text-sm font-extrabold text-white">සැකසුම් ලැයිස්තුව</h2></div>
              <Settings className="h-5 w-5 text-amber-400" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                ['profile', 'Profile', 'නම සහ branch', User, 'emerald'],
                ['ot', 'OT Rules', 'වැටුප් සැකසුම්', Clock, 'amber'],
                ['holidays', 'Holidays', 'Government holidays', Calendar, 'rose'],
                ['salary', 'Salary', 'Basic & bonus', BarChart3, 'sky'],
                ['security', 'Security', 'PIN protection', KeyRound, 'violet'],
                ['data', 'Backup', 'Import & export', ShieldCheck, 'cyan']
              ].map(([category, title, subtitle, Icon, color]) => (
                <button key={category} type="button" onClick={() => setSettingsCategory(category)} className={`settings-category-card flex min-h-20 items-center gap-2.5 rounded-2xl border p-3 text-left transition ${settingsCategory === category ? 'border-white/30 bg-slate-800/80' : 'border-slate-800 bg-slate-950/70 hover:border-slate-700'}`}>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-${color}-300 bg-slate-800/80`}><Icon className="h-4 w-4" /></span>
                  <span className="min-w-0"><span className="block text-xs font-extrabold text-white">{title}</span><span className="mt-0.5 block truncate text-[10px] font-medium text-slate-400">{subtitle}</span></span>
                </button>
              ))}
            </div>
          </section>

          {settingsCategory === 'profile' && <section className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-4 space-y-3"><h2 className="text-xs font-extrabold text-white flex items-center gap-1.5"><User className="w-4 h-4 text-emerald-400" />Profile Settings</h2><input type="text" value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} placeholder="නම" className={inputClass} /><select value={profile.defaultBranch} onChange={(event) => setProfile({ ...profile, defaultBranch: event.target.value })} className={inputClass}>{BRANCHES.map((branch) => <option key={branch} value={branch} className="bg-slate-900">{branch}</option>)}</select></section>}

          {settingsCategory === 'ot' && <>
            <section className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-4 space-y-3">
              <h2 className="text-xs font-extrabold text-white flex items-center gap-1.5"><Clock className="w-4 h-4 text-amber-400" />OT Calculate කිරීම</h2>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setProfile({ ...profile, otMode: 'hours' })} className={`border rounded-2xl px-3 py-2.5 text-xs font-bold ${profile.otMode === 'hours' ? 'bg-amber-400 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-800'}`}>පැය ගණනින්</button>
                <button type="button" onClick={() => setProfile({ ...profile, otMode: 'time' })} className={`border rounded-2xl px-3 py-2.5 text-xs font-bold ${profile.otMode === 'time' ? 'bg-amber-400 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-800'}`}>වෙලාවින්</button>
              </div>
              {profile.otMode === 'time' ? <div className="space-y-1"><label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold pl-1">OT Start Time</label><input type="time" value={profile.otThresholdTime || '21:00'} onChange={(event) => setProfile({ ...profile, otThresholdTime: event.target.value })} className={inputClass} /></div> : <div className="space-y-1"><label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold pl-1">මුළු පැය ගණනෙන් පස්සේ OT</label><input type="number" min="0" step="0.5" value={profile.otThresholdHours ?? 8} onChange={(event) => setProfile({ ...profile, otThresholdHours: Math.max(0, Number(event.target.value) || 0) })} className={inputClass} /></div>}
            </section>
            <section className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-4 space-y-3">
              <h2 className="text-xs font-extrabold text-white flex items-center gap-1.5"><Calendar className="w-4 h-4 text-violet-400" />Special Day OT Rules</h2>
              <button type="button" onClick={() => setProfile({ ...profile, autoPoyaEnabled: profile.autoPoyaEnabled === false, poyaExcludedDates: profile.autoPoyaEnabled === false ? (profile.poyaExcludedDates || []) : [] })} className={`w-full border rounded-2xl px-3 py-2.5 text-xs font-bold ${profile.autoPoyaEnabled !== false ? 'bg-violet-400 text-slate-950 border-violet-300' : 'bg-slate-950 text-slate-300 border-slate-800'}`}>{profile.autoPoyaEnabled !== false ? '✓ Auto Poya Calendar ON' : 'Auto Poya Calendar OFF'}</button>
              {[
                ['saturday', 'සෙනසුරාදා'],
                ['sunday', 'ඉරිදා'],
                ['poya', 'පෝය දවස'],
                ['publicHoliday', 'Government Holiday (default)']
              ].map(([day, label]) => {
                const rule = profile.specialOtRules?.[day] || DEFAULT_PROFILE.specialOtRules[day];
                return <div key={day} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3 space-y-2.5">
                  <p className="text-xs font-extrabold text-violet-300">{label}</p>
                  <div className="grid grid-cols-2 gap-2"><button type="button" onClick={() => updateSpecialOtRule(day, 'otMode', 'hours')} className={`border rounded-xl px-2 py-2 text-[11px] font-bold ${rule.otMode === 'hours' ? 'bg-violet-400 text-slate-950 border-violet-300' : 'bg-slate-950 text-slate-300 border-slate-800'}`}>පැය ගණනින්</button><button type="button" onClick={() => updateSpecialOtRule(day, 'otMode', 'time')} className={`border rounded-xl px-2 py-2 text-[11px] font-bold ${rule.otMode === 'time' ? 'bg-violet-400 text-slate-950 border-violet-300' : 'bg-slate-950 text-slate-300 border-slate-800'}`}>වෙලාවින්</button></div>
                  {rule.otMode === 'time' ? <div className="space-y-1"><label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold pl-1">OT Start Time</label><input type="time" value={rule.otThresholdTime || '21:00'} onChange={(event) => updateSpecialOtRule(day, 'otThresholdTime', event.target.value)} className={inputClass} /></div> : <div className="space-y-1"><label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold pl-1">මුළු පැය ගණනෙන් පස්සේ OT</label><input type="number" min="0" step="0.5" value={rule.otThresholdHours ?? 8} onChange={(event) => updateSpecialOtRule(day, 'otThresholdHours', Math.max(0, Number(event.target.value) || 0))} className={inputClass} /></div>}
                  <div className="space-y-1"><label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold pl-1">OT Hourly Rate (LKR)</label><input type="number" min="0" step="0.01" value={rule.otHourlyRate ?? 0} onChange={(event) => updateSpecialOtRule(day, 'otHourlyRate', Math.max(0, Number(event.target.value) || 0))} className={inputClass} /></div>
                </div>;
              })}
            </section>
          </>}

          {settingsCategory === 'holidays' && <section className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-4 space-y-3">
            <h2 className="text-xs font-extrabold text-white flex items-center gap-1.5"><Calendar className="w-4 h-4 text-rose-400" />රජයේ නිවාඩු දින</h2>
            <div className="flex gap-2"><input type="date" value={newPublicHolidayDate} onChange={(event) => setNewPublicHolidayDate(event.target.value)} className={`flex-1 ${inputClass}`} /><button type="button" onClick={addPublicHoliday} className="bg-rose-400 text-slate-950 font-extrabold px-4 rounded-2xl text-xs flex items-center gap-1"><Plus className="w-3.5 h-3.5" />Add</button></div>
            {(profile.publicHolidayDates || []).length === 0 ? <p className="text-[11px] text-slate-500 text-center py-3">Government holiday දින එකතු කර නැත.</p> : <div className="space-y-2">{[...(profile.publicHolidayDates || [])].sort().map((date) => {
              const rule = profile.publicHolidayOtRules?.[date] || profile.specialOtRules?.publicHoliday || DEFAULT_PROFILE.specialOtRules.publicHoliday;
              return <div key={date} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3 space-y-2.5"><div className="flex items-center justify-between gap-2"><p className="text-xs font-extrabold text-rose-300">{date}</p><button type="button" onClick={() => removePublicHoliday(date)} className="text-xs text-rose-400 flex items-center gap-1 font-bold"><X className="w-3.5 h-3.5" />Remove</button></div><div className="grid grid-cols-2 gap-2"><button type="button" onClick={() => updatePublicHolidayRule(date, 'otMode', 'hours')} className={`border rounded-xl px-2 py-2 text-[11px] font-bold ${rule.otMode === 'hours' ? 'bg-rose-400 text-slate-950 border-rose-300' : 'bg-slate-950 text-slate-300 border-slate-800'}`}>පැය ගණනින්</button><button type="button" onClick={() => updatePublicHolidayRule(date, 'otMode', 'time')} className={`border rounded-xl px-2 py-2 text-[11px] font-bold ${rule.otMode === 'time' ? 'bg-rose-400 text-slate-950 border-rose-300' : 'bg-slate-950 text-slate-300 border-slate-800'}`}>වෙලාවින්</button></div>{rule.otMode === 'time' ? <input type="time" value={rule.otThresholdTime || '21:00'} onChange={(event) => updatePublicHolidayRule(date, 'otThresholdTime', event.target.value)} className={inputClass} /> : <input type="number" min="0" step="0.5" value={rule.otThresholdHours ?? 8} onChange={(event) => updatePublicHolidayRule(date, 'otThresholdHours', Math.max(0, Number(event.target.value) || 0))} className={inputClass} />}<input type="number" min="0" step="0.01" value={rule.otHourlyRate ?? 0} onChange={(event) => updatePublicHolidayRule(date, 'otHourlyRate', Math.max(0, Number(event.target.value) || 0))} className={inputClass} placeholder="OT Hourly Rate (LKR)" /></div>;
            })}</div>}
          </section>}

          {settingsCategory === 'salary' && <section className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-4 space-y-3">
            <h2 className="text-xs font-extrabold text-white flex items-center gap-1.5"><BarChart3 className="w-4 h-4 text-sky-400" />මසික වැටුප් සැකසුම්</h2>
            <div className="space-y-1"><label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold pl-1">Basic Salary (LKR)</label><input type="number" min="0" step="0.01" value={profile.basicSalary ?? 0} onChange={(event) => setProfile({ ...profile, basicSalary: Math.max(0, Number(event.target.value) || 0) })} className={inputClass} /></div>
            <div className="rounded-2xl border border-fuchsia-400/20 bg-fuchsia-500/5 p-3 space-y-2.5">
              <p className="text-xs font-extrabold text-fuchsia-300">Monthly Bonus</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold pl-1">Month</label>
                  <input type="month" value={bonusMonth} onChange={(event) => selectBonusMonth(event.target.value)} className={inputClass} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold pl-1">Bonus (LKR)</label>
                  <input type="number" min="0" step="0.01" value={bonusAmount} onChange={(event) => setBonusAmount(Math.max(0, Number(event.target.value) || 0))} className={inputClass} />
                </div>
              </div>
              <button type="button" onClick={saveMonthlyBonus} className="w-full bg-fuchsia-400 text-slate-950 text-xs font-extrabold py-2.5 rounded-2xl">Add / Update Bonus</button>
            </div>
            {Object.keys(profile.monthlyBonuses || {}).filter((month) => Number(profile.monthlyBonuses[month]) > 0).sort().length > 0 && (
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold pl-1">Saved Monthly Bonuses</p>
                {Object.keys(profile.monthlyBonuses || {}).filter((month) => Number(profile.monthlyBonuses[month]) > 0).sort().reverse().map((month) => (
                  <div key={month} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 px-3 py-2.5">
                    <button type="button" onClick={() => selectBonusMonth(month)} className="text-left">
                      <p className="text-xs font-extrabold text-white">{month}</p>
                      <p className="mt-0.5 text-[11px] font-bold text-fuchsia-300">{formatCurrency(profile.monthlyBonuses[month])}</p>
                    </button>
                    <button type="button" onClick={() => removeMonthlyBonus(month)} className="text-xs text-rose-400 flex items-center gap-1 font-bold"><X className="w-3.5 h-3.5" />Remove</button>
                  </div>
                ))}
              </div>
            )}
            <div className="space-y-1"><label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold pl-1">OT Hourly Rate (LKR)</label><input type="number" min="0" step="0.01" value={profile.otHourlyRate ?? 0} onChange={(event) => setProfile({ ...profile, otHourlyRate: Math.max(0, Number(event.target.value) || 0) })} className={inputClass} /></div>
          </section>}

          {settingsCategory === 'security' && <section className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-4 space-y-3"><h2 className="text-xs font-extrabold text-white flex items-center gap-1.5"><KeyRound className="w-4 h-4 text-violet-400" />Change PIN</h2><div className="flex gap-2"><input type="password" inputMode="numeric" value={newPin} onChange={(event) => setNewPin(event.target.value)} placeholder="New PIN (min 4)" className={`flex-1 ${inputClass}`} /><button type="button" onClick={savePin} className="bg-emerald-400 text-slate-950 font-extrabold px-4 rounded-2xl text-xs flex items-center gap-1"><Check className="w-3.5 h-3.5" />Save</button></div></section>}

          {settingsCategory === 'data' && <div className="bg-slate-900/75 border border-slate-800/90 rounded-3xl p-4 grid grid-cols-2 gap-2.5"><button type="button" onClick={exportBackup} className="bg-gradient-to-r from-sky-400 to-cyan-400 text-slate-950 font-extrabold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5"><Download className="w-4 h-4" />Export JSON</button><label className="bg-slate-950 border border-sky-500/30 text-sky-300 font-extrabold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 cursor-pointer"><Upload className="w-4 h-4" />Import JSON<input type="file" accept="application/json,.json" onChange={importBackup} className="hidden" /></label></div>}
        </div>}
      </main>
      <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-md bg-slate-900/90 backdrop-blur-xl border border-slate-800/90 rounded-2xl shadow-2xl flex justify-around py-2 px-1">
        <button type="button" onClick={() => setActiveTab('roster')} className={tabClass('roster', 'text-emerald-400')}><Clock className="w-5 h-5" />Roster</button>
        <button type="button" onClick={() => setActiveTab('report')} className={tabClass('report', 'text-sky-400')}><BarChart3 className="w-5 h-5" />My Report</button>
        <button type="button" onClick={() => setActiveTab('settings')} className={tabClass('settings', 'text-amber-400')}><Settings className="w-5 h-5" />Settings</button>
      </nav>
    </div>
  ), language);
}
