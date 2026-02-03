const allSaham = [
  "AALI", "ABBA", "ABDA", "ABMM", "ACES", "ACRO", "ADHI", "ADMF", "ADMG", "ADMR",
  "ADRO", "AEG", "AFII", "AGAR", "AGII", "AGRO", "AHAP", "AIIM", "AISA", "AKKU",
  "AKPI", "AKRA", "AKSI", "ALDO", "ALKA", "ALMI", "ALTO", "AMAG", "AMFG", "AMIN",
  "AMRT", "ANDI", "ANJT", "ANTM", "APEX", "APIC", "APLI", "APLN", "ARGO", "ARII",
  "ARNA", "ARTA", "ARTI", "ARTO", "ASBI", "ASDM", "ASGR", "ASII", "ASJT", "ASMI",
  "AUTO", "AVIA", "AXIO", "AYLA", "BABP", "BALI", "BAPA", "BATA", "BBCA", "BBNI",
  "BBRI", "BBTN", "BCAP", "BDMN", "BEES", "BEST", "BFIN", "BISI", "BJBR", "BJTM",
  "BKSW", "BLTA", "BMAS", "BMRI", "BNBA", "BNBR", "BNGA", "BNII", "BNLI", "BNNI",
  "BNPP", "BNQ", "BPTR", "BRAM", "BRIS", "BRMS", "BRPT", "BSDE", "BSIM", "BTEL",
  "BTPS", "BUMI", "BSSR", "BWPT", "BYAN", "CBMF", "CDI", "CENT", "CINT", "CITY",
  "CKRA", "CLPI", "CMNP", "CPIN", "CPNY", "CPRA", "CRPT", "CSAP", "CSIS", "CTRA",
  "CWNG", "DADA", "DAMI", "DATA", "DBSS", "DCII", "DEAL", "DMAS", "DPNS", "DSFI",
  "DSNG", "DSSA", "DUCK", "DWGL", "ELSA", "EMTK", "ERAA", "FAPA", "FAST", "FITX",
  "FIRE", "FPNI", "FREN", "GEMA", "GGRM", "GJTL", "GLOB", "GPSA", "GRAM", "GROW",
  "HAND", "HASIL", "HEAL", "HDFA", "HDTX", "HMSP", "HRME", "HOKI", "ICON", "IDPR",
  "IIKP", "IKAI", "IKBI", "IKJN", "IKPI", "ILKS", "IMAS", "INAI", "INCF", "INDY",
  "INIX", "INKP", "INPC", "INPS", "INRU", "INVS", "IPAC", "IPCC", "IPCM", "IPOL",
  "ISAT", "ITMG", "JAYA", "JAYA", "JAST", "JMAS", "JPFA", "JSMR", "KESM", "KICI",
  "KIKL", "KINX", "KIJA", "KMTR", "KPAL", "KRAS", "KSAT", "LAMM", "LAPD", "LBRI",
  "LINK", "LJTM", "LPCK", "LPKR", "LSIP", "LSPD", "MABA", "MAPI", "MARK", "MAYA",
  "MCOR", "MDIA", "MDKI", "MEGA", "MERK", "META", "MFIN", "MIDI", "MKGI", "MLPT",
  "MNCN", "MOMO", "MPMX", "MRAT", "MSIN", "MTFN", "MYOR", "NABR", "NAGA", "NCLI",
  "NIKL", "NIPS", "NOBU", "NOOR", "NPOL", "NSBF", "OBMD", "ODIN", "OGPS", "OPEN",
  "ORION", "OVAL", "PADI", "PASS", "PBID", "PBKT", "PDDU", "PGAS", "PGLI", "PHAR",
  "PICO", "PIFI", "PMJS", "PNBN", "PNLF", "POLU", "PPRO", "PRDA", "PSAB", "PSDN",
  "PSSI", "PTBA", "PTPP", "PURI", "PWON", "RADAR", "RANC", "RBMS", "RDTX", "RCOM",
  "RGRA", "RIGS", "RISE", "RPLA", "ROTI", "SAFE", "SAPX", "SCBD", "SCMA", "SCOM",
  "SDRA", "SEMA", "SGRO", "SIDO", "SIAP", "SILV", "SMAR", "SMBR", "SMGR", "SMRA",
  "SOCI", "SOFA", "SPTO", "SSIA", "STTP", "SUPER", "SWAT", "SYC", "TAAA", "TBIG",
  "TCID", "TDPM", "TEBE", "TIFA", "TIME", "TLKM", "TOWR", "TRAM", "TRIS", "TURI",
  "UNTR", "UNVR", "VIVA", "WIKA", "WOMF", "WTON", "WSKT", "XDID", "YULA", "ZBRA"
];

// ===== AUTOCOMPLETE SAHAM =====
const sahamInput = document.getElementById('saham');

