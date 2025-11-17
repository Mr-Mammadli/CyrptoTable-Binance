const data = [{
        "name": "Bitcoin",
        "ticker": "BTC",
        "value": "9685",
        "change": "2.83%"
    },
    {
        "name": "Ethereum",
        "ticker": "ETH",
        "value": "210.5",
        "change": "6.17%"
    },
    {
        "name": "Ripple",
        "ticker": "XRP",
        "value": "0.2812",
        "change": "2.47%"
    },
    {
        "name": "Bitcoin Cash",
        "ticker": "BCH",
        "value": "441.4",
        "change": "5.01%"
    },
    {
        "name": "Bitcoin SV",
        "ticker": "BSV",
        "value": "303.17",
        "change": "5.53%"
    },
    {
        "name": "Litecoin",
        "ticker": "LTC",
        "value": "74.935",
        "change": "4.25%"
    },
    {
        "name": "Tether",
        "ticker": "USDT",
        "value": "0.9994",
        "change": "-1.7%"
    },
    {
        "name": "EOS",
        "ticker": "EOS",
        "value": "4.6161",
        "change": "3.15%"
    },
    {
        "name": "Binance Coin",
        "ticker": "BNB",
        "value": "19.824",
        "change": "-3.82%"
    },
    {
        "name": "Cardano",
        "ticker": "ADA",
        "value": "0.060389",
        "change": "2.93%"
    },
    {
        "name": "Tezos",
        "ticker": "XTZ",
        "value": "2.1247",
        "change": "6.12%"
    },
    {
        "name": "Ethereum Classic",
        "ticker": "ETC",
        "value": "12.5988",
        "change": "4.09%"
    },
    {
        "name": "Stellar",
        "ticker": "XLM",
        "value": "0.07034",
        "change": "-4.10%"
    },
    {
        "name": "Monero",
        "ticker": "XMR",
        "value": "79.523",
        "change": "3.45%"
    },
    {
        "name": "TRON",
        "ticker": "TRX",
        "value": "0.020881",
        "change": "5.21%"
    }
];

let current = [...data];
let sortState = null;

const tbody = document.querySelector('#cryptoTable tbody');
const searchInput = document.getElementById('searchInput');
const totalCount = document.getElementById('totalCount');
const emptyDiv = document.getElementById('empty');
const nameArrow = document.getElementById('nameArrow');

function formatNumber(v) {
    const n = Number(v);
    if (Number.isNaN(n)) return v;
    if (Math.abs(n) >= 1000) return n.toLocaleString();
    return n.toString();
}

function render(rows) {
    tbody.innerHTML = '';
    if (!rows.length) {
        document.getElementById('cryptoTable').style.display = 'none';
        emptyDiv.style.display = 'block';
    } else {
        document.getElementById('cryptoTable').style.display = '';
        emptyDiv.style.display = 'none';
    }

    rows.forEach(item => {
        const tr = document.createElement('tr');
        const tdName = document.createElement('td');
        const nameWrap = document.createElement('div');
        nameWrap.className = 'name-cell';
        nameWrap.style.cursor = 'pointer';
        nameWrap.addEventListener('click', () => {
            window.open(`https://www.binance.com/en/trade/${item.ticker}_USDT`, '_blank');
        });
        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.textContent = item.ticker.slice(0, 2).toUpperCase();
        const meta = document.createElement('div');
        const title = document.createElement('div');
        title.textContent = item.name;
        const sub = document.createElement('div');
        sub.className = 'muted';
        sub.textContent = item.ticker;
        meta.appendChild(title);
        meta.appendChild(sub);
        nameWrap.appendChild(avatar);
        nameWrap.appendChild(meta);
        tdName.appendChild(nameWrap);


        const tdTicker = document.createElement('td');
        tdTicker.textContent = item.ticker;


        const tdValue = document.createElement('td');
        tdValue.textContent = formatNumber(item.value);


        const tdChange = document.createElement('td');
        const raw = String(item.change).trim();
        tdChange.textContent = raw;

        const num = parseFloat(raw.replace('%', ''));
        if (!Number.isNaN(num) && num < 0) {
            tdChange.className = 'change-negative';
        } else {
            tdChange.className = 'change-positive';
        }

        tr.appendChild(tdName);
        tr.appendChild(tdTicker);
        tr.appendChild(tdValue);
        tr.appendChild(tdChange);

        tbody.appendChild(tr);
    });

    totalCount.textContent = rows.length;
}

render(current);

function doSearch(q) {
    q = (q || '').trim().toLowerCase();
    if (!q) {
        current = [...data];
    } else {
        current = data.filter(d => d.name.toLowerCase().includes(q) || d.ticker.toLowerCase().includes(q));
    }

    if (sortState) applySort();
    render(current);
}

let searchTimer = null;
searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => doSearch(e.target.value), 180);
});

function applySort() {
    if (!sortState) return;
    current.sort((a, b) => {
        const A = a.name.toLowerCase();
        const B = b.name.toLowerCase();
        if (A < B) return sortState === 'asc' ? -1 : 1;
        if (A > B) return sortState === 'asc' ? 1 : -1;
        return 0;
    });
    render(current);
}

document.querySelector('th[data-key="name"]').addEventListener('click', () => {
    if (!sortState) sortState = 'asc';
    else if (sortState === 'asc') sortState = 'desc';
    else sortState = null;

    if (sortState === 'asc') nameArrow.textContent = '▲';
    else if (sortState === 'desc') nameArrow.textContent = '▼';
    else nameArrow.textContent = '⇅';

    applySort();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        searchInput.value = '';
        doSearch('');
    }
});