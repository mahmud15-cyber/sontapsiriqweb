const telebeler = [
  { ad: "Aysel", bal: 92 },
  { ad: "Murad", bal: 47 },
  { ad: "Nigar", bal: 78 },
  { ad: "Elvin", bal: 85 },
  { ad: "Leyla", bal: 50 }
];
const adlar = telebeler.map(t => t.ad);
console.log(adlar); 
const kecenler = telebeler.filter(t => t.bal >= 51);
console.log(kecenler);
const ortaBal = telebeler.reduce((cem, t) => cem + t.bal, 0) / telebeler.length;
console.log(ortaBal);
const enYaxsi = telebeler.reduce((max, t) => (t.bal > max.bal ? t : max));
console.log(enYaxsi);
const siralanmis = [...telebeler].sort((a, b) => b.bal - a.bal);
console.log(siralanmis); 
function herfQiymeti(bal) {
  if (bal >= 91) return "A";
  if (bal >= 81) return "B";
  if (bal >= 71) return "C";
  if (bal >= 61) return "D";
  if (bal >= 51) return "E";
  return "F";
}

const qiymetli = telebeler.map(t => ({ ...t, qiymet: herfQiymeti(t.bal) }));
console.log(qiymetli);