// Buat container dropdown
const dropdown = document.createElement('div');
dropdown.style.position = 'absolute';
dropdown.style.background = '#020617';
dropdown.style.border = '1px solid #2563eb';
dropdown.style.borderRadius = '8px';
dropdown.style.maxHeight = '200px';
dropdown.style.overflowY = 'auto';
dropdown.style.width = sahamInput.offsetWidth + 'px';
dropdown.style.zIndex = '999';
dropdown.style.display = 'none';
document.body.appendChild(dropdown);

// Posisi dropdown di bawah input
function updateDropdownPosition() {
  const rect = sahamInput.getBoundingClientRect();
  dropdown.style.top = rect.bottom + window.scrollY + 'px';
  dropdown.style.left = rect.left + window.scrollX + 'px';
  dropdown.style.width = rect.width + 'px';
}

// Tampilkan list filter sesuai input
function showSuggestions() {
  const val = sahamInput.value.toUpperCase();
  dropdown.innerHTML = '';
  if (!val) {
    dropdown.style.display = 'none';
    return;
  }
  const matches = allSaham.filter(s => s.startsWith(val));
  if (!matches.length) {
    dropdown.style.display = 'none';
    return;
  }
  matches.forEach(code => {
    const item = document.createElement('div');
    item.textContent = code;
    item.style.padding = '6px 10px';
    item.style.cursor = 'pointer';
    item.style.color = '#f1f5f9';
    item.addEventListener('mouseover', () => item.style.background = '#2563eb');
    item.addEventListener('mouseout', () => item.style.background = 'transparent');
    item.addEventListener('click', () => {
      sahamInput.value = code;
      dropdown.style.display = 'none';
    });
    dropdown.appendChild(item);
  });
  updateDropdownPosition();
  dropdown.style.display = 'block';
}

// Event listeners
sahamInput.addEventListener('input', showSuggestions);
sahamInput.addEventListener('focus', showSuggestions);
window.addEventListener('resize', updateDropdownPosition);
window.addEventListener('scroll', updateDropdownPosition);
document.addEventListener('click', (e) => {
  if (e.target !== sahamInput && !dropdown.contains(e.target)) {
    dropdown.style.display = 'none';
  }
});

const modalAwal = 500000;
let data = JSON.parse(localStorage.getItem("tradingData")) || [];

const modalEl = document.getElementById("modal");
const totalProfitEl = document.getElementById("totalProfit");
const winRateEl = document.getElementById("winRate");
const historyEl = document.getElementById("history");
const warningEl = document.getElementById("warning");

const tglEl = document.getElementById("tgl");
const sahamEl = document.getElementById("saham");
const buyEl = document.getElementById("buy");
const sellEl = document.getElementById("sell");
const lotEl = document.getElementById("lot");
const pModalEl = document.getElementById("pModal");
const pHasilEl = document.getElementById("pHasil");

const stTrade = document.getElementById("stTrade");
const stWinLoss = document.getElementById("stWinLoss");
const stAvgWin = document.getElementById("stAvgWin");
const stAvgLoss = document.getElementById("stAvgLoss");
const stExpect = document.getElementById("stExpect");
const stPF = document.getElementById("stPF");
const stDD = document.getElementById("stDD");

const searchEl = document.getElementById("searchHistory");

// ===== NAVIGATION =====
const navBtns = document.querySelectorAll(".nav button");
const tabs = document.querySelectorAll(".tab-content");

navBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    navBtns.forEach(b => b.classList.remove("active"));
    tabs.forEach(t => t.style.display="none");
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).style.display="block";
  });
});

// ===== DIGITAL CLOCK =====
const clockEl = document.getElementById('digitalClock');
function updateClock(){
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  const s = String(now.getSeconds()).padStart(2,'0');
  clockEl.textContent = `${h}:${m}:${s}`;
}
updateClock();
setInterval(updateClock,1000);

// ===== CHART =====
const ctx = document.getElementById("profitChart").getContext("2d");
let profitChart = new Chart(ctx,{
  type:"bar",
  data:{
    labels:[],
    datasets:[{
      label:"Profit / Loss",
      data:[],
      backgroundColor:[]
    }]
  },
  options:{
    responsive:true,
    plugins:{legend:{display:false}},
    scales:{y:{beginAtZero:true}}
  }
});

function updateChart(){
  profitChart.data.labels = data.map(d=>d.tgl);
  profitChart.data.datasets[0].data = data.map(d=>d.hasil);
  profitChart.data.datasets[0].backgroundColor = data.map(d=>d.hasil>=0?"#22c55e":"#ef4444");
  profitChart.update();
}

// ===== PREVIEW =====
[buyEl, sellEl, lotEl].forEach(el=>{
  el.addEventListener("input",()=>{
    const buy = +buyEl.value;
    const sell = +sellEl.value;
    const lot = +lotEl.value;
    if(buy && sell && lot){
      const modal = buy*lot*100;
      const hasil = (sell-buy)*lot*100;
      pModalEl.textContent = "Rp "+modal.toLocaleString("id-ID");
      pHasilEl.textContent = "Rp "+hasil.toLocaleString("id-ID");
      pHasilEl.className = hasil>=0?"profit":"loss";
    }
  });
});

// ===== ADD TRANSAKSI =====
document.getElementById("addBtn").onclick = ()=>{
  if(!tglEl.value || !sahamEl.value || !buyEl.value || !sellEl.value || !lotEl.value){
    warningEl.textContent="⚠️ Lengkapi semua data!";
    return;
  }

  const buy = +buyEl.value;
  const sell = +sellEl.value;
  const lot = +lotEl.value;
  const hasil = (sell-buy)*lot*100;
  const persen = ((sell-buy)/buy*100).toFixed(2);

  data.push({tgl:tglEl.value,saham:sahamEl.value,buy,sell,lot,hasil,persen});
  localStorage.setItem("tradingData",JSON.stringify(data));

  tglEl.value = sahamEl.value = buyEl.value = sellEl.value = lotEl.value = "";
  pModalEl.textContent = pHasilEl.textContent = "-";
  warningEl.textContent="";

  render();
  updateChart();
};

// ===== DELETE =====
function del(i){
  data.splice(i,1);
  localStorage.setItem("tradingData",JSON.stringify(data));
  render();
  updateChart();
}

// ===== SEARCH =====
searchEl.addEventListener("input",()=>{
  render(searchEl.value.toLowerCase());
});

// ===== RENDER =====
function render(filter=""){
  historyEl.innerHTML="";
  let totalProfit=0, win=0, loss=0, winSum=0, lossSum=0, equity=modalAwal, peak=modalAwal, maxDD=0;

  data.forEach((d,i)=>{
    if(filter && !d.saham.toLowerCase().includes(filter)) return;
    totalProfit+=d.hasil;
    equity+=d.hasil;
    if(d.hasil>0){win++; winSum+=d.hasil;}else{loss++; lossSum+=Math.abs(d.hasil);}
    if(equity>peak) peak=equity;
    const dd = peak-equity;
    if(dd>maxDD) maxDD=dd;

    historyEl.innerHTML+=`
      <tr>
        <td>${d.tgl}</td>
        <td>${d.saham}</td>
        <td>${d.buy}</td>
        <td>${d.sell}</td>
        <td>${d.lot}</td>
        <td class="${d.hasil>=0?'profit':'loss'}">Rp ${d.hasil.toLocaleString("id-ID")}</td>
        <td>${d.persen}%</td>
        <td class="delete" onclick="del(${i})">✖</td>
      </tr>
    `;
  });

  const totalTrade=data.length;
  const winRate=totalTrade?Math.round(win/totalTrade*100):0;
  const avgWin=win?winSum/win:0;
  const avgLoss=loss?lossSum/loss:0;
  const expectancy=totalTrade?(winRate/100*avgWin)-((100-winRate)/100*avgLoss):0;
  const profitFactor=lossSum?(winSum/lossSum).toFixed(2):"∞";
  const ddPercent=((maxDD/modalAwal)*100).toFixed(2);

  modalEl.textContent = "Rp "+(modalAwal+totalProfit).toLocaleString("id-ID");
  totalProfitEl.textContent = "Rp "+totalProfit.toLocaleString("id-ID");
  winRateEl.textContent = winRate+"%";

  stTrade.textContent = totalTrade;
  stWinLoss.textContent = `${win} / ${loss}`;
  stAvgWin.textContent = "Rp "+Math.round(avgWin).toLocaleString("id-ID");
  stAvgLoss.textContent = "Rp "+Math.round(avgLoss).toLocaleString("id-ID");
  stExpect.textContent = "Rp "+Math.round(expectancy).toLocaleString("id-ID");
  stPF.textContent = profitFactor;
  stDD.textContent = `Rp ${maxDD.toLocaleString("id-ID")} (${ddPercent}%)`;
}

// Initial render & chart
render();
updateChart();

const ihsgEl = document.getElementById('stIHSG');
const ihsgPercentEl = document.getElementById('stIHSGPercent');

let ihsgPrice = 7000;

function updateIHSG() {
  const changePercent = (Math.random() * 0.4 - 0.2); // ±0.2%
  ihsgPrice = ihsgPrice * (1 + changePercent / 100);
  ihsgEl.textContent = ihsgPrice.toFixed(2);
  const persen = ((ihsgPrice - 7000) / 7000 * 100).toFixed(2);
  ihsgPercentEl.textContent = `${persen}%`;
  
  // warna hijau/merah
  ihsgEl.style.color = ihsgPrice >= 7000 ? "#22c55e" : "#ef4444";
  ihsgPercentEl.style.color = ihsgPrice >= 7000 ? "#22c55e" : "#ef4444";
}

updateIHSG();
setInterval(updateIHSG, 1000);