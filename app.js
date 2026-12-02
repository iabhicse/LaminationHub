
// ═════════════════════════════════════════════════════════════════════════════
// ADMIN HAMPER PRODUCT SELECTOR & PLACEMENT LOGIC
// ═════════════════════════════════════════════════════════════════════════════
function renderHamperAdminProductPickers() {
    const baseContainer = document.getElementById('hamper-select-base');
    const addon1Container = document.getElementById('hamper-select-addon1');
    const addon2Container = document.getElementById('hamper-select-addon2');

    if (!baseContainer || !addon1Container || !addon2Container) return;

    const baseIds = settings.hamperBaseIds || [];
    const addon1Ids = settings.hamperAddon1Ids || [];
    const addon2Ids = settings.hamperAddon2Ids || [];

    const fallbackImg = 'https://placehold.co/100x100/e44c89/white?text=Gift';

    const renderList = (container, selectedIds, stepKey) => {
        if (products.length === 0) {
            container.innerHTML = '<p class="text-xs text-gray-400 p-2 col-span-2">No products loaded yet.</p>';
            return;
        }
        container.innerHTML = products.map(p => {
            const isChecked = selectedIds.includes(p.id);
            const price = p.salePrice || p.price;
            return `
                <label class="flex items-center gap-2 p-1.5 rounded-lg border ${isChecked ? 'border-primary bg-pink-50/50 dark:bg-pink-900/20' : 'border-gray-150 dark:border-gray-700'} hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition">
                    <input type="checkbox" value="${p.id}" ${isChecked ? 'checked' : ''} onchange="toggleHamperAdminProduct('${stepKey}', '${p.id}', this.checked)" class="accent-primary w-3.5 h-3.5">
                    <img referrerpolicy="no-referrer" src="${p.img || fallbackImg}" class="w-8 h-8 rounded object-cover flex-shrink-0" onerror="this.src='${fallbackImg}'">
                    <div class="flex-1 min-w-0">
                        <p class="font-bold text-[11px] text-gray-800 dark:text-gray-200 truncate leading-tight">${p.name}</p>
                        <span class="text-[10px] text-primary font-bold">₹${price}</span>
                    </div>
                </label>
            `;
        }).join('');
    };

    renderList(baseContainer, baseIds, 'base');
    renderList(addon1Container, addon1Ids, 'addon1');
    renderList(addon2Container, addon2Ids, 'addon2');

    updateHamperAdminCounts();
}

function toggleHamperAdminProduct(stepKey, productId, isChecked) {
    if (stepKey === 'base') {
        settings.hamperBaseIds = settings.hamperBaseIds || [];
        if (isChecked) {
            if (!settings.hamperBaseIds.includes(productId)) settings.hamperBaseIds.push(productId);
        } else {
            settings.hamperBaseIds = settings.hamperBaseIds.filter(id => id !== productId);
        }
    } else if (stepKey === 'addon1') {
        settings.hamperAddon1Ids = settings.hamperAddon1Ids || [];
        if (isChecked) {
            if (!settings.hamperAddon1Ids.includes(productId)) settings.hamperAddon1Ids.push(productId);
        } else {
            settings.hamperAddon1Ids = settings.hamperAddon1Ids.filter(id => id !== productId);
        }
    } else if (stepKey === 'addon2') {
        settings.hamperAddon2Ids = settings.hamperAddon2Ids || [];
        if (isChecked) {
            if (!settings.hamperAddon2Ids.includes(productId)) settings.hamperAddon2Ids.push(productId);
        } else {
            settings.hamperAddon2Ids = settings.hamperAddon2Ids.filter(id => id !== productId);
        }
    }
    updateHamperAdminCounts();
}

function updateHamperAdminCounts() {
    const c1 = document.getElementById('hamper-base-count');
    const c2 = document.getElementById('hamper-addon1-count');
    const c3 = document.getElementById('hamper-addon2-count');
    if (c1) c1.textContent = (settings.hamperBaseIds || []).length + ' selected';
    if (c2) c2.textContent = (settings.hamperAddon1Ids || []).length + ' selected';
    if (c3) c3.textContent = (settings.hamperAddon2Ids || []).length + ' selected';
}


// ═════════════════════════════════════════════════════════════════════════════
// PRODUCT PREVIEW FIT TOGGLE & MAGIC MUG THERMAL SIMULATOR
// ═════════════════════════════════════════════════════════════════════════════
let isModalImgContain = true;
function toggleModalImgFit() {
    const img = document.getElementById('modal-img');
    const overlay = document.getElementById('preview-overlay');
    const fitText = document.getElementById('fit-text');
    const fitIcon = document.getElementById('fit-icon');
    if (!img) return;

    isModalImgContain = !isModalImgContain;
    if (isModalImgContain) {
        img.className = 'max-w-full max-h-full w-auto h-auto object-contain mx-auto transition duration-300';
        if (overlay) overlay.className = 'absolute inset-2 max-w-full max-h-full w-auto h-auto object-contain mx-auto opacity-85 mix-blend-multiply hidden pointer-events-none';
        if (fitText) fitText.textContent = 'Full Image';
        if (fitIcon) fitIcon.className = 'fas fa-expand-arrows-alt text-[10px]';
    } else {
        img.className = 'w-full h-full object-cover mx-auto transition duration-300';
        if (overlay) overlay.className = 'absolute inset-0 w-full h-full object-cover opacity-85 mix-blend-multiply hidden pointer-events-none';
        if (fitText) fitText.textContent = 'Fill Frame';
        if (fitIcon) fitIcon.className = 'fas fa-compress-arrows-alt text-[10px]';
    }
}

let isMugHotState = true;
function initMagicMugSimulator() {
    const name = (activeProduct && activeProduct.name ? activeProduct.name : '').toLowerCase();
    const cat = (activeProduct && activeProduct.category ? activeProduct.category : '').toLowerCase();
    const isMagicMug = name.includes('magic') && (name.includes('mug') || cat.includes('mug'));

    const simBox = document.getElementById('magic-mug-sim-container');
    const mask = document.getElementById('magic-mug-mask');
    const tempSlider = document.getElementById('mug-temp-slider');
    const tempVal = document.getElementById('mug-temp-val');

    if (isMagicMug) {
        if (simBox) simBox.classList.remove('hidden');
        if (mask) {
            mask.classList.remove('hidden');
            mask.style.opacity = '0';
        }
        if (tempSlider) tempSlider.value = '85';
        if (tempVal) tempVal.textContent = '85°C (Hot)';
        isMugHotState = true;
    } else {
        if (simBox) simBox.classList.add('hidden');
        if (mask) mask.classList.add('hidden');
    }
}

function pourHotWater() {
    const mask = document.getElementById('magic-mug-mask');
    const tempSlider = document.getElementById('mug-temp-slider');
    const tempVal = document.getElementById('mug-temp-val');
    const steam = document.getElementById('magic-steam-icon');

    if (mask) mask.style.opacity = '0';
    if (tempSlider) tempSlider.value = '85';
    if (tempVal) tempVal.textContent = '85°C (Hot)';
    if (steam) steam.className = 'fas fa-mug-hot text-amber-600 dark:text-amber-400 animate-bounce';
    isMugHotState = true;
}

function coolDownMug() {
    const mask = document.getElementById('magic-mug-mask');
    const tempSlider = document.getElementById('mug-temp-slider');
    const tempVal = document.getElementById('mug-temp-val');
    const steam = document.getElementById('magic-steam-icon');

    if (mask) {
        mask.classList.remove('hidden');
        mask.style.opacity = '0.96';
    }
    if (tempSlider) tempSlider.value = '20';
    if (tempVal) tempVal.textContent = '20°C (Cold)';
    if (steam) steam.className = 'fas fa-snowflake text-blue-500';
    isMugHotState = false;
}

function handleMugTempChange(val) {
    const mask = document.getElementById('magic-mug-mask');
    const tempVal = document.getElementById('mug-temp-val');
    const steam = document.getElementById('magic-steam-icon');
    const num = Number(val);

    if (tempVal) tempVal.textContent = `${num}°C (${num >= 50 ? 'Hot' : 'Cold'})`;
    if (steam) {
        steam.className = num >= 50 ? 'fas fa-mug-hot text-amber-600 dark:text-amber-400' : 'fas fa-snowflake text-blue-500';
    }
    if (mask) {
        mask.classList.remove('hidden');
        const opacity = Math.max(0, Math.min(0.96, (85 - num) / 65));
        mask.style.opacity = opacity.toFixed(2);
    }
    isMugHotState = num >= 50;
}

// ═════════════════════════════════════════════════════════════════════════════
// SALES ANALYTICS DASHBOARD & 1-CLICK WHATSAPP EXPORT
// ═════════════════════════════════════════════════════════════════════════════
function updateAdminAnalytics() {
    const totalOrders = orders.length;
    let totalRevenue = 0;
    let deliveredCount = 0;
    let processingCount = 0;
    const productCounts = {};

    orders.forEach(o => {
        const amt = Number(o.price) || 0;
        totalRevenue += amt;
        if (o.status === 'Delivered') deliveredCount++;
        if (o.status === 'Processing') processingCount++;

        const prodName = o.product || 'Custom Gift';
        productCounts[prodName] = (productCounts[prodName] || 0) + 1;
    });

    const aov = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

    const contactMap = new Map();
    leads.forEach(l => {
        const clean = (l.phone || '').replace(/\D/g, '');
        if (clean.length >= 10) {
            contactMap.set(clean, { name: l.name || 'Visitor', phone: clean, source: 'Visitor / Welcome Popup', date: l.date || '' });
        }
    });
    orders.forEach(o => {
        if (o.customer && o.customer.phone) {
            const clean = o.customer.phone.replace(/\D/g, '');
            if (clean.length >= 10) {
                contactMap.set(clean, { name: o.customer.name || 'Customer', phone: clean, source: 'Order #' + o.id, date: o.date || '' });
            }
        }
    });

    const uniqueContacts = Array.from(contactMap.values());

    const elAov = document.getElementById('stat-aov');
    const elDelivered = document.getElementById('stat-delivered');
    const elProcessing = document.getElementById('stat-processing');
    const elContacts = document.getElementById('stat-unique-contacts');
    const elTopProducts = document.getElementById('admin-top-products');

    if (elAov) elAov.textContent = `₹${aov}`;
    if (elDelivered) elDelivered.textContent = deliveredCount;
    if (elProcessing) elProcessing.textContent = processingCount;
    if (elContacts) elContacts.textContent = uniqueContacts.length;

    if (elTopProducts) {
        const sortedProds = Object.entries(productCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
        if (sortedProds.length === 0) {
            elTopProducts.innerHTML = '<p class="text-xs text-gray-400 italic">No sales recorded yet. Leaderboard updates with each order.</p>';
        } else {
            elTopProducts.innerHTML = sortedProds.map(([pName, count], idx) => {
                const pct = Math.round((count / totalOrders) * 100);
                return `
                    <div class="flex items-center justify-between text-xs p-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700">
                        <div class="flex items-center gap-2">
                            <span class="w-5 h-5 rounded-full ${idx === 0 ? 'bg-amber-400 text-amber-950 font-black' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'} flex items-center justify-center text-[10px]">${idx + 1}</span>
                            <span class="font-bold text-gray-800 dark:text-gray-200">${pName}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="w-20 bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden hidden sm:block">
                                <div class="bg-primary h-full rounded-full" style="width: ${pct}%"></div>
                            </div>
                            <span class="font-black text-primary">${count} sold</span>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }
}

function exportContactsCSV() {
    const contactMap = new Map();
    leads.forEach(l => {
        const clean = (l.phone || '').replace(/\D/g, '');
        if (clean.length >= 10) {
            contactMap.set(clean, { name: l.name || 'Visitor', phone: clean, source: 'Visitor Popup', date: l.date || '' });
        }
    });
    orders.forEach(o => {
        if (o.customer && o.customer.phone) {
            const clean = o.customer.phone.replace(/\D/g, '');
            if (clean.length >= 10) {
                contactMap.set(clean, { name: o.customer.name || 'Customer', phone: clean, source: 'Order #' + o.id, date: o.date || '' });
            }
        }
    });

    const contacts = Array.from(contactMap.values());
    if (contacts.length === 0) {
        return alert('No contacts found yet to export.');
    }

    let csvContent = 'Name,Phone,Source,Date\n';
    contacts.forEach(c => {
        const cleanName = (c.name || '').replace(/,/g, ' ');
        csvContent += `"${cleanName}","${c.phone}","${c.source}","${c.date}"\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Lamination_Hub_WhatsApp_Contacts_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert(`Exported ${contacts.length} unique customer & visitor numbers to CSV!`);
}

function copyAllWhatsAppNumbers() {
    const cleanNumbers = new Set();
    leads.forEach(l => {
        const clean = (l.phone || '').replace(/\D/g, '');
        if (clean.length >= 10) cleanNumbers.add(clean.slice(-10));
    });
    orders.forEach(o => {
        if (o.customer && o.customer.phone) {
            const clean = o.customer.phone.replace(/\D/g, '');
            if (clean.length >= 10) cleanNumbers.add(clean.slice(-10));
        }
    });

    const list = Array.from(cleanNumbers);
    if (list.length === 0) {
        return alert('No phone numbers recorded yet.');
    }

    const textToCopy = list.join(', ');
    if (navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy).then(() => {
            alert(`Copied ${list.length} WhatsApp numbers to clipboard ready for broadcast!`);
        }).catch(() => {
            prompt('Copy numbers:', textToCopy);
        });
    } else {
        prompt('Copy numbers:', textToCopy);
    }
}


// ═════════════════════════════════════════════════════════════════════════════
// TRADE ACCESS LOGIN & VISITOR LEAD CAPTURE PORTAL
// ═════════════════════════════════════════════════════════════════════════════
function showVisitorInlineError(elId, html) {
    const el = document.getElementById(elId);
    if (!el) return;
    if (!html) {
        el.innerHTML = '';
        el.classList.add('hidden');
        return;
    }
    el.innerHTML = html;
    el.classList.remove('hidden');
}

function showVisitorToast(msg) {
    let toast = document.getElementById('lh-visitor-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'lh-visitor-toast';
        toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[3500] px-5 py-3 rounded-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-pink-200 dark:border-gray-700 shadow-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-opacity duration-300';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-primary inline-block"></span><span>${msg}</span>`;
    toast.style.opacity = '1';
    toast.classList.remove('hidden');
    clearTimeout(globalThis.__visToastTimer);
    globalThis.__visToastTimer = setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, 3200);
}

function showToast(msg) {
    if (typeof document === 'undefined') return;
    showVisitorToast(msg);
}

function switchVisitorTab(tab) {
    const isReg = tab === 'registered';
    const tabNew = document.getElementById('vis-tab-new');
    const tabReg = document.getElementById('vis-tab-registered');
    const paneNew = document.getElementById('vis-pane-new');
    const paneReg = document.getElementById('vis-pane-registered');

    const activeCls = 'py-2.5 px-3 rounded-full text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] bg-gradient-to-r from-primary to-rose-600 text-white shadow-sm transition cursor-pointer';
    const inactiveCls = 'py-2.5 px-3 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-gray-500 dark:text-gray-400 hover:text-primary transition cursor-pointer';

    if (tabNew && tabReg) {
        tabNew.style.background = '';
        tabReg.style.background = '';
        if (isReg) {
            tabNew.className = inactiveCls;
            tabReg.className = activeCls;
        } else {
            tabNew.className = activeCls;
            tabReg.className = inactiveCls;
        }
    }

    if (paneNew) paneNew.classList.toggle('hidden', isReg);
    if (paneReg) paneReg.classList.toggle('hidden', !isReg);
    showVisitorInlineError('vis-new-error', '');
    showVisitorInlineError('vis-reg-error', '');
}

function switchToNewWithPhone(phone) {
    switchVisitorTab('new');
    const phoneInput = document.getElementById('vis-phone');
    if (phoneInput && phone) phoneInput.value = phone;
    const nameInput = document.getElementById('vis-name');
    if (nameInput) nameInput.focus();
}

function openVisitorLoginModal(tab = 'new') {
    if (typeof closeProfileModal === 'function') closeProfileModal();
    const titleEl = document.getElementById('vis-store-title');
    if (titleEl && typeof settings !== 'undefined' && settings.name) {
        titleEl.textContent = settings.name.toUpperCase();
    }
    switchVisitorTab(tab);
    const modal = document.getElementById('visitor-modal');
    if (modal) modal.classList.remove('hidden');
}

function checkVisitorModal() {
    const saved = safeJSONParse('lh_visitor', null);
    const savedPhone = localStorage.getItem('lh_customer_phone') || '';
    if ((!saved || !saved.phone) && !savedPhone) {
        setTimeout(() => {
            openVisitorLoginModal('new');
        }, 1200);
    }
}

function closeVisitorModal() {
    const modal = document.getElementById('visitor-modal');
    if (modal) modal.classList.add('hidden');
}

function persistCustomerSession(visitorObj) {
    const cleanPhone = (visitorObj.phone || '').replace(/\D/g, '').slice(-10);
    localStorage.setItem('lh_visitor', JSON.stringify(visitorObj));
    localStorage.setItem('lh_visitor_done', '1');
    localStorage.setItem('lh_visitor_name', visitorObj.name || 'Customer');
    if (cleanPhone.length === 10) {
        localStorage.setItem('lh_customer_phone', cleanPhone);
        localStorage.setItem('lh_customer_user', JSON.stringify({
            name: visitorObj.name || 'Customer',
            phone: cleanPhone,
            state: visitorObj.state || '',
            city: visitorObj.city || '',
            loggedIn: true,
            type: 'phone'
        }));
    }
    if (typeof renderCustomerProfile === 'function') renderCustomerProfile();
}

let pendingVisitorLead = null;

function upsertLeadRecord(visitorObj) {
    if (!visitorObj || !visitorObj.phone) return;
    if (!Array.isArray(leads)) leads = [];
    const cleanPhone = (visitorObj.phone || '').replace(/\D/g, '').slice(-10);
    if (cleanPhone.length < 10) return;
    const existingIdx = leads.findIndex(l => l && (l.phone || '').replace(/\D/g, '').slice(-10) === cleanPhone);
    if (existingIdx !== -1) {
        leads[existingIdx] = Object.assign({}, leads[existingIdx], visitorObj, { id: leads[existingIdx].id || visitorObj.id });
    } else {
        leads.unshift(visitorObj);
    }
}

function submitVisitor() {
    const nameInput = document.getElementById('vis-name');
    const phoneInput = document.getElementById('vis-phone');
    const stateInput = document.getElementById('vis-state');
    const cityInput = document.getElementById('vis-city');
    const waOptInInput = document.getElementById('vis-wa-optin');

    const name = nameInput ? nameInput.value.trim() : '';
    const rawPhone = phoneInput ? phoneInput.value.trim() : '';
    const state = stateInput ? stateInput.value.trim() : '';
    const city = cityInput ? cityInput.value.trim() : '';
    const waOptIn = waOptInInput ? waOptInInput.checked : false;

    showVisitorInlineError('vis-new-error', '');

    if (!name || name.length < 2) {
        showVisitorInlineError('vis-new-error', 'Please enter your full name.');
        if (nameInput) nameInput.focus();
        return;
    }
    const digits = rawPhone.replace(/\D/g, '');
    if (digits.length < 10) {
        showVisitorInlineError('vis-new-error', 'Please enter a valid 10-digit mobile number.');
        if (phoneInput) phoneInput.focus();
        return;
    }

    const cleanPhone = digits.slice(-10);
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB') + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const visitorObj = {
        id: 'VIS-' + Date.now().toString().slice(-6),
        name,
        phone: cleanPhone,
        state,
        city,
        waOptIn,
        date: dateStr,
        timestamp: Date.now()
    };

    upsertLeadRecord(visitorObj);
    persistCustomerSession(visitorObj);
    if (firebaseInitStarted && !firebaseSynced) {
        pendingVisitorLead = visitorObj;
    } else {
        pendingVisitorLead = null;
        saveData(['leads']);
    }
    renderAdminLeads();

    closeVisitorModal();
    showVisitorToast(`Welcome, ${name}! Catalogue unlocked.`);
}

function submitRegisteredVisitor(retryCount = 0) {
    const phoneInput = document.getElementById('vis-reg-phone');
    const rawPhone = phoneInput ? phoneInput.value.trim() : '';
    showVisitorInlineError('vis-reg-error', '');

    const digits = rawPhone.replace(/\D/g, '');
    if (digits.length < 10) {
        showVisitorInlineError('vis-reg-error', 'Please enter your valid 10-digit registered mobile number.');
        if (phoneInput) phoneInput.focus();
        return;
    }

    if (firebaseInitStarted && !firebaseSynced && retryCount < 6) {
        showVisitorInlineError('vis-reg-error', 'Connecting to store database, please wait...');
        setTimeout(() => submitRegisteredVisitor(retryCount + 1), 600);
        return;
    }

    const cleanPhone = digits.slice(-10);
    const matchedLead = (Array.isArray(leads) ? leads : []).find(l => l && (l.phone || '').replace(/\D/g, '').slice(-10) === cleanPhone);
    const matchedOrder = !matchedLead ? (Array.isArray(orders) ? orders : []).find(o => o && o.customer && (o.customer.phone || '').replace(/\D/g, '').slice(-10) === cleanPhone) : null;

    const found = matchedLead || (matchedOrder ? {
        name: matchedOrder.customer.name || 'Customer',
        phone: cleanPhone,
        state: '',
        city: '',
        address: matchedOrder.customer.address || ''
    } : null);

    if (!found) {
        showVisitorInlineError(
            'vis-reg-error',
            `Number not found yet. <button type="button" onclick="switchToNewWithPhone('${cleanPhone}')" class="underline text-primary font-bold ml-1 cursor-pointer">Register as New Customer →</button>`
        );
        return;
    }

    const visitorObj = {
        id: found.id || ('VIS-' + Date.now().toString().slice(-6)),
        name: found.name || 'Customer',
        phone: cleanPhone,
        state: found.state || '',
        city: found.city || '',
        waOptIn: !!found.waOptIn,
        date: found.date || new Date().toLocaleDateString('en-GB'),
        timestamp: found.timestamp || Date.now()
    };

    persistCustomerSession(visitorObj);
    closeVisitorModal();
    showVisitorToast(`Welcome back, ${visitorObj.name}!`);
}

function deleteAdminLead(idx) {
    if (!confirm('Are you sure you want to delete this visitor record?')) return;
    leads.splice(idx, 1);
    saveData(['leads']);
    renderAdminLeads();
}


// ═════════════════════════════════════════════════════════════════════════════
// CHANGEABLE WEBSITE BACKGROUND SYSTEM
// ═════════════════════════════════════════════════════════════════════════════
const BG_PRESETS = {
    'none': '',
    'diwali_gold': 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2000&auto=format&fit=crop',
    'hearts_love': 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2000&auto=format&fit=crop',
    'gifting_confetti': 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=2000&auto=format&fit=crop',
    'luxury_floral': 'https://images.unsplash.com/photo-1533158307587-828f0a76ef46?q=80&w=2000&auto=format&fit=crop',
    'wooden_studio': 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=2000&auto=format&fit=crop',
    'starry_night': 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=2000&auto=format&fit=crop'
};

function applySiteBackground() {
    const bgEl = document.getElementById('site-background');
    const overlayEl = document.getElementById('site-bg-overlay');
    if (!bgEl) return;

    let bgUrl = '';
    const preset = settings.bgPreset || 'none';

    if (preset === 'custom' && settings.bgCustomUrl) {
        let customUrl = settings.bgCustomUrl.trim();
        const driveMatch = customUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || customUrl.match(/id=([a-zA-Z0-9_-]+)/);
        if (driveMatch && driveMatch[1]) {
            customUrl = `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
        }
        bgUrl = customUrl;
    } else if (BG_PRESETS[preset]) {
        bgUrl = BG_PRESETS[preset];
    }

    if (bgUrl) {
        bgEl.style.backgroundImage = `url('${bgUrl}')`;
        const opacity = (Number(settings.bgOpacity) || 20) / 100;
        bgEl.style.opacity = opacity;
        bgEl.classList.remove('hidden');
        if (overlayEl) overlayEl.classList.remove('hidden');
    } else {
        bgEl.style.backgroundImage = 'none';
        bgEl.style.opacity = '0';
        if (overlayEl) overlayEl.classList.add('hidden');
    }
}

function toggleBgQuickPicker() {
    const picker = document.getElementById('bg-quick-picker');
    if (picker) picker.classList.toggle('hidden');
}

function selectQuickBackground(preset) {
    settings.bgPreset = preset;
    applySiteBackground();
    
    // Hamper banner visibility
    const hamperBanner = document.getElementById('hamper-home-banner');
    if (hamperBanner) {
        if (settings.hamperEnabled === false) {
            hamperBanner.classList.add('hidden');
        } else {
            hamperBanner.classList.remove('hidden');
        }
    }
    toggleBgQuickPicker();
}


// ═════════════════════════════════════════════════════════════════════════════
// 1-CLICK PHOTO FILTERS & CROPPER
// ═════════════════════════════════════════════════════════════════════════════
let activeCustomFilter = 'Original';
let activePhotoRotation = 0;
let activePhotoFit = 'cover';

function applyPhotoFilter(filterCss, filterName) {
    activeCustomFilter = filterName;
    const overlay = document.getElementById('preview-overlay');
    if (overlay) {
        overlay.style.filter = filterCss;
    }
    const label = document.getElementById('active-filter-label');
    if (label) label.textContent = filterName;

    document.querySelectorAll('.filter-pill-btn').forEach(btn => {
        if (btn.textContent.includes(filterName) || (filterName === 'Original' && btn.textContent.trim() === 'Original')) {
            btn.className = 'filter-pill-btn active whitespace-nowrap px-2.5 py-1 rounded-full text-xs font-semibold bg-primary text-white shadow-xs';
        } else {
            btn.className = 'filter-pill-btn whitespace-nowrap px-2.5 py-1 rounded-full text-xs font-semibold bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:border-primary';
        }
    });
}

function setPhotoFit(fit) {
    activePhotoFit = fit;
    const overlay = document.getElementById('preview-overlay');
    if (overlay) {
        overlay.style.objectFit = fit;
    }
    const btnCover = document.getElementById('fit-cover-btn');
    const btnContain = document.getElementById('fit-contain-btn');
    if (btnCover && btnContain) {
        if (fit === 'cover') {
            btnCover.className = 'fit-btn active px-2.5 py-0.5 rounded text-[11px] font-bold bg-primary text-white';
            btnContain.className = 'fit-btn px-2.5 py-0.5 rounded text-[11px] font-bold bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600';
        } else {
            btnContain.className = 'fit-btn active px-2.5 py-0.5 rounded text-[11px] font-bold bg-primary text-white';
            btnCover.className = 'fit-btn px-2.5 py-0.5 rounded text-[11px] font-bold bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600';
        }
    }
}

function rotatePreviewPhoto() {
    activePhotoRotation = (activePhotoRotation + 90) % 360;
    const overlay = document.getElementById('preview-overlay');
    if (overlay) {
        overlay.style.transform = `rotate(${activePhotoRotation}deg)`;
    }
}

// ═════════════════════════════════════════════════════════════════════════════
// SMART WHATSAPP FLOATING HELP BUBBLE
// ═════════════════════════════════════════════════════════════════════════════
function toggleWAHelpBubble() {
    const bubble = document.getElementById('wa-help-bubble');
    if (bubble) bubble.classList.toggle('hidden');
}

function triggerWAPrompt(type) {
    const wa = settings.wa || '918726195000';
    let text = '';
    if (type === 'photos') {
        text = `Hello ${settings.name || 'Lamination Hub'}, I want to order a custom photo frame/gift and would like to share my photos with you.`;
    } else if (type === 'delivery') {
        text = `Hello ${settings.name || 'Lamination Hub'}, can you please tell me how many days delivery takes for my pincode/city?`;
    } else if (type === 'budget') {
        text = `Hello ${settings.name || 'Lamination Hub'}, I am looking for a beautiful personalized gift under ₹500. Can you please recommend your best options?`;
    } else {
        text = `Hello ${settings.name || 'Lamination Hub'}, I have an inquiry about your customized gifts.`;
    }
    const bubble = document.getElementById('wa-help-bubble');
    if (bubble) bubble.classList.add('hidden');
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank');
}

// ═════════════════════════════════════════════════════════════════════════════
// CREATE YOUR OWN GIFT HAMPER (COMBO BUILDER)
// ═════════════════════════════════════════════════════════════════════════════
let hamperSelection = {
    base: null,
    addon1: null,
    addon2: null
};

function openHamperBuilder() {
    const modal = document.getElementById('hamper-modal');
    if (!modal) return;

    // Priority 1: Use exact products selected by Admin in Admin Panel
    let baseItems = (settings.hamperBaseIds && settings.hamperBaseIds.length) 
        ? products.filter(p => settings.hamperBaseIds.includes(p.id)) 
        : [];
    let addon1Items = (settings.hamperAddon1Ids && settings.hamperAddon1Ids.length) 
        ? products.filter(p => settings.hamperAddon1Ids.includes(p.id)) 
        : [];
    let addon2Items = (settings.hamperAddon2Ids && settings.hamperAddon2Ids.length) 
        ? products.filter(p => settings.hamperAddon2Ids.includes(p.id)) 
        : [];

    // Fallback: If no products explicitly selected, use keywords
    const matchKeys = (p, keys) => {
        const txt = `${p.name || ''} ${p.category || ''} ${p.desc || ''}`.toLowerCase();
        return keys.some(k => txt.includes(k));
    };

    if (baseItems.length === 0) {
        const baseKeys = (settings.hamperBase || 'frame, plaque, canvas').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
        baseItems = products.filter(p => matchKeys(p, baseKeys)).slice(0, 8);
    }
    if (addon1Items.length === 0) {
        const addon1Keys = (settings.hamperAddon1 || 'mug, cushion, pillow, bottle, lamp').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
        addon1Items = products.filter(p => matchKeys(p, addon1Keys)).slice(0, 8);
    }
    if (addon2Items.length === 0) {
        const addon2Keys = (settings.hamperAddon2 || 'keychain, clock, bank, wallet, puzzle, card').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
        addon2Items = products.filter(p => matchKeys(p, addon2Keys)).slice(0, 8);
    }

    const fallbackBase = baseItems.length ? baseItems : products.slice(0, 4);
    const fallbackAddon1 = addon1Items.length ? addon1Items : products.slice(4, 8);
    const fallbackAddon2 = addon2Items.length ? addon2Items : products.slice(8, 12);

    renderHamperStepGrid('hamper-base-grid', fallbackBase, 'base');
    renderHamperStepGrid('hamper-addon1-grid', fallbackAddon1, 'addon1');
    renderHamperStepGrid('hamper-addon2-grid', fallbackAddon2, 'addon2');

    if (!hamperSelection.base && fallbackBase[0]) selectHamperItem('base', fallbackBase[0].id);
    if (!hamperSelection.addon1 && fallbackAddon1[0]) selectHamperItem('addon1', fallbackAddon1[0].id);
    if (!hamperSelection.addon2 && fallbackAddon2[0]) selectHamperItem('addon2', fallbackAddon2[0].id);

    // Show or hide Step 4: Complimentary Packaging & Note based on Admin Setting
    const step4 = document.getElementById('hamper-step-4-container');
    if (step4) {
        if (settings.hamperPackagingEnabled === false) {
            step4.classList.add('hidden');
        } else {
            step4.classList.remove('hidden');
        }
    }

    updateHamperSummary();
    modal.classList.remove('hidden');
}

function closeHamperBuilder() {
    const modal = document.getElementById('hamper-modal');
    if (modal) modal.classList.add('hidden');
}

function renderHamperStepGrid(containerId, items, stepType) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const fallbackImg = 'https://placehold.co/300x300/e44c89/white?text=Gift';

    container.innerHTML = items.map(p => {
        const price = p.salePrice || p.price || 299;
        const isSelected = hamperSelection[stepType] && hamperSelection[stepType].id === p.id;
        return `
            <div onclick="selectHamperItem('${stepType}', '${p.id}')" class="hamper-card cursor-pointer p-2 rounded-xl border-2 transition ${isSelected ? 'border-primary bg-pink-50/50 dark:bg-pink-900/20 shadow-sm' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-pink-300'} flex flex-col items-center text-center">
                <img referrerpolicy="no-referrer" src="${p.img || fallbackImg}" class="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg mb-1.5" onerror="this.src='${fallbackImg}'">
                <p class="font-bold text-[11px] sm:text-xs text-gray-800 dark:text-gray-200 line-clamp-1">${p.name}</p>
                <span class="text-xs font-black text-primary mt-0.5">₹${price}</span>
            </div>
        `;
    }).join('');
}

function selectHamperItem(stepType, productId) {
    const p = products.find(prod => prod.id === productId);
    if (!p) return;
    hamperSelection[stepType] = p;

    const statusEl = document.getElementById(`hamper-${stepType}-status`);
    if (statusEl) statusEl.textContent = `✓ ${p.name.substring(0, 16)}...`;

    const gridId = stepType === 'base' ? 'hamper-base-grid' : (stepType === 'addon1' ? 'hamper-addon1-grid' : 'hamper-addon2-grid');
    const container = document.getElementById(gridId);
    if (container) {
        container.querySelectorAll('.hamper-card').forEach(card => {
            const isMatch = card.innerHTML.includes(p.name);
            if (isMatch) {
                card.className = 'hamper-card cursor-pointer p-2 rounded-xl border-2 transition border-primary bg-pink-50/50 dark:bg-pink-900/20 shadow-sm flex flex-col items-center text-center';
            } else {
                card.className = 'hamper-card cursor-pointer p-2 rounded-xl border-2 transition border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-pink-300 flex flex-col items-center text-center';
            }
        });
    }

    updateHamperSummary();
}

function updateHamperSummary() {
    const b = hamperSelection.base;
    const a1 = hamperSelection.addon1;
    const a2 = hamperSelection.addon2;

    const p1 = b ? Number(b.salePrice || b.price || 0) : 0;
    const p2 = a1 ? Number(a1.salePrice || a1.price || 0) : 0;
    const p3 = a2 ? Number(a2.salePrice || a2.price || 0) : 0;

    const regular = p1 + p2 + p3;
    const discountPct = (Number(settings.hamperDiscount) >= 0 && settings.hamperDiscount !== '') ? Number(settings.hamperDiscount) : 15;
    const discount = Math.round(regular * (discountPct / 100));
    const combo = Math.max(1, regular - discount);

    const badgeEl = document.getElementById('hamper-savings-badge');
    if (badgeEl) badgeEl.textContent = `SAVE ${discountPct}%`;

    const regEl = document.getElementById('hamper-regular-price');
    const comboEl = document.getElementById('hamper-combo-price');
    const savingsEl = document.getElementById('hamper-savings-text');

    if (regEl) regEl.textContent = `₹${regular}`;
    if (comboEl) comboEl.textContent = `₹${combo}`;
    if (savingsEl) savingsEl.textContent = `You save ₹${discount} (15% OFF) + Free Ribbon Box & Card!`;
}

function orderHamperWA() {
    const b = hamperSelection.base;
    const a1 = hamperSelection.addon1;
    const a2 = hamperSelection.addon2;

    if (!b || !a1 || !a2) {
        return alert('Please select all 3 gifts to complete your hamper!');
    }

    const p1 = Number(b.salePrice || b.price || 0);
    const p2 = Number(a1.salePrice || a1.price || 0);
    const p3 = Number(a2.salePrice || a2.price || 0);
    const regular = p1 + p2 + p3;
    const discountPct = (Number(settings.hamperDiscount) >= 0 && settings.hamperDiscount !== '') ? Number(settings.hamperDiscount) : 15;
    const discount = Math.round(regular * (discountPct / 100));
    const comboTotal = regular - discount;

    const hasPackaging = settings.hamperPackagingEnabled !== false;
    const ribbon = (hasPackaging && document.getElementById('hamper-ribbon')) ? document.getElementById('hamper-ribbon').value : '';
    const greeting = (hasPackaging && document.getElementById('hamper-greeting')) ? document.getElementById('hamper-greeting').value.trim() : '';

    const hamperItem = {
        name: `🎁 Custom Gift Hamper (${b.name} + ${a1.name} + ${a2.name})`,
        price: comboTotal,
        custom: hasPackaging 
            ? `Packaging: ${ribbon} | Note: "${greeting || 'Best Wishes'}" | ${discountPct}% Combo Discount Applied`
            : `${discountPct}% Combo Discount Applied`
    };

    closeHamperBuilder();
    const orderId = logOrder(hamperItem);
    const waUrl = `https://wa.me/${settings.wa}?text=${formatWAOrder([hamperItem], comboTotal, orderId)}`;
    openUPIPaymentModal(orderId, comboTotal, [hamperItem], waUrl);
}

// ═════════════════════════════════════════════════════════════════════════════
// QUICK OCCASION GIFT FINDER WIZARD
// ═════════════════════════════════════════════════════════════════════════════
let wizardState = {
    recipient: null,
    occasion: null,
    budget: null
};

function openGiftFinder() {
    wizardState = { recipient: null, occasion: null, budget: null };
    document.getElementById('wizard-step-1').classList.remove('hidden');
    document.getElementById('wizard-step-2').classList.add('hidden');
    document.getElementById('wizard-step-3').classList.add('hidden');
    document.getElementById('wizard-results').classList.add('hidden');

    const modal = document.getElementById('gift-finder-modal');
    if (modal) modal.classList.remove('hidden');
}

function closeGiftFinder() {
    const modal = document.getElementById('gift-finder-modal');
    if (modal) modal.classList.add('hidden');
}

function restartWizard() {
    openGiftFinder();
}

function selectWizardChoice(field, value, btnEl) {
    wizardState[field] = value;

    if (field === 'recipient') {
        document.getElementById('wizard-step-1').classList.add('hidden');
        document.getElementById('wizard-step-2').classList.remove('hidden');
    } else if (field === 'occasion') {
        document.getElementById('wizard-step-2').classList.add('hidden');
        document.getElementById('wizard-step-3').classList.remove('hidden');
    } else if (field === 'budget') {
        document.getElementById('wizard-step-3').classList.add('hidden');
        findGiftsByWizard();
    }
}

function findGiftsByWizard() {
    const { recipient, occasion, budget } = wizardState;
    let scored = products.map(p => {
        let score = 0;
        const name = (p.name || '').toLowerCase();
        const price = Number(p.salePrice || p.price || 0);

        if (budget === 'under300' && price > 300) return null;
        if (budget === '300to700' && (price < 280 || price > 750)) return null;
        if (budget === 'above700' && price < 600) return null;

        if (recipient === 'him' && (name.includes('frame') || name.includes('bottle') || name.includes('wallet') || name.includes('mug'))) score += 3;
        if (recipient === 'her' && (name.includes('cushion') || name.includes('pillow') || name.includes('lamp') || name.includes('frame') || name.includes('mug'))) score += 3;
        if (recipient === 'parents' && (name.includes('frame') || name.includes('clock') || name.includes('plaque'))) score += 3;
        if (recipient === 'friend' && (name.includes('mug') || name.includes('keychain') || name.includes('puzzle') || name.includes('frame'))) score += 3;
        if (recipient === 'kids' && (name.includes('bank') || name.includes('puzzle') || name.includes('bottle') || name.includes('cushion'))) score += 4;

        if (occasion === 'birthday' && (name.includes('frame') || name.includes('mug') || name.includes('cushion'))) score += 2;
        if (occasion === 'anniversary' && (name.includes('frame') || name.includes('lamp') || name.includes('plaque'))) score += 3;
        if (occasion === 'love' && (name.includes('cushion') || name.includes('lamp') || name.includes('mug') || name.includes('keychain'))) score += 3;
        if (occasion === 'festive' && (name.includes('frame') || name.includes('clock') || name.includes('lamp'))) score += 2;

        if (p.custom) score += 2;
        return { product: p, score: score + Math.random() };
    }).filter(Boolean);

    scored.sort((a, b) => b.score - a.score);
    const topMatches = scored.slice(0, 4).map(s => s.product);
    const fallbackList = topMatches.length ? topMatches : products.slice(0, 4);

    const resultsContainer = document.getElementById('wizard-results-list');
    const fallbackImg = 'https://placehold.co/300x300/e44c89/white?text=Gift';

    if (resultsContainer) {
        resultsContainer.innerHTML = fallbackList.map(p => {
            const price = p.salePrice || p.price;
            return `
                <div class="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-2xl border border-gray-200 dark:border-gray-600 flex items-center gap-3">
                    <img referrerpolicy="no-referrer" src="${p.img || fallbackImg}" class="w-16 h-16 rounded-xl object-cover" onerror="this.src='${fallbackImg}'">
                    <div class="flex-1 min-w-0">
                        <span class="text-[10px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded uppercase">Recommended</span>
                        <h4 class="font-bold text-xs text-gray-800 dark:text-gray-200 truncate mt-1">${p.name}</h4>
                        <p class="text-xs font-black text-primary mt-0.5">₹${price}</p>
                    </div>
                    <button onclick="closeGiftFinder(); openProductModal('${p.id}');" class="bg-primary hover:bg-primary-dark text-white px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer">
                        View & Customize
                    </button>
                </div>
            `;
        }).join('');
    }

    document.getElementById('wizard-results').classList.remove('hidden');
}


// ── UPI MODAL & RECEIPT HELPERS ─────────────────────────────────────────────
let pendingWAUrl = '';
let currentCheckoutOrderId = '';
let currentCheckoutTotal = 0;

function openUPIPaymentModal(orderId, total, items, waUrl) {
    pendingWAUrl = waUrl;
    currentCheckoutOrderId = orderId;
    currentCheckoutTotal = total;

    const upiId = (settings.upiId || '8726195000@okbizaxis').trim();
    const payeeName = settings.name || 'Lamination Hub';
    const upiUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${total}&cu=INR&tn=${encodeURIComponent('Order ' + orderId)}`;

    const elId = document.getElementById('upi-order-id');
    const elTotal = document.getElementById('upi-order-total');
    const elVpa = document.getElementById('upi-vpa-display');
    const elQr = document.getElementById('upi-qr-image');
    const elLink = document.getElementById('upi-app-link');

    if (elId) elId.textContent = orderId;
    if (elTotal) elTotal.textContent = `₹${total}`;
    if (elVpa) elVpa.textContent = upiId;
    if (elQr) elQr.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiUrl)}`;
    if (elLink) elLink.href = upiUrl;

    const modal = document.getElementById('upi-payment-modal');
    if (modal) modal.classList.remove('hidden');
}

function closeUPIModal() {
    const modal = document.getElementById('upi-payment-modal');
    if (modal) modal.classList.add('hidden');
}

function copyUPIId() {
    const upiId = (settings.upiId || '8726195000@okbizaxis').trim();
    if (navigator.clipboard) {
        navigator.clipboard.writeText(upiId).then(() => {
            alert('UPI ID Copied: ' + upiId);
        }).catch(() => {
            prompt('Copy UPI ID:', upiId);
        });
    } else {
        prompt('Copy UPI ID:', upiId);
    }
}

function autoViewCustomerBill() {
    closeUPIModal();
    if (currentCheckoutOrderId) {
        openCustomerBill(currentCheckoutOrderId);
    }
}

function confirmUPIOrderWA() {
    const orderId = currentCheckoutOrderId;
    closeUPIModal();
    if (pendingWAUrl) {
        window.open(pendingWAUrl, '_blank');
    }
    // Auto-generate bill for customer immediately
    if (orderId) {
        setTimeout(() => {
            printOrderReceipt(orderId);
        }, 400);
    }
}

function skipUPIToWA() {
    const orderId = currentCheckoutOrderId;
    closeUPIModal();
    if (pendingWAUrl) {
        window.open(pendingWAUrl, '_blank');
    }
    // Auto-generate bill for customer immediately
    if (orderId) {
        setTimeout(() => {
            printOrderReceipt(orderId);
        }, 400);
    }
}

// ── 1-CLICK BILL IMAGE DOWNLOAD ──
function downloadBillImage() {
    const layout = getActiveBillLayout();
    const activeUrl = (settings && settings.billTemplateUrl) || layout.templateUrl || 'bill-template.jpg';

    const canvas = document.createElement('canvas');
    canvas.width = 658;
    canvas.height = 876;
    const ctx = canvas.getContext('2d');

    const templateImg = new Image();
    templateImg.crossOrigin = 'anonymous';
    templateImg.src = activeUrl;
    templateImg.onerror = () => {
        templateImg.src = 'bill-template.jpg';
    };
    templateImg.onload = () => {
        ctx.drawImage(templateImg, 0, 0, 658, 876);

        ctx.fillStyle = '#111827';
        ctx.font = 'bold 13px Arial, sans-serif';

        const name = (document.getElementById('bill-cust-name').innerText || '').trim();
        const phone = (document.getElementById('bill-cust-phone').innerText || '').trim();
        const address = (document.getElementById('bill-cust-address').innerText || '').trim();
        const billNo = (document.getElementById('bill-no').innerText || '').trim();
        const date = (document.getElementById('bill-date').innerText || '').trim();

        const nL = layout.name.left, nT = layout.name.top + 14;
        const pL = layout.phone.left, pT = layout.phone.top + 14;
        const aL = layout.address.left, aT = layout.address.top + 13;
        const bL = layout.billNo.left, bT = layout.billNo.top + 14;
        const dL = layout.date.left, dT = layout.date.top + 14;

        ctx.fillText(name.toUpperCase(), nL, nT);
        ctx.fillText(phone, pL, pT);
        ctx.font = '500 11.5px Arial, sans-serif';
        ctx.fillStyle = '#374151';
        ctx.fillText(address, aL, aT);

        // Bill No in Red
        ctx.fillStyle = '#dc2626';
        ctx.font = 'bold 13px monospace';
        ctx.fillText(billNo, bL, bT);

        // Date
        ctx.fillStyle = '#111827';
        ctx.font = 'bold 12.5px Arial, sans-serif';
        ctx.fillText(date, dL, dT);

        // Products & Prices
        const itemsContainer = document.getElementById('bill-items-container');
        if (itemsContainer) {
            const divs = itemsContainer.querySelectorAll('div');
            for (let i = 0; i < divs.length; i += 4) {
                const item = divs[i] ? divs[i].innerText : '';
                const qty = divs[i+1] ? divs[i+1].innerText : '';
                const rate = divs[i+2] ? divs[i+2].innerText : '';
                const amt = divs[i+3] ? divs[i+3].innerText : '';

                const rowTop = (layout.itemsStartY || 468) + 12 + (i / 4) * (layout.itemsRowHeight || 23);

                ctx.font = 'bold 12px Arial, sans-serif';
                ctx.fillStyle = '#111827';
                ctx.textAlign = 'left';
                ctx.fillText(item.length > 36 ? item.substring(0, 33) + '...' : item, 88, rowTop);

                ctx.font = 'bold 12px Arial, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(qty, 414, rowTop);

                ctx.font = '600 12px Arial, sans-serif';
                ctx.textAlign = 'right';
                ctx.fillText(rate, 513, rowTop);

                ctx.font = 'bold 12px Arial, sans-serif';
                ctx.fillText(amt, 618, rowTop);
            }
        }

        const subtotal = (document.getElementById('bill-subtotal').innerText || '').trim();
        const discount = (document.getElementById('bill-discount').innerText || '').trim();
        const due = (document.getElementById('bill-due').innerText || '').trim();
        const grandTotal = (document.getElementById('bill-grand-total').innerText || '').trim();

        ctx.textAlign = 'right';
        ctx.font = 'bold 12.5px Arial, sans-serif';
        ctx.fillStyle = '#111827';
        ctx.fillText(subtotal, layout.subtotal.left + 72, layout.subtotal.top + 14);

        ctx.fillStyle = '#15803d';
        ctx.fillText(discount || '0.00', layout.discount.left + 72, layout.discount.top + 14);

        ctx.fillStyle = '#dc2626';
        ctx.fillText(due || '0.00', layout.due.left + 72, layout.due.top + 14);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px Arial, sans-serif';
        ctx.fillText(grandTotal, layout.grandTotal.left + 72, layout.grandTotal.top + 14);

        // QR Code drawing on canvas
        const qrImg = document.getElementById('bill-qr-code');
        const qrLeft = layout.qr.left || 288;
        const qrTop = layout.qr.top || 616;
        const qrSize = layout.qr.size || 88;

        const downloadFn = () => {
            try {
                const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
                const a = document.createElement('a');
                a.download = `Lamination_Hub_Bill_${billNo.replace(/[^a-zA-Z0-9]/g, '') || 'Receipt'}.jpg`;
                a.href = dataUrl;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            } catch(e) {
                window.print();
            }
        };

        if (qrImg && qrImg.src && qrImg.complete && qrImg.naturalWidth > 0) {
            try {
                const qrCanvasImg = new Image();
                qrCanvasImg.crossOrigin = 'anonymous';
                qrCanvasImg.src = qrImg.src;
                qrCanvasImg.onload = () => {
                    ctx.drawImage(qrCanvasImg, qrLeft, qrTop, qrSize, qrSize);
                    downloadFn();
                };
                qrCanvasImg.onerror = () => {
                    downloadFn();
                };
            } catch(e) {
                downloadFn();
            }
        } else {
            downloadFn();
        }
    };
    templateImg.onerror = () => {
        window.print();
    };
}


// ═════════════════════════════════════════════════════════════════════════════
// VISUAL DISCOUNT COUPON & DEAL MANAGER
// ═════════════════════════════════════════════════════════════════════════════
function renderAdminCoupons() {
    const grid = document.getElementById('admin-coupons-grid');
    if (!grid) return;
    grid.innerHTML = '';

    if (!settings.couponList || !Array.isArray(settings.couponList)) {
        settings.couponList = [
            { code: 'SAVE10', type: 'pct', val: 10, minOrder: 0, active: true },
            { code: 'FESTIVE20', type: 'pct', val: 20, minOrder: 499, active: true },
            { code: 'HUB100', type: 'flat', val: 100, minOrder: 999, active: true }
        ];
        syncCouponsToSettings();
    }

    if (settings.couponList.length === 0) {
        grid.innerHTML = '<div class="col-span-3 p-8 text-center text-gray-400 bg-gray-50 dark:bg-gray-700/30 rounded-2xl border border-dashed border-gray-300">No coupons created yet. Click "+ Create New Coupon" above to add your first deal!</div>';
        return;
    }

    grid.innerHTML = settings.couponList.map((c, idx) => {
        const discountLabel = c.type === 'flat' ? `₹${c.val} FLAT OFF` : `${c.val}% OFF`;
        const minLabel = c.minOrder > 0 ? `Min. Order ₹${c.minOrder}` : 'No Minimum Order';
        return `
            <div class="relative bg-white dark:bg-gray-700/60 rounded-2xl p-5 border ${c.active ? 'border-pink-200 dark:border-pink-900/50 shadow-sm' : 'border-gray-200 opacity-60'} flex flex-col justify-between transition hover:shadow-md">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="font-mono font-black text-base text-primary bg-pink-50 dark:bg-pink-900/30 px-2.5 py-1 rounded-lg border border-pink-200 dark:border-pink-800 tracking-wider flex items-center gap-1.5 cursor-pointer" onclick="navigator.clipboard.writeText('${c.code}'); alert('Copied coupon: ${c.code}')" title="Click to copy">
                            ${c.code} <i class="fas fa-copy text-[10px] text-gray-400"></i>
                        </span>
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${c.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}">
                            ${c.active ? 'Active' : 'Inactive'}
                        </span>
                    </div>

                    <div class="my-2">
                        <span class="text-xl font-black text-gray-900 dark:text-gray-100">${discountLabel}</span>
                        <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">${minLabel}</p>
                    </div>
                </div>

                <div class="flex items-center justify-between pt-3 mt-2 border-t border-gray-100 dark:border-gray-600 text-xs">
                    <button type="button" onclick="toggleCouponActive(${idx})" class="font-bold ${c.active ? 'text-amber-600 hover:text-amber-700' : 'text-green-600 hover:text-green-700'} flex items-center gap-1 cursor-pointer">
                        <i class="fas ${c.active ? 'fa-pause-circle' : 'fa-play-circle'}"></i> ${c.active ? 'Deactivate' : 'Activate'}
                    </button>
                    <div class="flex items-center gap-2">
                        <button type="button" onclick="editAdminCoupon(${idx})" class="text-blue-600 hover:text-blue-800 font-bold p-1 cursor-pointer" title="Edit Coupon"><i class="fas fa-edit"></i></button>
                        <button type="button" onclick="deleteAdminCoupon(${idx})" class="text-red-500 hover:text-red-700 font-bold p-1 cursor-pointer" title="Delete Coupon"><i class="fas fa-trash-alt"></i></button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function openCouponModal(editIdx = -1) {
    const modal = document.getElementById('coupon-modal');
    const title = document.getElementById('coupon-modal-title');
    const idxInput = document.getElementById('coupon-edit-idx');
    const codeInput = document.getElementById('coupon-code-input');
    const typeInput = document.getElementById('coupon-type-input');
    const valInput = document.getElementById('coupon-val-input');
    const minInput = document.getElementById('coupon-min-input');
    const activeInput = document.getElementById('coupon-active-input');

    if (!modal) return;
    idxInput.value = editIdx;

    if (editIdx >= 0 && settings.couponList[editIdx]) {
        const c = settings.couponList[editIdx];
        if (title) title.textContent = 'Edit Coupon';
        codeInput.value = c.code;
        typeInput.value = c.type || 'pct';
        valInput.value = c.val;
        minInput.value = c.minOrder || 0;
        activeInput.checked = c.active !== false;
    } else {
        if (title) title.textContent = 'Create New Coupon';
        codeInput.value = '';
        typeInput.value = 'pct';
        valInput.value = '';
        minInput.value = '';
        activeInput.checked = true;
    }

    modal.classList.remove('hidden');
}

function closeCouponModal() {
    const modal = document.getElementById('coupon-modal');
    if (modal) modal.classList.add('hidden');
}

function saveAdminCoupon() {
    const idx = parseInt(document.getElementById('coupon-edit-idx').value);
    const code = document.getElementById('coupon-code-input').value.trim().toUpperCase();
    const type = document.getElementById('coupon-type-input').value;
    const val = Number(document.getElementById('coupon-val-input').value);
    const minOrder = Number(document.getElementById('coupon-min-input').value) || 0;
    const active = document.getElementById('coupon-active-input').checked;

    if (!code || isNaN(val) || val <= 0) return alert('Please enter a valid coupon code and discount value.');

    settings.couponList = settings.couponList || [];

    const couponObj = { code, type, val, minOrder, active };

    if (idx >= 0 && idx < settings.couponList.length) {
        settings.couponList[idx] = couponObj;
    } else {
        settings.couponList.push(couponObj);
    }

    syncCouponsToSettings();
    saveData();
    closeCouponModal();
    renderAdminCoupons();
    alert(`Coupon "${code}" saved successfully!`);
}

function toggleCouponActive(idx) {
    if (settings.couponList && settings.couponList[idx]) {
        settings.couponList[idx].active = !settings.couponList[idx].active;
        syncCouponsToSettings();
        saveData();
        renderAdminCoupons();
    }
}

function deleteAdminCoupon(idx) {
    if (!confirm('Are you sure you want to delete this coupon?')) return;
    settings.couponList.splice(idx, 1);
    syncCouponsToSettings();
    saveData();
    renderAdminCoupons();
}

function editAdminCoupon(idx) {
    openCouponModal(idx);
}

function syncCouponsToSettings() {
    if (settings.couponList) {
        settings.coupons = settings.couponList
            .filter(c => c.active)
            .map(c => `${c.code}:${c.val}`)
            .join(', ');
        const setCouponsInput = document.getElementById('set-coupons');
        if (setCouponsInput) setCouponsInput.value = settings.coupons;
    }
}


// ═════════════════════════════════════════════════════════════════════════════
// CUSTOMER NAME & NUMBER PROMPT BEFORE OFFICIAL BILL GENERATION
// ═════════════════════════════════════════════════════════════════════════════
let pendingBillOrderId = null;

function openCustomerBill(orderId) {
    pendingBillOrderId = orderId;
    let order = orders.find(o => o.id === orderId);
    if (!order) {
        const stored = safeJSONParse('lh_customer_orders_' + (currentUser ? currentUser.uid : 'anon'), []);
        order = stored.find(o => o.id === orderId);
    }
    if (!order) {
        order = orders.find(o => o.id === orderId);
    }

    const modal = document.getElementById('bill-customer-prompt-modal');
    const nameInput = document.getElementById('bill-prompt-name');
    const phoneInput = document.getElementById('bill-prompt-phone');
    const addrInput = document.getElementById('bill-prompt-address');

    if (modal && nameInput && phoneInput) {
        const visitor = safeJSONParse('lh_visitor', {}) || {};
        const savedPhone = localStorage.getItem('lh_customer_phone') || '';
        const defaultAddr = getSavedAddresses().find(a => a.isDefault) || getSavedAddresses()[0];
        nameInput.value = (order && order.customer && order.customer.name) || (currentUser && currentUser.displayName) || visitor.name || '';
        phoneInput.value = (order && order.customer && order.customer.phone) || savedPhone || visitor.phone || '';
        if (addrInput) addrInput.value = (order && order.customer && order.customer.address) || (defaultAddr && defaultAddr.fullAddress) || visitor.address || '';

        modal.classList.remove('hidden');
    } else {
        printOrderReceipt(orderId);
    }
}

function closeCustomerBillPrompt() {
    const modal = document.getElementById('bill-customer-prompt-modal');
    if (modal) modal.classList.add('hidden');
}

function submitCustomerBillPrompt() {
    const nameInput = document.getElementById('bill-prompt-name');
    const phoneInput = document.getElementById('bill-prompt-phone');
    const addrInput = document.getElementById('bill-prompt-address');

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const address = addrInput ? addrInput.value.trim() : '';

    if (!name || !phone) return alert('Please enter both your name and mobile number.');

    // Save to visitor lead
    const visitorObj = { name, phone, address, date: new Date().toLocaleDateString('en-GB') };
    localStorage.setItem('lh_visitor', JSON.stringify(visitorObj));

    // Save to order if exists
    if (pendingBillOrderId) {
        let order = orders.find(o => o.id === pendingBillOrderId);
        if (order) {
            order.customer = { name, phone, address };
            saveData();
            if (typeof database !== 'undefined' && database) {
                database.ref('orders/' + pendingBillOrderId + '/customer').set({ name, phone, address }).catch(() => {});
            }
        }
    }

    closeCustomerBillPrompt();
    printOrderReceipt(pendingBillOrderId);
}

let currentReceiptOrderId = null;
function printOrderReceipt(orderId) {
    currentReceiptOrderId = orderId;
    let order = orders.find(o => o.id === orderId);
    if (!order) {
        const stored = safeJSONParse('lh_customer_orders_' + (currentUser ? currentUser.uid : 'anon'), []);
        order = stored.find(o => o.id === orderId);
    }
    if (!order) {
        const myOrders = safeJSONParse('lh_my_orders', []);
        order = myOrders.find(o => o.id === orderId);
    }
    if (!order && typeof database !== 'undefined' && database) {
        database.ref('orders/' + orderId).once('value').then(snap => {
            const val = snap.val();
            if (val) {
                orders.unshift(val);
                printOrderReceipt(orderId);
            } else {
                alert('Order details not found for ID: ' + orderId);
            }
        }).catch(() => alert('Order details not found.'));
        return;
    }
    if (!order) {
        return alert('Order details not found for ID: ' + orderId);
    }

    renderPrintableBillWithOrder(order);
}

// Progressive Web App (PWA) Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(err => console.log('SW registration error:', err));
    });
}


function safeJSONParse(key, fallback) {
    try {
        const val = localStorage.getItem(key);
        if (val === null || val === 'undefined') return fallback;
        const parsed = JSON.parse(val);
        return parsed !== null ? parsed : fallback;
    } catch (e) {
        console.error('Error parsing ' + key, e);
        return fallback;
    }
}

// Multi-click handler for admin login
let adminClickCount = 0;
let adminClickTimer = null;
function handleAdminClick() {
    adminClickCount++;
    if (adminClickCount >= 3) {
        showAdminLogin();
        adminClickCount = 0;
    }
    clearTimeout(adminClickTimer);
    adminClickTimer = setTimeout(() => {
        adminClickCount = 0;
    }, 1000);
}

// Secret keyboard shortcut for Admin Access: Ctrl+Shift+A or Alt+A
window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') || (e.altKey && e.key.toLowerCase() === 'a')) {
        e.preventDefault();
        showAdminLogin();
    }
});
// ── FIREBASE CONFIG ────────────────────────────────────────────────────────
const firebaseConfig = {
    apiKey: "AIzaSyAy61XMvdMPYBLTj1BU9sqqwurFytrOJ8c",
    authDomain: "lamination-hub-22f6f.firebaseapp.com",
    databaseURL: "https://lamination-hub-22f6f-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "lamination-hub-22f6f",
    storageBucket: "lamination-hub-22f6f.firebasestorage.app",
    messagingSenderId: "81936926511",
    appId: "1:81936926511:web:373483564714ca13a483da"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const auth = firebase.auth();
const googleProvider = new firebase.auth.GoogleAuthProvider();

let currentUser = null;
let wishlist = [];

auth.onAuthStateChanged(user => {
    currentUser = user;
    const userNameMob = document.getElementById('user-name-mob');
    const userBtnDesk = document.getElementById('user-btn-desk');
    
    if (user) {
        if (userNameMob) userNameMob.textContent = user.displayName;
        if (userBtnDesk) userBtnDesk.innerHTML = `<img src="${user.photoURL}" class="w-6 h-6 rounded-full inline-block">`;
        
        // Load Wishlist
        db.ref('users/' + user.uid + '/wishlist').on('value', snap => {
            wishlist = snap.val() || [];
            updateWishlistUI();
        });
    } else {
        if (userNameMob) userNameMob.textContent = 'Sign In';
        if (userBtnDesk) userBtnDesk.innerHTML = '<i class="fas fa-user-circle"></i>';
        wishlist = safeJSONParse('lh_local_wishlist', []);
        updateWishlistUI();
    }
});

function handleUserClick() {
    const modal = document.getElementById('profile-modal');
    if (!modal) return;
    document.getElementById('overlay').classList.remove('hidden');
    modal.classList.remove('hidden');
    renderCustomerProfile();
}

function getOrderStatusCardHtml(o) {
    const status = o.status || 'New';
    let step = 1;
    let badgeClass = 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300';
    let badgeText = 'Order Received';
    let badgeIcon = 'fa-clock';

    if (status === 'Processing') {
        step = 2;
        badgeClass = 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300';
        badgeText = 'Customizing & Packing';
        badgeIcon = 'fa-cog fa-spin';
    } else if (status === 'Delivered') {
        step = 3;
        badgeClass = 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300';
        badgeText = 'Delivered';
        badgeIcon = 'fa-check-circle';
    }

    const s1 = step >= 1 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400 dark:bg-gray-600';
    const s2 = step >= 2 ? 'bg-amber-500 text-white' : 'bg-gray-200 text-gray-400 dark:bg-gray-600';
    const s3 = step >= 3 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400 dark:bg-gray-600';

    const bar1 = step >= 2 ? 'bg-amber-500' : 'bg-gray-200 dark:bg-gray-600';
    const bar2 = step >= 3 ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-600';

    const waMsg = encodeURIComponent(`Hello ${settings.name}, I have a query about my order (${o.id} - ${o.product}). Current status is: ${status}.`);
    const waLink = `https://wa.me/${settings.wa}?text=${waMsg}`;

    return `
        <div class="border border-gray-150 dark:border-gray-700 rounded-xl p-4 bg-gray-50/70 dark:bg-gray-700/40 shadow-sm transition hover:shadow-md">
            <div class="flex flex-wrap justify-between items-center gap-2 mb-3 pb-2 border-b border-gray-200/60 dark:border-gray-700">
                <div class="flex items-center gap-2">
                    <span class="font-mono font-bold text-xs text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 px-2 py-0.5 rounded border border-gray-200 dark:border-gray-600">${o.id}</span>
                    <button onclick="navigator.clipboard.writeText('${o.id}'); alert('Copied Order ID: ${o.id}')" title="Copy ID" class="text-xs text-gray-400 hover:text-primary transition"><i class="fas fa-copy"></i></button>
                    <span class="text-xs text-gray-400">• ${o.date || ''}</span>
                </div>
                <span class="text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${badgeClass}">
                    <i class="fas ${badgeIcon}"></i> ${badgeText}
                </span>
            </div>

            <div class="flex justify-between items-start gap-4 mb-3">
                <div>
                    <h4 class="font-bold text-gray-800 dark:text-gray-100 text-sm md:text-base">${o.product}</h4>
                    ${o.custom && o.custom !== 'None' ? `<p class="text-xs text-gray-500 dark:text-gray-400 mt-1"><i class="fas fa-pencil-alt text-[10px] mr-1"></i>${o.custom}</p>` : ''}
                </div>
                <div class="text-right flex-shrink-0">
                    <span class="text-primary font-bold text-base md:text-lg">₹${o.price}</span>
                </div>
            </div>

            <div class="py-2 mb-3">
                <div class="flex items-center justify-between relative max-w-sm mx-auto">
                    <div class="flex flex-col items-center z-10">
                        <div class="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${s1}">1</div>
                        <span class="text-[11px] font-semibold mt-1 text-gray-600 dark:text-gray-300">Placed</span>
                    </div>
                    <div class="flex-grow h-1 mx-2 -mt-4 ${bar1}"></div>
                    <div class="flex flex-col items-center z-10">
                        <div class="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${s2}">2</div>
                        <span class="text-[11px] font-semibold mt-1 text-gray-600 dark:text-gray-300">Processing</span>
                    </div>
                    <div class="flex-grow h-1 mx-2 -mt-4 ${bar2}"></div>
                    <div class="flex flex-col items-center z-10">
                        <div class="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${s3}">3</div>
                        <span class="text-[11px] font-semibold mt-1 text-gray-600 dark:text-gray-300">Delivered</span>
                    </div>
                </div>
            </div>

            <div class="flex flex-wrap justify-between items-center gap-2 pt-2 border-t border-gray-200/40 dark:border-gray-700">
                <div class="flex flex-wrap items-center gap-2">
                    ${settings.featBillDownload !== false ? `
                        <button onclick="openCustomerBill('${o.id}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#15803d] hover:bg-green-700 text-white font-bold text-xs shadow-xs transition cursor-pointer">
                            <i class="fas fa-file-invoice"></i> View / Download Bill
                        </button>
                    ` : ''}
                    ${settings.featReorder !== false ? `
                        <button onclick="reorderProduct('${o.id}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-50 hover:bg-pink-100 text-primary border border-pink-200 dark:bg-gray-800 dark:border-gray-600 font-bold text-xs shadow-xs transition cursor-pointer">
                            <i class="fas fa-redo-alt"></i> Buy Again
                        </button>
                    ` : ''}
                </div>
                <a href="${waLink}" target="_blank" class="inline-flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400 font-semibold hover:underline">
                    <i class="fab fa-whatsapp text-sm"></i> Order Help on WhatsApp
                </a>
            </div>
        </div>
    `;
}

function reorderProduct(orderId) {
    let o = orders.find(x => x.id === orderId);
    if (!o) {
        const localOrders = safeJSONParse('lh_customer_orders_' + (currentUser ? currentUser.uid : 'anon'), []);
        o = localOrders.find(x => x.id === orderId);
    }
    if (!o) return alert('Order details not found.');

    const prod = products.find(p => (p.name || '').toLowerCase() === (o.product || '').toLowerCase()) || {
        id: 'reorder_' + Date.now(),
        name: o.product,
        price: o.price,
        salePrice: o.price,
        img: 'https://placehold.co/100x100/e44c89/white?text=Gift'
    };

    cart.push({
        ...prod,
        customNote: o.custom && o.custom !== 'None' ? o.custom : ''
    });
    saveData();
    updateCartCount();
    closeProfileModal();
    openCart();
    alert(`"${o.product}" added back to your cart!`);
}

function switchProfileTab(tabName) {
    document.querySelectorAll('.profile-tab-btn').forEach(btn => {
        btn.classList.remove('border-primary', 'text-primary');
        btn.classList.add('border-transparent', 'text-gray-500');
    });
    const activeBtn = document.getElementById(`ptab-btn-${tabName}`);
    if (activeBtn) {
        activeBtn.classList.remove('border-transparent', 'text-gray-500');
        activeBtn.classList.add('border-primary', 'text-primary');
    }
    document.querySelectorAll('.profile-tab-content').forEach(el => el.classList.add('hidden'));
    const content = document.getElementById(`ptab-content-${tabName}`);
    if (content) content.classList.remove('hidden');

    if (tabName === 'addresses') renderSavedAddresses();
    if (tabName === 'reminders') renderReminders();
    if (tabName === 'wishlist') renderCustomerWishlist();
    if (tabName === 'coupons') renderCustomerCoupons();
}

function toggleQuickPhoneLoginBox(show) {
    const box = document.getElementById('quick-phone-login-box');
    if (!box) return;
    if (show !== undefined) {
        if (show) box.classList.remove('hidden');
        else box.classList.add('hidden');
    } else {
        box.classList.toggle('hidden');
    }
}

function loginWithPhoneFromUI() {
    const name = document.getElementById('ql-name').value.trim();
    const phone = document.getElementById('ql-phone').value.trim();
    if (!name) return alert('Please enter your name.');
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) return alert('Please enter a valid 10-digit mobile number.');

    const userObj = {
        name,
        phone: cleanPhone.slice(-10),
        loggedIn: true,
        type: 'phone'
    };
    localStorage.setItem('lh_customer_user', JSON.stringify(userObj));
    localStorage.setItem('lh_customer_phone', cleanPhone.slice(-10));

    const visitor = safeJSONParse('lh_visitor', {}) || {};
    visitor.name = name;
    visitor.phone = cleanPhone.slice(-10);
    localStorage.setItem('lh_visitor', JSON.stringify(visitor));

    if (!leads.some(l => l.phone === cleanPhone.slice(-10))) {
        leads.push({
            name,
            phone: cleanPhone.slice(-10),
            date: new Date().toLocaleDateString('en-GB')
        });
        saveData();
    }

    toggleQuickPhoneLoginBox(false);
    renderCustomerProfile();
    alert(`Welcome, ${name}! You are now signed in.`);
}

function editCustomerPhone() {
    const current = localStorage.getItem('lh_customer_phone') || '';
    const val = prompt('Enter your WhatsApp Mobile Number for instant updates & auto-fill:', current);
    if (val !== null) {
        const clean = val.replace(/[^0-9]/g, '');
        if (clean.length < 10) return alert('Please enter a valid 10-digit mobile number.');
        localStorage.setItem('lh_customer_phone', clean.slice(-10));
        const visitor = safeJSONParse('lh_visitor', {}) || {};
        visitor.phone = clean.slice(-10);
        localStorage.setItem('lh_visitor', JSON.stringify(visitor));
        renderCustomerProfile();
        alert('WhatsApp Number saved successfully!');
    }
}

function renderCustomerProfile() {
    const profImg = document.getElementById('prof-img');
    const profName = document.getElementById('prof-name');
    const profEmail = document.getElementById('prof-email');
    const authBtn = document.getElementById('prof-auth-btn');
    const adminBtn = document.getElementById('prof-admin-btn');
    const phoneLoginBtn = document.getElementById('prof-phone-login-btn');
    const phoneContainer = document.getElementById('prof-phone-container');
    const phoneVal = document.getElementById('prof-phone-val');
    const ordersList = document.getElementById('prof-orders-list');
    const countBadge = document.getElementById('prof-order-count');

    const phoneUser = safeJSONParse('lh_customer_user', null);
    const savedPhone = localStorage.getItem('lh_customer_phone') || (phoneUser && phoneUser.phone) || '';

    // Feature toggles for tabs
    const btnAddr = document.getElementById('ptab-btn-addresses');
    const btnOcc = document.getElementById('ptab-btn-reminders');
    const btnWish = document.getElementById('ptab-btn-wishlist');
    const btnCoup = document.getElementById('ptab-btn-coupons');

    if (btnAddr) btnAddr.classList.toggle('hidden', settings.featAddressBook === false);
    if (btnOcc) btnOcc.classList.toggle('hidden', settings.featOccasions === false);
    if (btnWish) btnWish.classList.toggle('hidden', settings.featWishlistTab === false);
    if (btnCoup) btnCoup.classList.toggle('hidden', settings.featCouponsWallet === false);

    if (phoneContainer) {
        if (settings.featSavedPhone === false) {
            phoneContainer.classList.add('hidden');
        } else {
            phoneContainer.classList.remove('hidden');
            if (phoneVal) phoneVal.textContent = savedPhone ? `+91 ${savedPhone}` : 'No phone saved';
        }
    }

    if (currentUser) {
        if (profImg) profImg.src = currentUser.photoURL || 'https://placehold.co/100x100/e44c89/white?text=User';
        if (profName) profName.textContent = currentUser.displayName || 'Customer';
        if (profEmail) profEmail.textContent = currentUser.email || '';
        if (authBtn) {
            authBtn.innerHTML = '<i class="fas fa-sign-out-alt mr-1"></i> Sign Out';
            authBtn.className = 'text-xs font-bold px-3 py-2 rounded-lg transition border border-red-200 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20';
        }
        if (phoneLoginBtn) phoneLoginBtn.classList.add('hidden');
        if (adminBtn) {
            const allowed = (settings.adminEmails || '').split(',').map(e => e.trim().toLowerCase()).filter(Boolean);
            if (currentUser.email && allowed.includes(currentUser.email.toLowerCase())) {
                adminBtn.classList.remove('hidden');
            } else {
                adminBtn.classList.add('hidden');
            }
        }
    } else if (phoneUser && phoneUser.loggedIn) {
        if (profImg) profImg.src = 'https://placehold.co/100x100/10b981/white?text=' + encodeURIComponent((phoneUser.name || 'U').charAt(0));
        if (profName) profName.textContent = phoneUser.name || 'Customer';
        if (profEmail) profEmail.textContent = `📱 Mobile: +91 ${phoneUser.phone}`;
        if (authBtn) {
            authBtn.innerHTML = '<i class="fas fa-sign-out-alt mr-1"></i> Sign Out';
            authBtn.className = 'text-xs font-bold px-3 py-2 rounded-lg transition border border-red-200 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20';
        }
        if (phoneLoginBtn) phoneLoginBtn.classList.add('hidden');
        if (adminBtn) adminBtn.classList.add('hidden');
    } else {
        if (profImg) profImg.src = 'https://placehold.co/100x100/e44c89/white?text=Guest';
        if (profName) profName.textContent = 'Guest Shopper';
        if (profEmail) profEmail.textContent = 'Orders tracked on this device';
        if (authBtn) {
            authBtn.innerHTML = '<i class="fab fa-google text-red-500 mr-1.5"></i> Google Sign In';
            authBtn.className = 'text-xs font-bold px-3.5 py-2 rounded-lg transition shadow-xs border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50';
        }
        if (phoneLoginBtn) {
            phoneLoginBtn.classList.toggle('hidden', settings.featMobileLogin === false);
        }
        if (adminBtn) adminBtn.classList.add('hidden');
    }

    const localOrderIds = safeJSONParse('lh_my_orders', []);
    const userPhoneClean = (savedPhone || '').slice(-10);
    const matchingOrders = orders.filter(o => {
        if (currentUser && o.uid && o.uid === currentUser.uid) return true;
        if (localOrderIds.includes(o.id)) return true;
        if (userPhoneClean && o.customer && o.customer.phone && o.customer.phone.includes(userPhoneClean)) return true;
        return false;
    });

    if (countBadge) countBadge.textContent = `${matchingOrders.length} Order${matchingOrders.length === 1 ? '' : 's'}`;

    if (ordersList) {
        if (matchingOrders.length === 0) {
            ordersList.innerHTML = `
                <div class="text-center py-6 text-gray-400">
                    <i class="fas fa-shopping-bag text-2xl mb-1 text-gray-300 dark:text-gray-600"></i>
                    <p class="text-xs font-semibold text-gray-500 dark:text-gray-400">No orders found yet</p>
                    <p class="text-[11px] mt-0.5">When you place an order, your tracking status will automatically appear here!</p>
                </div>
            `;
        } else {
            ordersList.innerHTML = matchingOrders.map(o => getOrderStatusCardHtml(o)).join('');
        }
    }

    renderSavedAddresses();
    renderReminders();
    renderCustomerWishlist();
    renderCustomerCoupons();
}

// ── SAVED ADDRESS BOOK LOGIC ──
function getSavedAddresses() {
    return safeJSONParse('lh_addresses', []);
}

function renderSavedAddresses() {
    const listContainer = document.getElementById('saved-addresses-list');
    if (!listContainer) return;
    const list = getSavedAddresses();
    if (list.length === 0) {
        listContainer.innerHTML = `
            <div class="text-center py-6 text-gray-400">
                <i class="fas fa-map-marker-alt text-2xl mb-1 text-gray-300 dark:text-gray-600"></i>
                <p class="text-xs font-semibold text-gray-500 dark:text-gray-400">No saved addresses yet</p>
                <p class="text-[11px] mt-0.5">Add your Home, Office or Gift Recipient address for instant checkout.</p>
            </div>
        `;
        return;
    }

    listContainer.innerHTML = list.map(a => `
        <div class="border ${a.isDefault ? 'border-primary bg-pink-50/30 dark:bg-pink-900/10' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'} rounded-xl p-3 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
                <div class="flex items-center gap-2 mb-1">
                    <span class="text-xs font-black text-gray-800 dark:text-gray-100">${a.tag || 'Home 🏠'}</span>
                    ${a.isDefault ? '<span class="bg-primary text-white text-[9px] font-black px-1.5 py-0.5 rounded">DEFAULT</span>' : ''}
                    <span class="text-xs font-bold text-gray-600 dark:text-gray-300">• ${a.name} (${a.phone})</span>
                </div>
                <p class="text-xs text-gray-600 dark:text-gray-300 leading-tight">${a.fullAddress}</p>
                <p class="text-[10px] text-gray-400 font-semibold mt-0.5">PIN: ${a.pincode}</p>
            </div>
            <div class="flex items-center gap-1.5 flex-shrink-0 self-end sm:self-center">
                ${!a.isDefault ? `<button onclick="setDefaultAddress('${a.id}')" class="text-[11px] font-bold text-primary hover:underline px-2 py-1 cursor-pointer">Set Default</button>` : ''}
                <button onclick="editAddress('${a.id}')" class="text-gray-400 hover:text-primary text-xs p-1 cursor-pointer"><i class="fas fa-pencil-alt"></i></button>
                <button onclick="deleteAddress('${a.id}')" class="text-gray-400 hover:text-red-500 text-xs p-1 cursor-pointer"><i class="fas fa-trash-alt"></i></button>
            </div>
        </div>
    `).join('');
}

function openNewAddressForm(id) {
    const box = document.getElementById('new-address-form-box');
    if (!box) return;
    box.classList.remove('hidden');
    const formId = document.getElementById('addr-form-id');
    const title = document.getElementById('addr-form-title');
    const tag = document.getElementById('addr-tag');
    const name = document.getElementById('addr-name');
    const phone = document.getElementById('addr-phone');
    const pin = document.getElementById('addr-pincode');
    const full = document.getElementById('addr-full');
    const isDef = document.getElementById('addr-is-default');

    if (id) {
        const addr = getSavedAddresses().find(a => a.id === id);
        if (addr) {
            formId.value = addr.id;
            title.textContent = 'Edit Address';
            tag.value = addr.tag || 'Home 🏠';
            name.value = addr.name || '';
            phone.value = addr.phone || '';
            pin.value = addr.pincode || '';
            full.value = addr.fullAddress || '';
            isDef.checked = !!addr.isDefault;
            return;
        }
    }
    formId.value = '';
    title.textContent = 'Add New Address';
    tag.value = 'Home 🏠';
    const userPhone = localStorage.getItem('lh_customer_phone') || '';
    const visitor = safeJSONParse('lh_visitor', {}) || {};
    name.value = (currentUser && currentUser.displayName) || visitor.name || '';
    phone.value = userPhone || visitor.phone || '';
    pin.value = '';
    full.value = '';
    isDef.checked = getSavedAddresses().length === 0;
}

function closeNewAddressForm() {
    const box = document.getElementById('new-address-form-box');
    if (box) box.classList.add('hidden');
}

function saveAddressFromUI() {
    const formId = document.getElementById('addr-form-id').value;
    const tag = document.getElementById('addr-tag').value;
    const name = document.getElementById('addr-name').value.trim();
    const phone = document.getElementById('addr-phone').value.trim();
    const pin = document.getElementById('addr-pincode').value.trim();
    const full = document.getElementById('addr-full').value.trim();
    const isDefault = document.getElementById('addr-is-default').checked;

    if (!name || !phone || !full) {
        return alert('Please fill recipient name, mobile number, and address.');
    }

    let list = getSavedAddresses();
    if (isDefault) {
        list.forEach(a => a.isDefault = false);
    }

    const addrObj = {
        id: formId || 'addr_' + Date.now(),
        tag,
        name,
        phone,
        pincode: pin,
        fullAddress: full,
        isDefault: isDefault || list.length === 0
    };

    if (formId) {
        const idx = list.findIndex(a => a.id === formId);
        if (idx !== -1) list[idx] = addrObj;
        else list.push(addrObj);
    } else {
        list.push(addrObj);
    }

    localStorage.setItem('lh_addresses', JSON.stringify(list));
    closeNewAddressForm();
    renderSavedAddresses();
}

function editAddress(id) {
    openNewAddressForm(id);
}

function deleteAddress(id) {
    if (!confirm('Delete this saved address?')) return;
    let list = getSavedAddresses().filter(a => a.id !== id);
    if (list.length > 0 && !list.some(a => a.isDefault)) list[0].isDefault = true;
    localStorage.setItem('lh_addresses', JSON.stringify(list));
    renderSavedAddresses();
}

function setDefaultAddress(id) {
    let list = getSavedAddresses();
    list.forEach(a => a.isDefault = (a.id === id));
    localStorage.setItem('lh_addresses', JSON.stringify(list));
    renderSavedAddresses();
}

// ── OCCASIONS & REMINDERS LOGIC ──
function getReminders() {
    return safeJSONParse('lh_reminders', []);
}

function getDaysUntilDate(dateStr) {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0,0,0,0);
    const parts = dateStr.split('-');
    if (parts.length < 3) return null;
    let target = new Date(today.getFullYear(), parseInt(parts[1]) - 1, parseInt(parts[2]));
    target.setHours(0,0,0,0);
    if (target < today) {
        target.setFullYear(today.getFullYear() + 1);
    }
    const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    return diff;
}

function renderReminders() {
    const container = document.getElementById('reminders-list');
    const banner = document.getElementById('reminder-highlight-banner');
    if (!container) return;
    const list = getReminders();

    if (list.length === 0) {
        if (banner) banner.classList.add('hidden');
        container.innerHTML = `
            <div class="text-center py-6 text-gray-400">
                <i class="fas fa-calendar-alt text-2xl mb-1 text-gray-300 dark:text-gray-600"></i>
                <p class="text-xs font-semibold text-gray-500 dark:text-gray-400">No occasion reminders added yet</p>
                <p class="text-[11px] mt-0.5">Add Birthdays & Anniversaries of parents, spouse or friends to get timely gift ideas!</p>
            </div>
        `;
        return;
    }

    list.sort((a, b) => {
        const dA = getDaysUntilDate(a.date) ?? 999;
        const dB = getDaysUntilDate(b.date) ?? 999;
        return dA - dB;
    });

    const closest = list[0];
    const days = getDaysUntilDate(closest.date);
    if (banner && days !== null && days <= 30) {
        banner.classList.remove('hidden');
        const titleEl = document.getElementById('reminder-highlight-title');
        const countdownEl = document.getElementById('reminder-highlight-countdown');
        if (titleEl) titleEl.textContent = `${closest.name}'s ${closest.occasion}`;
        if (countdownEl) countdownEl.textContent = days === 0 ? 'is TODAY! 🎉' : (days === 1 ? 'is TOMORROW!' : `is in ${days} days!`);
    } else if (banner) {
        banner.classList.add('hidden');
    }

    container.innerHTML = list.map(r => {
        const d = getDaysUntilDate(r.date);
        let timeText = d === 0 ? '🎉 Today!' : (d === 1 ? 'Tomorrow!' : `in ${d} days`);
        return `
            <div class="border border-rose-150 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-xl p-3 shadow-xs flex items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-500 flex items-center justify-center text-sm font-black flex-shrink-0">
                        <i class="fas ${(r.occasion || '').includes('Anniversary') ? 'fa-ring' : 'fa-birthday-cake'}"></i>
                    </div>
                    <div>
                        <div class="flex items-center gap-1.5">
                            <span class="text-xs font-black text-gray-800 dark:text-gray-100">${r.name}</span>
                            <span class="text-[10px] text-gray-500 font-bold">(${r.occasion})</span>
                        </div>
                        <p class="text-[11px] text-gray-400">${r.date}</p>
                    </div>
                </div>
                <div class="flex items-center gap-2 flex-shrink-0">
                    <span class="text-xs font-extrabold text-rose-600 bg-rose-50 dark:bg-rose-900/40 px-2 py-0.5 rounded-full">${timeText}</span>
                    <button onclick="browseGiftsForOccasion('${r.occasion}')" title="Gift ideas" class="text-xs bg-pink-50 hover:bg-pink-100 text-primary px-2 py-1 rounded font-bold cursor-pointer">🎁 Gifts</button>
                    <button onclick="deleteReminder('${r.id}')" title="Delete" class="text-gray-400 hover:text-red-500 text-xs p-1 cursor-pointer"><i class="fas fa-trash-alt"></i></button>
                </div>
            </div>
        `;
    }).join('');
}

function openNewReminderForm() {
    const box = document.getElementById('new-reminder-form-box');
    if (box) box.classList.remove('hidden');
}

function closeNewReminderForm() {
    const box = document.getElementById('new-reminder-form-box');
    if (box) box.classList.add('hidden');
}

function saveReminderFromUI() {
    const name = document.getElementById('rem-name').value.trim();
    const occasion = document.getElementById('rem-occasion').value;
    const date = document.getElementById('rem-date').value;

    if (!name || !date) {
        return alert('Please enter person name and occasion date.');
    }

    let list = getReminders();
    list.push({
        id: 'rem_' + Date.now(),
        name,
        occasion,
        date
    });
    localStorage.setItem('lh_reminders', JSON.stringify(list));
    document.getElementById('rem-name').value = '';
    document.getElementById('rem-date').value = '';
    closeNewReminderForm();
    renderReminders();
}

function deleteReminder(id) {
    if (!confirm('Delete this occasion reminder?')) return;
    let list = getReminders().filter(r => r.id !== id);
    localStorage.setItem('lh_reminders', JSON.stringify(list));
    renderReminders();
}

function browseGiftsForOccasion(tag) {
    closeProfileModal();
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.value = (tag || '').toLowerCase().includes('anniversary') ? 'frame' : 'hamper';
        searchProducts();
    }
}

// ── CUSTOMER WISHLIST & COUPONS LOGIC ──
function renderCustomerWishlist() {
    const container = document.getElementById('ptab-wishlist-list');
    const countBadge = document.getElementById('ptab-wishlist-count');
    if (!container) return;
    const wishItems = products.filter(p => wishlist.includes(p.id));
    if (countBadge) countBadge.textContent = `${wishItems.length} item${wishItems.length === 1 ? '' : 's'}`;

    if (wishItems.length === 0) {
        container.innerHTML = `
            <div class="text-center py-6 text-gray-400">
                <i class="fas fa-heart text-2xl mb-1 text-pink-300 dark:text-gray-600"></i>
                <p class="text-xs font-semibold text-gray-500 dark:text-gray-400">Your wishlist is empty</p>
                <p class="text-[11px] mt-0.5">Click the ❤️ on any product to save it here for later.</p>
            </div>
        `;
        return;
    }

    const fallbackImg = 'https://placehold.co/100x100/e44c89/white?text=Gift';
    container.innerHTML = wishItems.map(p => {
        const price = p.salePrice || p.price;
        return `
            <div class="border border-gray-150 dark:border-gray-700 rounded-xl p-3 bg-white dark:bg-gray-800 flex items-center justify-between gap-3 shadow-xs">
                <div class="flex items-center gap-3 min-w-0">
                    <img referrerpolicy="no-referrer" src="${p.img || fallbackImg}" class="w-11 h-11 rounded-lg object-cover flex-shrink-0" onerror="this.src='${fallbackImg}'">
                    <div class="min-w-0">
                        <p class="font-bold text-xs text-gray-800 dark:text-gray-100 truncate">${p.name}</p>
                        <p class="text-xs font-bold text-primary mt-0.5">₹${price}</p>
                    </div>
                </div>
                <div class="flex items-center gap-2 flex-shrink-0">
                    <button onclick="addToCart('${p.id}'); closeProfileModal();" class="bg-primary hover:bg-primary-dark text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-xs transition flex items-center gap-1 cursor-pointer">
                        <i class="fas fa-cart-plus"></i> Add
                    </button>
                    <button onclick="toggleWishlistProduct('${p.id}'); renderCustomerWishlist();" title="Remove" class="text-gray-400 hover:text-red-500 p-1 rounded-lg text-xs transition cursor-pointer">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function renderCustomerCoupons() {
    const container = document.getElementById('ptab-coupons-list');
    if (!container) return;
    let list = [];
    if (settings.coupons) {
        settings.coupons.split(',').forEach(c => {
            const [code, pct] = c.split(':').map(s => s && s.trim());
            if (code) list.push({ code, discount: `${pct}% OFF`, min: 0 });
        });
    }
    const couponItems = (settings && Array.isArray(settings.couponList)) ? settings.couponList : [];
    if (couponItems.length > 0) {
        couponItems.forEach(c => {
            if (c && c.active !== false && c.code && !list.some(x => x.code.toLowerCase() === c.code.toLowerCase())) {
                const discount = c.type === 'flat' ? `₹${c.value} FLAT OFF` : `${c.value}% OFF`;
                list.push({ code: c.code, discount, min: c.minOrder || 0 });
            }
        });
    }
    if (list.length === 0) {
        list = [
            { code: 'SAVE10', discount: '10% OFF', min: 0 },
            { code: 'HAMPER15', discount: '15% OFF (Gift Hampers)', min: 0 }
        ];
    }
    container.innerHTML = list.map(c => `
        <div class="border border-pink-200 dark:border-gray-700 bg-pink-50/50 dark:bg-gray-800 p-3 rounded-xl flex items-center justify-between gap-3 shadow-xs">
            <div>
                <span class="font-mono font-black text-xs text-primary tracking-wider bg-white dark:bg-gray-900 px-2 py-0.5 rounded border border-pink-300 dark:border-gray-600">${c.code}</span>
                <p class="text-xs font-bold text-gray-800 dark:text-gray-200 mt-1">${c.discount}</p>
                ${c.min ? `<p class="text-[10px] text-gray-500">Min Order: ₹${c.min}</p>` : ''}
            </div>
            <button onclick="applyCouponFromWallet('${c.code}')" class="bg-primary hover:bg-primary-dark text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-xs transition flex items-center gap-1 cursor-pointer">
                <i class="fas fa-check"></i> Apply
            </button>
        </div>
    `).join('');
}

function applyCouponFromWallet(code) {
    closeProfileModal();
    openCart();
    const input = document.getElementById('coupon-input');
    if (input) {
        input.value = code;
        applyCoupon();
    }
}

function trackOrderById() {
    const input = document.getElementById('track-order-input');
    const resultBox = document.getElementById('track-result-box');
    if (!input || !resultBox) return;

    const query = input.value.trim().toUpperCase();
    if (!query) {
        alert('Please enter an Order ID (e.g. ORD-1728...)');
        return;
    }

    resultBox.classList.remove('hidden');
    const found = orders.find(o => o.id && o.id.trim().toUpperCase() === query);

    if (found) {
        try {
            const localOrders = safeJSONParse('lh_my_orders', []);
            if (!localOrders.includes(found.id)) {
                localOrders.unshift(found.id);
                localStorage.setItem('lh_my_orders', JSON.stringify(localOrders.slice(0, 50)));
            }
        } catch(e) {}

        resultBox.innerHTML = `
            <div class="mb-2 flex items-center justify-between text-xs text-green-600 dark:text-green-400 font-bold">
                <span><i class="fas fa-check-circle mr-1"></i> Order Found!</span>
                <span class="text-gray-400 font-normal">Saved to your device history</span>
            </div>
            ${getOrderStatusCardHtml(found)}
        `;
        renderCustomerProfile();
    } else {
        resultBox.innerHTML = `
            <div class="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-center text-xs">
                <i class="fas fa-exclamation-circle text-red-500 text-lg mb-1"></i>
                <p class="font-bold text-red-700 dark:text-red-300">No order found with ID: ${query}</p>
                <p class="text-gray-500 dark:text-gray-400 mt-1">Please verify the Order ID from your WhatsApp confirmation, or contact us on WhatsApp for assistance.</p>
            </div>
        `;
    }
}

function toggleProfileAuth() {
    if (currentUser) {
        signOutUser();
    } else {
        loginWithGoogle();
    }
}

function loginWithGoogle() {
    if (window.location.protocol === 'file:') {
        alert('Google Sign-In is only supported over http:// or https:// (not from local file:// files).\n\nTo test Google Sign-In locally, double-click start_server.bat in your folder to open http://localhost:3000!');
        return;
    }
    auth.signInWithPopup(googleProvider).then(() => {
        renderCustomerProfile();
    }).catch(err => {
        if (err.code === 'auth/unauthorized-domain') {
            alert(`Domain Not Authorized in Firebase!\n\nThe domain "${window.location.hostname}" is not added to Firebase Authorized Domains yet.\n\nTo fix this:\n1. Go to Firebase Console > Authentication > Settings\n2. Scroll to "Authorized domains"\n3. Click "Add domain" and enter: ${window.location.hostname}`);
        } else if (err.code === 'auth/operation-not-allowed') {
            alert('Google Sign-in is not enabled in your Firebase Console.\n\nPlease enable Google in Firebase Console > Authentication > Sign-in method.');
        } else if (err.code !== 'auth/popup-closed-by-user') {
            alert('Login failed: ' + err.message);
        }
    });
}

function signOutUser() {
    if (confirm('Sign out?')) {
        localStorage.removeItem('lh_customer_user');
        localStorage.removeItem('lh_customer_phone');
        localStorage.removeItem('lh_visitor');
        localStorage.removeItem('lh_visitor_done');
        localStorage.removeItem('lh_visitor_name');
        if (currentUser) {
            auth.signOut().then(() => {
                renderCustomerProfile();
            });
        } else {
            renderCustomerProfile();
        }
    }
}

function toggleWishlistProduct(productId) {
    const idx = wishlist.indexOf(productId);
    if (idx > -1) {
        wishlist.splice(idx, 1);
    } else {
        wishlist.push(productId);
    }
    
    if (currentUser) {
        db.ref('users/' + currentUser.uid + '/wishlist').set(wishlist);
    } else {
        localStorage.setItem('lh_local_wishlist', JSON.stringify(wishlist));
    }
    updateWishlistUI();
}

function updateWishlistUI() {
    document.getElementById('wishlist-count').textContent = wishlist.length;
    const mobCount = document.getElementById('wishlist-count-mob');
    if (mobCount) mobCount.textContent = wishlist.length;
    
    // Update product cards heart icons
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        const id = btn.getAttribute('data-id');
        if (wishlist.includes(id)) {
            btn.innerHTML = '<i class="fas fa-heart text-red-500"></i>';
        } else {
            btn.innerHTML = '<i class="far fa-heart text-gray-400 hover:text-red-500"></i>';
        }
    });
}

// ── DEFAULT SEED DATA (used only if Firebase is empty on first run) ─────────
const DEFAULT_PRODUCTS = [
    { id: '1', name: 'Photo Frame 8x12', category: 'Frames', price: 300, salePrice: null, desc: 'Customizable Photo Frame 8x12', custom: true, img: '' },
    { id: '2', name: 'Magic Mug', category: 'Mugs', price: 399, salePrice: 299, desc: 'Reveals your photo when hot', custom: true, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop', photo360: 'coffee_mug.glb', enable360: true },
    { id: '3', name: 'Heart Pillow', category: 'Pillows', price: 450, salePrice: 350, desc: 'Soft and cozy heart-shaped pillow', custom: true, img: '' },
    { id: '4', name: 'Square Pillow', category: 'Pillows', price: 399, salePrice: 300, desc: 'Stylish square pillow for decor', custom: true, img: '' },
    { id: '5', name: 'Acrylic Jhula Frame', category: 'Frames', price: 550, salePrice: null, desc: 'Customizable Acrylic Jhula Frame', custom: true, img: '' },
    { id: '6', name: 'Steel Mug', category: 'Mugs', price: 450, salePrice: 350, desc: 'Steel version of our mug with custom finish', custom: true, img: '' }
];
const DEFAULT_CATEGORIES = ['Frames', 'Mugs', 'Pillows', 'Gifts'];
const DEFAULT_REVIEWS = [
    { name: 'Rahul Sharma', rating: 5, text: 'Amazing quality! The photo frame was a perfect gift.' },
    { name: 'Priya Patel', rating: 5, text: 'Loved the magic mug. The printing is very clear.' },
    { name: 'Ankit Kumar', rating: 4, text: 'Fast delivery and great customer service on WhatsApp.' }
];
const DEFAULT_BANNERS = ['https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=2000&auto=format&fit=crop'];
const DEFAULT_BOTTOM_BANNERS = ['https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=2000&auto=format&fit=crop'];
const DEFAULT_SETTINGS = {
    wa: '918726195000',
    name: 'Lamination Hub',
    phone: '+91 87261 95000',
    adminPass: 'admin123',
    logo: 'logo.jpg',
    hamperPackagingEnabled: true,
    featBillDownload: true,
    featReorder: true,
    featAddressBook: true,
    featSavedPhone: true,
    featMobileLogin: true,
    featOccasions: true,
    featWishlistTab: true,
    featCouponsWallet: true
};

// ── STATE VARIABLES ─────────────────────────────────────────────────────────
let products = [];
let categories = [];
let settings = {};
let cart = safeJSONParse('lh_cart', []);
let leads = [];
let reviews = [];
let banners = [];
let bottomBanners = [];
let activeProduct = null;
let currentSlide = 0;
let slideInterval;
let currentBottomSlide = 0;
let bottomSlideInterval;
let productQuantity = 1;
let selectedVariant = '';
let orders = [];
let recentlyViewed = safeJSONParse('lh_recently_viewed', []);
let appliedCoupon = null;
let darkMode = localStorage.getItem('lh_dark_mode') === 'true';
let firebaseInitStarted = false;
let firebaseSynced = false;

// ── SAVE DATA TO FIREBASE ───────────────────────────────────────────────────
function saveData(sections = null) {
    // Cart stays local (each customer has own cart)
    localStorage.setItem('lh_cart', JSON.stringify(cart));

    // Guard: never overwrite cloud Firebase database from an unhydrated or offline-fallback browser session
    if (firebaseInitStarted && !firebaseSynced) {
        console.warn('Blocked saveData(): Firebase initial sync has not completed yet.');
        return;
    }

    const fullData = {
        products: products,
        categories: categories,
        settings: settings,
        banners: banners,
        bottomBanners: bottomBanners,
        leads: leads,
        reviews: reviews,
        orders: orders,
        combos: (typeof getStoreCombos === 'function' ? getStoreCombos() : [])
    };

    const keys = Array.isArray(sections) && sections.length > 0 ? sections : Object.keys(fullData);
    const payload = {};
    keys.forEach(k => {
        if (k === 'products' && firebaseInitStarted && (!Array.isArray(products) || products.length === 0)) {
            console.warn('Blocked empty products overwrite in saveData().');
            return;
        }
        if (k in fullData) payload[k] = fullData[k];
    });

    if (Object.keys(payload).length === 0) return;

    // Cloud data → Firebase
    db.ref('/').update(payload).catch(err => console.error('Firebase save error:', err));
    if (payload.products && Array.isArray(products) && products.length > 0) {
        try { localStorage.setItem('lh_products_backup', JSON.stringify(products)); } catch (e) {}
    }
}

// ── INIT: LOAD FROM FIREBASE ────────────────────────────────────────────────
function init() {
    firebaseInitStarted = true;
    checkVisitorModal();
    initTrafficAnalytics();
    // Show loading indicator
    const productsContainer = document.getElementById('products-container');
    if (productsContainer) {
        productsContainer.innerHTML = '<div class="col-span-4 text-center py-16 text-gray-400"><i class="fas fa-spinner fa-spin text-4xl mb-4"></i><p class="font-semibold">Loading products...</p></div>';
    }

    // Load cart from localStorage (device-specific)
    cart = safeJSONParse('lh_cart', []);

    // Listen to Firebase for real-time updates (fetch storefront nodes only, keeping glbModels lazy on-demand)
    const STORE_SYNC_KEYS = ['products', 'categories', 'settings', 'banners', 'bottomBanners', 'leads', 'reviews', 'orders', 'combos'];
    const storeCache = {};
    const handleStoreDataSnapshot = (data) => {
        if (data && data.products) {
            // Firebase has data — use it
            firebaseSynced = true;
            products = Array.isArray(data.products) ? data.products : Object.values(data.products);
            try { localStorage.setItem('lh_products_backup', JSON.stringify(products)); } catch (e) {}
            categories = data.categories ? (Array.isArray(data.categories) ? data.categories : Object.values(data.categories)) : DEFAULT_CATEGORIES;
            settings = data.settings || {};
            banners = data.banners ? (Array.isArray(data.banners) ? data.banners : Object.values(data.banners)) : DEFAULT_BANNERS;
            bottomBanners = data.bottomBanners ? (Array.isArray(data.bottomBanners) ? data.bottomBanners : Object.values(data.bottomBanners)) : DEFAULT_BOTTOM_BANNERS;
            leads = data.leads ? (Array.isArray(data.leads) ? data.leads : Object.values(data.leads)) : [];
            if (typeof pendingVisitorLead !== 'undefined' && pendingVisitorLead) {
                const flushLead = pendingVisitorLead;
                pendingVisitorLead = null;
                if (typeof upsertLeadRecord === 'function') upsertLeadRecord(flushLead);
                saveData(['leads']);
            }
            reviews = data.reviews ? (Array.isArray(data.reviews) ? data.reviews : Object.values(data.reviews)) : DEFAULT_REVIEWS;
            orders = data.orders ? (Array.isArray(data.orders) ? data.orders : Object.values(data.orders)) : [];
            if (data.combos) {
                const cList = Array.isArray(data.combos) ? data.combos : Object.values(data.combos);
                try { localStorage.setItem('lh_combos', JSON.stringify(cList)); } catch(e){}
                if (!settings) settings = {};
                settings.combos = cList;
            } else if (data.settings && data.settings.combos) {
                const cList = Array.isArray(data.settings.combos) ? data.settings.combos : Object.values(data.settings.combos);
                try { localStorage.setItem('lh_combos', JSON.stringify(cList)); } catch(e){}
                settings.combos = cList;
            }
        } else {
            // Firebase is empty (first run) — seed with defaults
            firebaseSynced = true;
            products = DEFAULT_PRODUCTS;
            categories = DEFAULT_CATEGORIES;
            settings = {};
            banners = DEFAULT_BANNERS;
            bottomBanners = DEFAULT_BOTTOM_BANNERS;
            leads = [];
            reviews = DEFAULT_REVIEWS;
            // Push defaults to Firebase
            saveData();
        }

        // Apply setting defaults for missing keys
        if (!settings.wa) settings.wa = DEFAULT_SETTINGS.wa;
        if (!settings.name) settings.name = DEFAULT_SETTINGS.name;
        if (!settings.phone) settings.phone = getStoreFormattedPhone();
        if (!settings.adminPass) settings.adminPass = DEFAULT_SETTINGS.adminPass;
        if (!settings.logo) settings.logo = DEFAULT_SETTINGS.logo;

        // Pre-resolve Google Drive 360 links cleanly in the background when local proxy is available
        if (isLocalProxyAvailable() && typeof fetchDriveMeta === 'function') {
            products.forEach(p => {
                if (p && p.photo360 && !isGlbModel(p.photo360)) {
                    const dId = extractDriveId(p.photo360);
                    if (dId) fetchDriveMeta(dId);
                }
            });
        }

        // Render everything
        applySettings();
        applyLanguage();
        applyTheme();
        applyDarkMode();
        renderCategories();
        renderProducts();
        renderRecentlyViewed();
        renderNewLaunchSpotlight();
        renderComboDeals();
        checkAndShowPromoPopup();
        renderReviews();
        renderBanners();
        renderBottomBanners();
        updateCartCount();
        document.getElementById('current-year').textContent = new Date().getFullYear();
        const profModal = document.getElementById('profile-modal');
        if (profModal && !profModal.classList.contains('hidden')) renderCustomerProfile();
        const adminViewEl = document.getElementById('admin-view');
        if (adminViewEl && !adminViewEl.classList.contains('hidden') && typeof checkAndPromptDailyBackup === 'function') {
            checkAndPromptDailyBackup();
        }
    };

    Promise.all(STORE_SYNC_KEYS.map(k => db.ref('/' + k).once('value'))).then(snaps => {
        snaps.forEach((snap, idx) => {
            const v = snap.val();
            if (v !== null && v !== undefined) storeCache[STORE_SYNC_KEYS[idx]] = v;
        });
        handleStoreDataSnapshot(storeCache);
        STORE_SYNC_KEYS.forEach(k => {
            let skipFirst = true;
            db.ref('/' + k).on('value', snap => {
                if (skipFirst) { skipFirst = false; return; }
                storeCache[k] = snap.val();
                handleStoreDataSnapshot(storeCache);
            });
        });
    }).catch((error) => {
        console.error('Firebase connection error:', error);
        firebaseSynced = false;
        // Fallback to local backup/localStorage if Firebase fails (read-only; saveData will never overwrite cloud from fallback)
        products = safeJSONParse('lh_products_backup', null) || safeJSONParse('lh_products', DEFAULT_PRODUCTS);
        categories = safeJSONParse('lh_categories', DEFAULT_CATEGORIES);
        settings = safeJSONParse('lh_settings', {});
        banners = safeJSONParse('lh_banners', DEFAULT_BANNERS);
        bottomBanners = safeJSONParse('lh_bottom_banners', DEFAULT_BOTTOM_BANNERS);
        leads = safeJSONParse('lh_leads', []);
        reviews = safeJSONParse('lh_reviews', DEFAULT_REVIEWS);
        if (!settings.wa) settings.wa = DEFAULT_SETTINGS.wa;
        if (!settings.phone) settings.phone = getStoreFormattedPhone();
        if (!settings.adminPass) settings.adminPass = DEFAULT_SETTINGS.adminPass;
        if (!settings.logo) settings.logo = DEFAULT_SETTINGS.logo;
        applySettings();
        renderCategories();
        renderProducts();
        renderNewLaunchSpotlight();
        renderComboDeals();
        checkAndShowPromoPopup();
        renderReviews();
        renderBanners();
        renderBottomBanners();
        updateCartCount();
        document.getElementById('current-year').textContent = new Date().getFullYear();
    });
}



// CUSTOMER VIEW RENDERING
function renderBanners() {
    const container = document.getElementById('carousel-slides');
    if (!container) return;
    container.innerHTML = '';
    
    if (banners.length === 0) {
        banners = ['https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=2000&auto=format&fit=crop'];
    }
    
    banners.forEach((b, i) => {
        container.innerHTML += `<img referrerpolicy="no-referrer" src="${b}" class="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === 0 ? 'opacity-100 z-10' : 'opacity-0 z-0'}" id="slide-${i}">`;
    });
    
    currentSlide = 0;
    clearInterval(slideInterval);
    if (banners.length > 1) {
        slideInterval = setInterval(nextSlide, 5000);
    }
}

function nextSlide() {
    if (banners.length <= 1) return;
    const oldSlide = document.getElementById(`slide-${currentSlide}`);
    oldSlide.classList.remove('opacity-100', 'z-10');
    oldSlide.classList.add('opacity-0', 'z-0');
    
    currentSlide = (currentSlide + 1) % banners.length;
    
    const newSlide = document.getElementById(`slide-${currentSlide}`);
    newSlide.classList.remove('opacity-0', 'z-0');
    newSlide.classList.add('opacity-100', 'z-10');
}

function prevSlide() {
    if (banners.length <= 1) return;
    const oldSlide = document.getElementById(`slide-${currentSlide}`);
    oldSlide.classList.remove('opacity-100', 'z-10');
    oldSlide.classList.add('opacity-0', 'z-0');
    
    currentSlide = (currentSlide - 1 + banners.length) % banners.length;
    
    const newSlide = document.getElementById(`slide-${currentSlide}`);
    newSlide.classList.remove('opacity-0', 'z-0');
    newSlide.classList.add('opacity-100', 'z-10');
}

function renderBottomBanners() {
    const container = document.getElementById('bottom-carousel-slides');
    if (!container) return;
    container.innerHTML = '';
    
    if (bottomBanners.length === 0) {
        bottomBanners = ['https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=2000&auto=format&fit=crop'];
    }
    
    bottomBanners.forEach((b, i) => {
        container.innerHTML += `<img referrerpolicy="no-referrer" src="${b}" class="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === 0 ? 'opacity-100 z-10' : 'opacity-0 z-0'}" id="bottom-slide-${i}">`;
    });
    
    currentBottomSlide = 0;
    clearInterval(bottomSlideInterval);
    if (bottomBanners.length > 1) {
        bottomSlideInterval = setInterval(nextBottomSlide, 5000);
    }
}

function nextBottomSlide() {
    if (bottomBanners.length <= 1) return;
    const oldSlide = document.getElementById(`bottom-slide-${currentBottomSlide}`);
    if(oldSlide) {
        oldSlide.classList.remove('opacity-100', 'z-10');
        oldSlide.classList.add('opacity-0', 'z-0');
    }
    
    currentBottomSlide = (currentBottomSlide + 1) % bottomBanners.length;
    
    const newSlide = document.getElementById(`bottom-slide-${currentBottomSlide}`);
    if(newSlide) {
        newSlide.classList.remove('opacity-0', 'z-0');
        newSlide.classList.add('opacity-100', 'z-10');
    }
}

function prevBottomSlide() {
    if (bottomBanners.length <= 1) return;
    const oldSlide = document.getElementById(`bottom-slide-${currentBottomSlide}`);
    if(oldSlide) {
        oldSlide.classList.remove('opacity-100', 'z-10');
        oldSlide.classList.add('opacity-0', 'z-0');
    }
    
    currentBottomSlide = (currentBottomSlide - 1 + bottomBanners.length) % bottomBanners.length;
    
    const newSlide = document.getElementById(`bottom-slide-${currentBottomSlide}`);
    if(newSlide) {
        newSlide.classList.remove('opacity-0', 'z-0');
        newSlide.classList.add('opacity-100', 'z-10');
    }
}

function getStoreFormattedPhone() {
    const wa = (settings && settings.wa) ? String(settings.wa).trim() : '';
    if (wa) {
        let clean = wa.replace(/\D/g, '');
        if (clean.length === 10) return `+91 ${clean.slice(0, 5)} ${clean.slice(5)}`;
        if (clean.length === 12 && clean.startsWith('91')) return `+91 ${clean.slice(2, 7)} ${clean.slice(7)}`;
        if (clean.length > 0) return `+${clean}`;
    }
    if (settings && settings.phone && String(settings.phone).trim()) {
        return String(settings.phone).trim();
    }
    return '+91 87261 95000';
}

function applySettings() {
    applySiteBackground();
    applyFestivalAtmosphere();
    const waLink = `https://wa.me/${settings.wa}?text=Hello%20${encodeURIComponent(settings.name)}!`;
    
    const footerContactLink = document.getElementById('footer-contact-link');
    if (footerContactLink) footerContactLink.href = waLink;

    const waFloatBtn = document.getElementById('wa-float-btn');
    if (waFloatBtn) waFloatBtn.href = waLink;

    const modalPhone = document.getElementById('export-modal-phone');
    if (modalPhone) modalPhone.textContent = getStoreFormattedPhone();

    if (document.getElementById('nav-logo')) document.getElementById('nav-logo').src = settings.logo;
    const visTitle = document.getElementById('vis-store-title');
    if (visTitle) visTitle.textContent = (settings.name || DEFAULT_SETTINGS.name || 'LAMINATION HUB').toUpperCase();
    if (document.getElementById('footer-logo')) document.getElementById('footer-logo').src = settings.logo;
    if (document.getElementById('footer-fb-link')) document.getElementById('footer-fb-link').href = settings.fb || '#';
    if (document.getElementById('footer-insta-link')) document.getElementById('footer-insta-link').href = settings.insta || '#';
    if (document.getElementById('footer-twitter-link')) document.getElementById('footer-twitter-link').href = settings.twitter || '#';

        // Map Render
    const mapContainer = document.getElementById('store-location-container');
    const mapIframe = document.getElementById('store-map-iframe');
    if (mapContainer && mapIframe) {
        if (settings.mapUrl && settings.mapUrl.trim()) {
            mapIframe.src = settings.mapUrl;
            mapContainer.classList.remove('hidden');
        } else {
            mapContainer.classList.add('hidden');
        }
    }

    // Announcement banner
    const announcementBar = document.getElementById('announcement-bar');
    const announcementText = document.getElementById('announcement-text');
    if (announcementBar && announcementText) {
        if (settings.announcement && settings.announcement.trim()) {
            announcementText.textContent = settings.announcement;
            announcementBar.classList.remove('hidden');
        } else {
            announcementBar.classList.add('hidden');
        }
    }

    // Google Review Button Link
    const grBtn = document.getElementById('google-review-btn');
    if (grBtn) {
        if (settings.googleReviewLink && settings.googleReviewLink.trim()) {
            grBtn.href = settings.googleReviewLink;
        } else {
            grBtn.href = 'https://www.google.com/search?q=' + encodeURIComponent('Lamination Hub Gita Mandir Chowk Kurebhar Sultanpur');
        }
        grBtn.classList.remove('hidden');
        grBtn.classList.add('inline-flex');
    }
    
    // Flash Sale Timer
    if (window.flashSaleInterval) clearInterval(window.flashSaleInterval);
    const flashBanner = document.getElementById('flash-sale-banner');
    if (flashBanner && settings.flashSaleEnd) {
        function updateFlash() {
            const now = new Date().getTime();
            const end = new Date(settings.flashSaleEnd).getTime();
            const distance = end - now;
            
            if (distance < 0) {
                flashBanner.classList.add('hidden');
                clearInterval(window.flashSaleInterval);
                return;
            }
            flashBanner.classList.remove('hidden');
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            document.getElementById('flash-sale-timer').textContent = 
                `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        updateFlash();
        window.flashSaleInterval = setInterval(updateFlash, 1000);
    } else if (flashBanner) {
        flashBanner.classList.add('hidden');
    }
}

const categoryIconMap = {
    'all': '✨',
    'photo frame': '🖼️',
    'frame': '🖼️',
    'mug': '☕',
    'pillow': '🛋️',
    'cushion': '🛋️',
    'keychain': '🔑',
    'bottle': '💧',
    'water bottle': '💧',
    'acrylic': '💎',
    'crystal': '🔮',
    'clock': '⏰',
    'wall clock': '⏰',
    't-shirt': '👕',
    'shirt': '👕',
    'badge': '🪪',
    'wallet': '👛',
    'pen': '🖊️'
};

function getCategoryIcon(cat) {
    const lower = (cat || '').toLowerCase();
    for (const [key, icon] of Object.entries(categoryIconMap)) {
        if (lower.includes(key)) return icon;
    }
    return '🎁';
}

function renderCategories() {
    const filter = document.getElementById('category-filter');
    const pillsContainer = document.getElementById('category-pills');
    const currentVal = filter ? filter.value : 'all';

    if (filter) {
        filter.innerHTML = '<option value="all">✨ All Categories</option>';
        categories.forEach(cat => {
            const icon = getCategoryIcon(cat);
            filter.innerHTML += `<option value="${cat}">${icon} ${cat}</option>`;
        });
        filter.value = currentVal;
    }

    if (pillsContainer) {
        let html = `
            <button onclick="selectCategoryPill('all')" class="cat-pill whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${currentVal === 'all' ? 'bg-primary text-white shadow-md' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:border-primary'}">
                <span>✨</span> All
            </button>
        `;
        categories.forEach(cat => {
            const icon = getCategoryIcon(cat);
            const isActive = currentVal === cat;
            html += `
                <button onclick="selectCategoryPill('${cat}')" class="cat-pill whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${isActive ? 'bg-primary text-white shadow-md' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:border-primary'}">
                    <span>${icon}</span> ${cat}
                </button>
            `;
        });
        pillsContainer.innerHTML = html;
    }
}

function selectCategoryPill(cat) {
    const filter = document.getElementById('category-filter');
    if (filter) filter.value = cat;
    renderCategories();
    renderProducts(cat, document.getElementById('search-input') ? document.getElementById('search-input').value : '');
}

// ── ⚡ PRODUCT RECENCY & SORTING LOGIC ─────────────────────────────────────────
function getProductTimestamp(p) {
    if (!p) return 0;
    if (p.createdAt) {
        const t = typeof p.createdAt === 'number' ? p.createdAt : new Date(p.createdAt).getTime();
        if (!isNaN(t) && t > 0) return t;
    }
    if (p.id) {
        const numId = Number(p.id);
        if (!isNaN(numId) && numId > 1000000000000) {
            return numId; // 13-digit Unix millisecond timestamp
        }
        if (!isNaN(numId) && numId > 0) {
            return numId;
        }
    }
    return 0;
}

function sortProductsByNewest(productList) {
    if (!Array.isArray(productList)) return [];
    const list = [...productList];
    return list.sort((a, b) => {
        // Priority 1: New Launch products stay at the very top of catalog
        const aLaunch = Boolean(a.newLaunch);
        const bLaunch = Boolean(b.newLaunch);
        if (aLaunch !== bLaunch) {
            return bLaunch ? 1 : -1;
        }

        // Priority 2: Newest timestamp / ID (latest product first)
        const aTime = getProductTimestamp(a);
        const bTime = getProductTimestamp(b);
        if (bTime !== aTime) {
            return bTime - aTime;
        }

        // Priority 3: Original array order fallback (items later in array were created later)
        const aIdx = (typeof products !== 'undefined' && Array.isArray(products)) ? products.indexOf(a) : -1;
        const bIdx = (typeof products !== 'undefined' && Array.isArray(products)) ? products.indexOf(b) : -1;
        if (aIdx !== -1 && bIdx !== -1) {
            return bIdx - aIdx;
        }
        return 0;
    });
}

let currentProductSort = 'latest';

function renderProducts(filter = 'all', search = '', sort = null) {
    const container = document.getElementById('products-container');
    if (!container) return;
    container.innerHTML = '';
    
    const sortSelect = document.getElementById('product-sort');
    const activeSort = sort || (sortSelect ? sortSelect.value : currentProductSort) || 'latest';
    currentProductSort = activeSort;
    
    let filtered = products.filter(p => !p.hidden);
    if (filter !== 'all') filtered = filtered.filter(p => p.category === filter);
    if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

    // Apply sorting: Latest First by default
    if (activeSort === 'latest' || activeSort === 'newlaunch') {
        filtered = sortProductsByNewest(filtered);
    } else if (activeSort === 'price-low') {
        filtered.sort((a, b) => (Number(a.salePrice || a.price) || 0) - (Number(b.salePrice || b.price) || 0));
    } else if (activeSort === 'price-high') {
        filtered.sort((a, b) => (Number(b.salePrice || b.price) || 0) - (Number(a.salePrice || a.price) || 0));
    } else if (activeSort === 'name-az') {
        filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else {
        filtered = sortProductsByNewest(filtered);
    }

    filtered.forEach(p => {
        const fallbackImg = 'https://placehold.co/300x300/e44c89/white?text=No+Image';
        const imgSrc = p.img ? formatDriveUrl(p.img) : fallbackImg;
        const outOfStock = p.outOfStock === true;
        const origPrice = Number(p.price) || 0;
        const salePrice = p.salePrice ? Number(p.salePrice) : 0;
        const hasDiscount = salePrice > 0 && origPrice > salePrice;
        const savings = hasDiscount ? (origPrice - salePrice) : 0;
        const discountPct = hasDiscount ? Math.round((savings / origPrice) * 100) : 0;
        const finalPrice = salePrice > 0 ? salePrice : origPrice;

        container.innerHTML += `
            <div class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-gray-100 dark:border-gray-700 flex flex-col transition hover:-translate-y-1 hover:shadow-xl group relative">
                <div class="relative h-64 overflow-hidden">
                    <img referrerpolicy="no-referrer" src="${imgSrc}" data-orig-src="${p.img || ''}" onerror="handleProductImgFallback(this,'${fallbackImg}');" class="w-full h-full object-cover object-top transition duration-500 group-hover:scale-105 ${outOfStock ? 'opacity-50 grayscale' : ''}" alt="${p.name}">
                    
                    ${p.newLaunch ? `
                        <span class="absolute top-3 left-3 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white text-[10px] sm:text-[11px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1 z-10 animate-pulse">
                            <i class="fas fa-sparkles text-[9px] text-yellow-200"></i> NEW LAUNCH
                        </span>
                    ` : (hasDiscount ? `
                        <span class="absolute top-3 left-3 bg-red-600 text-white text-[10px] sm:text-[11px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1 z-10">
                            <i class="fas fa-tag text-[9px]"></i> SAVE ₹${savings} (${discountPct}% OFF)
                        </span>
                    ` : '')}

                    ${p.newLaunch && hasDiscount ? `
                        <span class="absolute top-11 left-3 bg-red-600/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow uppercase tracking-wider flex items-center gap-1 z-10">
                            <i class="fas fa-tag text-[8px]"></i> ${discountPct}% OFF
                        </span>
                    ` : ''}

                    ${p.custom ? `
                        <span class="absolute bottom-3 left-3 bg-gray-900/80 backdrop-blur-sm text-yellow-300 text-[10px] font-bold px-2 py-0.5 rounded shadow flex items-center gap-1 z-10">
                            <i class="fas fa-magic"></i> Customizable
                        </span>
                    ` : ''}
                                        
                    <button class="wishlist-btn absolute top-3 right-3 bg-white/85 dark:bg-gray-800/85 hover:bg-white p-2 rounded-full shadow hover:shadow-md transition z-10" data-id="${p.id}" onclick="toggleWishlistProduct('${p.id}'); event.stopPropagation();" title="Add to Wishlist">
                        <i class="far fa-heart text-gray-400"></i>
                    </button>
                    <button class="share-card-btn absolute top-12 right-3 bg-white/85 dark:bg-gray-800/85 hover:bg-white text-gray-500 hover:text-primary dark:text-gray-300 dark:hover:text-primary p-2 rounded-full shadow hover:shadow-md transition z-10 cursor-pointer" title="Share Product Link" onclick="shareProductCard(event, '${p.id}')">
                        <i class="fas fa-share-alt text-xs"></i>
                    </button>
                    ${isProduct360Available(p) ? `
                    <button class="ar-360-card-btn absolute bottom-3 right-3 bg-gray-950/85 hover:bg-black text-cyan-300 hover:text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md backdrop-blur-xs flex items-center gap-1.5 z-10 transition border border-cyan-500/40 cursor-pointer" 
                        title="360° 3D View" 
                        onclick="open360Modal('${p.id}'); event.stopPropagation();">
                        <i class="fas fa-cube text-cyan-400 text-[9px]"></i> 
                        <span>360° View</span>
                    </button>
                    ` : ''}
                </div>
                <div class="p-5 flex flex-col flex-grow">
                    <span class="text-[11px] text-gray-400 uppercase tracking-wider font-semibold mb-1">${p.category || 'Gift'}</span>
                    <h3 class="text-gray-900 dark:text-gray-100 font-bold text-base mb-2 group-hover:text-primary transition line-clamp-2">${p.name}</h3>
                    <div class="flex justify-between items-center mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                        <div class="flex flex-col">
                            <div class="flex items-baseline gap-2">
                                <span class="text-primary font-black text-xl">₹${finalPrice}</span>
                                ${hasDiscount ? `<span class="text-xs text-gray-400 line-through">₹${origPrice}</span>` : ''}
                            </div>
                            ${hasDiscount ? `<span class="text-[10px] text-green-600 dark:text-green-400 font-bold">Save ₹${savings}</span>` : ''}
                        </div>
                        ${outOfStock
                            ? '<span class="text-red-400 font-semibold text-xs px-3 py-2 border border-red-200 rounded-md bg-red-50">Unavailable</span>'
                            : `<button class="bg-[#d14b8a] hover:bg-primary-dark text-white px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors shadow-sm flex items-center gap-1.5" onclick="openProductModal('${p.id}')"><i class="fas fa-shopping-bag"></i> Add to Cart</button>`
                        }
                    </div>
                </div>
            </div>
        `;
    });
}

function filterProducts() {
    const cat = document.getElementById('category-filter') ? document.getElementById('category-filter').value : 'all';
    const search = document.getElementById('search-input') ? document.getElementById('search-input').value : '';
    const sort = document.getElementById('product-sort') ? document.getElementById('product-sort').value : 'latest';
    renderProducts(cat, search, sort);
}
function filterByCategory(cat) {
    const catEl = document.getElementById('category-filter');
    if (catEl) catEl.value = cat;
    const prods = document.getElementById('products');
    if (prods) prods.scrollIntoView({ behavior: 'smooth' });
    filterProducts();
}
function toggleSearch() { document.getElementById('search-bar').classList.toggle('hidden'); }
function handleSearch() { filterProducts(); }

// REVIEWS LOGIC
function renderReviews() {
    const container = document.getElementById('reviews-container');
    if (!container) return;
    container.innerHTML = '';
    
    // Display up to 3 most recent approved reviews
    const displayReviews = reviews.filter(r => r.approved !== false).slice(0, 3);
    if (displayReviews.length === 0) {
        container.innerHTML = '<p class="text-gray-500 w-full text-center">No reviews yet.</p>';
        return;
    }
    displayReviews.forEach(r => {
        const stars = '⭐'.repeat(r.rating || 5);
        let iconHtml = '';
        if (r.source === 'Google') iconHtml = '<i class="fab fa-google text-blue-500 ml-auto" title="Google Review"></i>';
        else if (r.source === 'Facebook') iconHtml = '<i class="fab fa-facebook text-blue-600 ml-auto" title="Facebook Review"></i>';
        
        container.innerHTML += `
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
                <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 rounded-full bg-pink-100 text-primary flex items-center justify-center font-bold text-lg">${r.name.charAt(0).toUpperCase()}</div>
                    <div>
                        <h4 class="font-bold text-gray-800">${r.name}</h4>
                        <div class="text-xs tracking-widest text-yellow-400">${stars}</div>
                    </div>
                    ${iconHtml}
                </div>
                <p class="text-gray-600 text-sm italic">"${r.text}"</p>
            </div>
        `;
    });
}

function openReviewModal() {
    document.getElementById('review-modal').classList.remove('hidden');
    // Pre-fill name if available from leads
    const storedName = localStorage.getItem('lh_visitor_done') ? (leads.length > 0 ? leads[0].name : '') : '';
    if (storedName) document.getElementById('rev-name').value = storedName;
}

function submitReview() {
    const name = document.getElementById('rev-name').value.trim();
    const rating = Number(document.getElementById('rev-rating').value);
    const text = document.getElementById('rev-text').value.trim();
    
    if (!name || !text) return alert("Please enter your name and review text.");
    
    reviews.unshift({ name, rating, text });
    saveData();
    renderReviews();
    
    document.getElementById('review-modal').classList.add('hidden');
    document.getElementById('rev-name').value = '';
    document.getElementById('rev-text').value = '';
    alert("Thank you for your review!");
}

// MODALS & INTERACTIONS
function closeProfileModal() {
    const prof = document.getElementById('profile-modal');
    if (prof) prof.classList.add('hidden');
    const overlay = document.getElementById('overlay');
    if (overlay) overlay.classList.add('hidden');
    document.body.style.overflow = '';
}

function closeAllModals() {
    const overlay = document.getElementById('overlay');
    if (overlay) overlay.classList.add('hidden');

    const modalIds = [
        'profile-modal',
        'product-modal',
        'admin-login-modal',
        'review-modal',
        'ai-modal',
        'bulk-edit-modal'
    ];
    modalIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
    });

    if (typeof close360Modal === 'function') close360Modal();
    if (typeof closeARRoomModal === 'function') closeARRoomModal();

    document.body.classList.remove('overflow-hidden');

    // Clean up product query param when modal is closed
    try {
        const params = new URLSearchParams(window.location.search);
        if (params.has('p') || params.has('product') || params.has('item')) {
            const cleanUrl = window.location.pathname;
            history.replaceState({}, '', cleanUrl);
        }
    } catch(e) {}

    const cartDrawer = document.getElementById('cart-drawer');
    if (cartDrawer) {
        cartDrawer.style.transform = 'translateX(100%)';
        setTimeout(() => cartDrawer.classList.add('hidden'), 300);
    }

    const wishlistDrawer = document.getElementById('wishlist-drawer');
    if (wishlistDrawer) {
        wishlistDrawer.classList.add('translate-x-full');
        setTimeout(() => wishlistDrawer.classList.add('hidden'), 300);
    }

    document.body.style.overflow = '';
}

// Global escape key to close any open modal
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
});

function openProductModal(id) {
    activeProduct = products.find(p => p.id === id);
    if (!activeProduct) return;
    initMagicMugSimulator();
    activeProduct = products.find(p => p.id === id);
    if (!activeProduct) return;

    const fallbackImg = 'https://placehold.co/600x600/e44c89/white?text=No+Image';
    const mainImg = activeProduct.img ? formatDriveUrl(activeProduct.img) : fallbackImg;

    // Set main image
    const modalImg = document.getElementById('modal-img');
    if (modalImg.dataset) {
        delete modalImg.dataset.fbStep;
        modalImg.dataset.origSrc = activeProduct.img || '';
    }
    modalImg.src = mainImg;
    modalImg.onerror = function() { handleProductImgFallback(this, fallbackImg); };
    document.getElementById('custom-photo').value = '';
    document.getElementById('preview-overlay').classList.add('hidden');
    document.getElementById('preview-overlay').src = '';
    document.getElementById('preview-text').classList.add('hidden');
    document.getElementById('preview-text').textContent = '';
    
    // Reset photo filter controls
    const photoControls = document.getElementById('photo-edit-controls');
    if (photoControls) photoControls.classList.add('hidden');
    const overlay = document.getElementById('preview-overlay');
    if (overlay) {
        overlay.style.filter = 'none';
        overlay.style.objectFit = 'cover';
        overlay.style.transform = 'none';
    }
    activeCustomFilter = 'Original';
    activePhotoRotation = 0;
    activePhotoFit = 'cover';

    // Multi-image gallery
    const gallery = document.getElementById('modal-gallery');
    const allImages = activeProduct.images && activeProduct.images.length > 1 ? activeProduct.images : null;
    if (allImages) {
        gallery.classList.remove('hidden');
        gallery.innerHTML = allImages.map(imgUrl => `
            <img referrerpolicy="no-referrer" src="${formatDriveUrl(imgUrl)}" data-orig-src="${imgUrl}" onclick="document.getElementById('modal-img').src=this.src"
                class="w-16 h-16 object-cover rounded-md cursor-pointer border-2 border-transparent hover:border-primary transition flex-shrink-0"
                onerror="handleProductImgFallback(this,'${fallbackImg}');">
        `).join('');
    } else {
        gallery.classList.add('hidden');
        gallery.innerHTML = '';
    }

    // Title & price
    document.getElementById('modal-title').textContent = activeProduct.name;
    if (activeProduct.salePrice) {
        document.getElementById('modal-price').textContent = `₹${activeProduct.salePrice}`;
        document.getElementById('modal-original-price').textContent = `₹${activeProduct.price}`;
        document.getElementById('modal-original-price').classList.remove('hidden');
    } else {
        document.getElementById('modal-price').textContent = `₹${activeProduct.price}`;
        document.getElementById('modal-original-price').textContent = '';
        document.getElementById('modal-original-price').classList.add('hidden');
    }

    // Description
    document.getElementById('modal-desc').innerHTML = (activeProduct.desc || '').replace(/\n/g, '<br>');

    // Customization fields
    const customFields = document.getElementById('custom-fields');
    if (activeProduct.custom) {
        customFields.classList.remove('hidden');
        document.getElementById('custom-name').value = '';
        document.getElementById('custom-notes').value = '';
    } else {
        customFields.classList.add('hidden');
    }

    // 360° View Button ONLY shown if 360° photo or .glb was uploaded for this product
    const is360Enabled = isProduct360Available(activeProduct);
    const btn360 = document.getElementById('btn-modal-open-360');
    const bar360AR = document.getElementById('modal-360-ar-bar');
    if (btn360) btn360.classList.toggle('hidden', !is360Enabled);
    if (bar360AR) bar360AR.classList.toggle('hidden', !is360Enabled);

    // Track recently viewed (device-local)
    trackRecentlyViewed(activeProduct);

    // Quantity reset
    productQuantity = 1;
    const qtyDisplay = document.getElementById('qty-display');
    if (qtyDisplay) qtyDisplay.textContent = '1';

    // Variants
    const variantSection = document.getElementById('modal-variants');
    if (activeProduct.variants && activeProduct.variants.trim()) {
        const opts = activeProduct.variants.split(',').map(v => v.trim()).filter(v => v);
        selectedVariant = opts[0];
        if (variantSection) {
            variantSection.classList.remove('hidden');
            variantSection.innerHTML = `<p class="text-sm font-semibold text-gray-700 mb-2">Choose Option:</p>
            <div class="flex flex-wrap gap-2">${opts.map(o => `<button onclick="selectVariant(this, '${o}')" class="variant-btn px-3 py-1.5 border-2 rounded-lg text-sm font-semibold transition ${o === opts[0] ? 'border-primary text-primary bg-pink-50' : 'border-gray-200 text-gray-600 hover:border-primary'}">${o}</button>`).join('')}</div>`;
        }
    } else {
        selectedVariant = '';
        if (variantSection) variantSection.classList.add('hidden');
    }

    // Related products
    const relSection = document.getElementById('modal-related');
    if (relSection) {
        const related = products.filter(p => p.category === activeProduct.category && p.id !== activeProduct.id && !p.outOfStock).slice(0, 4);
        if (related.length > 0) {
            relSection.classList.remove('hidden');
            const fb = 'https://placehold.co/80x80/e44c89/white?text=Gift';
            relSection.innerHTML = `<p class="text-sm font-bold text-gray-700 mb-2 mt-4">You may also like:</p>
            <div class="flex gap-3 overflow-x-auto pb-2 no-scrollbar">${related.map(r => `<div onclick="openProductModal('${r.id}')" class="flex-shrink-0 w-20 cursor-pointer group">
                <img referrerpolicy="no-referrer" src="${r.img || fb}" onerror="this.src='${fb}'" class="w-20 h-20 object-cover rounded-lg border-2 border-transparent group-hover:border-primary transition">
                <p class="text-xs font-semibold text-center text-gray-700 mt-1 truncate">${r.name}</p>
            </div>`).join('')}</div>`;
        } else {
            relSection.classList.add('hidden');
        }
    }

    // Pincode reset
    const pinInput = document.getElementById('pincode-input');
    const pinResult = document.getElementById('pincode-result');
    if (pinInput) pinInput.value = '';
    if (pinResult) pinResult.innerHTML = '';

    document.getElementById('overlay').classList.remove('hidden');
    document.getElementById('product-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Update browser URL query to ?p=PRODUCT_ID for seamless link sharing
    try {
        const targetSearch = '?p=' + encodeURIComponent(id);
        if (window.location.search !== targetSearch) {
            history.replaceState({ modalProduct: id }, '', targetSearch);
        }
    } catch(e) {}
}


// ═════════════════════════════════════════════════════════════════════════════
// ── 🔗 SHAREABLE PRODUCT LINKS & DEEP LINKING ───────────────────────────────
// ═════════════════════════════════════════════════════════════════════════════

function showShareToast(message) {
    let toast = document.getElementById('lh-share-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'lh-share-toast';
        toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] bg-gray-900/95 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 border border-gray-700/80 backdrop-blur-md transition-all duration-300 pointer-events-none opacity-0 translate-y-4';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fas fa-check-circle text-emerald-400 text-sm"></i> <span>${message}</span>`;
    toast.classList.remove('opacity-0', 'translate-y-4');
    toast.classList.add('opacity-100', 'translate-y-0');

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'translate-y-4');
    }, 2500);
}

function getProductShareUrl(productId) {
    let origin = 'http://localhost:3000';
    let pathname = '/';
    if (typeof window !== 'undefined' && window.location) {
        origin = window.location.origin || ((window.location.protocol || 'http:') + '//' + (window.location.host || 'localhost:3000'));
        pathname = window.location.pathname || '/';
    }
    return `${origin}${pathname}?p=${encodeURIComponent(productId)}`;
}

function copyProductShareLink(productId, e) {
    if (e) {
        e.stopPropagation();
        e.preventDefault();
    }
    const p = (typeof products !== 'undefined' && Array.isArray(products)) 
        ? products.find(x => String(x.id) === String(productId)) 
        : null;
    const url = getProductShareUrl(productId);

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
            showShareToast(`Link copied: ${p ? p.name : 'Product'} 📋`);
        }).catch(() => {
            fallbackCopyText(url, p ? p.name : 'Product');
        });
    } else {
        fallbackCopyText(url, p ? p.name : 'Product');
    }
}

function fallbackCopyText(text, name = 'Product') {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        showShareToast(`Link copied: ${name} 📋`);
    } catch (err) {
        prompt('Copy this product share link:', text);
    }
    document.body.removeChild(textarea);
}

function shareProductWhatsApp(productId, e) {
    if (e) {
        e.stopPropagation();
        e.preventDefault();
    }
    const p = (typeof products !== 'undefined' && Array.isArray(products)) 
        ? products.find(x => String(x.id) === String(productId)) 
        : null;
    const url = getProductShareUrl(productId);
    const price = p ? (p.salePrice || p.price || '') : '';
    const priceTxt = price ? ` for ₹${price}` : '';
    const storeName = (typeof settings !== 'undefined' && settings.name) ? settings.name : 'Lamination Hub';
    const text = `Check out *${p ? p.name : 'this product'}*${priceTxt} on *${storeName}*! 🎁\n\n👉 View & Order here:\n${url}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
}

function shareProductNative(productId, e) {
    if (e) {
        e.stopPropagation();
        e.preventDefault();
    }
    const p = (typeof products !== 'undefined' && Array.isArray(products)) 
        ? products.find(x => String(x.id) === String(productId)) 
        : null;
    const url = getProductShareUrl(productId);
    const price = p ? (p.salePrice || p.price || '') : '';
    const priceTxt = price ? ` for ₹${price}` : '';
    const storeName = (typeof settings !== 'undefined' && settings.name) ? settings.name : 'Lamination Hub';

    if (navigator.share) {
        navigator.share({
            title: p ? p.name : storeName,
            text: `Check out ${p ? p.name : 'this item'}${priceTxt} on ${storeName}!`,
            url: url
        }).catch(err => {
            if (err.name !== 'AbortError') {
                copyProductShareLink(productId);
            }
        });
    } else {
        copyProductShareLink(productId);
    }
}

function shareProductCard(e, productId) {
    if (e) {
        e.stopPropagation();
        e.preventDefault();
    }
    if (navigator.share) {
        shareProductNative(productId, e);
    } else {
        copyProductShareLink(productId, e);
    }
}

// Modal actions for current active product
function copyCurrentProductLink() {
    if (activeProduct && activeProduct.id) {
        copyProductShareLink(activeProduct.id);
    }
}

function shareCurrentProductWA() {
    if (activeProduct && activeProduct.id) {
        shareProductWhatsApp(activeProduct.id);
    }
}

function shareCurrentProductNative() {
    if (activeProduct && activeProduct.id) {
        shareProductNative(activeProduct.id);
    }
}

function checkUrlForProduct() {
    try {
        const params = new URLSearchParams(window.location.search);
        const pId = params.get('p') || params.get('product') || params.get('item');
        if (pId) {
            let attempts = 0;
            const tryOpen = () => {
                attempts++;
                if (typeof products !== 'undefined' && Array.isArray(products) && products.length > 0) {
                    const match = products.find(p => String(p.id) === String(pId));
                    if (match) {
                        openProductModal(match.id);
                        return;
                    }
                }
                if (attempts < 20) {
                    setTimeout(tryOpen, 150);
                }
            };
            tryOpen();
        }
    } catch(e) {}
}

window.addEventListener('popstate', (e) => {
    try {
        const params = new URLSearchParams(window.location.search);
        const pId = params.get('p') || params.get('product') || params.get('item');
        if (pId) {
            openProductModal(pId);
        } else {
            const modal = document.getElementById('product-modal');
            if (modal && !modal.classList.contains('hidden')) {
                closeAllModals();
            }
        }
    } catch(err) {}
});

// CART LOGIC
function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer.classList.contains('hidden')) {
        renderCart();
        drawer.classList.remove('hidden');
        drawer.style.transform = 'translateX(0)';
    } else {
        drawer.style.transform = 'translateX(100%)';
        setTimeout(() => drawer.classList.add('hidden'), 300);
    }
}

function addToCart() {
    const customName = document.getElementById('custom-name') ? document.getElementById('custom-name').value : '';
    const customNotes = document.getElementById('custom-notes') ? document.getElementById('custom-notes').value : '';
    const customText = [customName, customNotes].filter(v => v.trim()).join(' | ') || 'None';
    const basePrice = activeProduct.salePrice || activeProduct.price;
    for (let i = 0; i < productQuantity; i++) {
        cart.push({
            id: Date.now().toString() + i,
            productId: activeProduct.id,
            name: activeProduct.name + (selectedVariant ? ` (${selectedVariant})` : ''),
            price: basePrice,
            img: activeProduct.img,
            custom: customText
        });
    }
    saveData();
    updateCartCount();
    closeAllModals();
    document.body.style.overflow = '';
    toggleCart();
}

function removeFromCart(cartId) {
    cart = cart.filter(c => c.id !== cartId);
    saveData();
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    const dCount = document.getElementById('cart-count');
    const mCount = document.getElementById('cart-count-mobile');
    if (dCount) dCount.textContent = cart.length;
    if (mCount) mCount.textContent = cart.length;
}

function renderCart() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    let total = 0;
    const fallbackImg = 'https://placehold.co/80x80/e44c89/white?text=Gift';
    
    // Check volume discounts
    let volDiscountPct = 0;
    if (settings.volQty && cart.length >= settings.volQty) {
        volDiscountPct = settings.volPct || 0;
    }
    
    cart.forEach(c => {
        total += c.price;
        container.innerHTML += `
            <div class="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <img referrerpolicy="no-referrer" src="${c.img || fallbackImg}" onerror="this.onerror=null;this.src='${fallbackImg}';" class="w-16 h-16 object-cover rounded-lg flex-shrink-0">
                <div class="flex-grow">
                    <h4 class="font-bold text-gray-800 text-sm">${c.name}</h4>
                    <p class="text-primary font-bold text-sm">₹${c.price}</p>
                    ${c.custom && c.custom !== 'None' ? `<small class="text-gray-500 text-xs block mt-1 truncate max-w-[180px]">${c.custom}</small>` : ''}
                    <button class="text-red-400 hover:text-red-600 text-xs font-semibold mt-2 flex items-center gap-1 transition" onclick="removeFromCart('${c.id}')"><i class="fas fa-trash text-xs"></i> Remove</button>
                </div>
            </div>
        `;
    });
    
    // Handle Gift Wrap
    const gwBox = document.getElementById('cart-gift-wrap');
    const gwContainer = document.getElementById('gift-msg-container');
    if (gwBox && gwContainer) {
        if (gwBox.checked) {
            gwContainer.classList.remove('hidden');
            total += 50;
        } else {
            gwContainer.classList.add('hidden');
        }
    }
    
    let baseTotal = total;
    let finalDiscount = 0;
    
    if (appliedCoupon && total > 0) {
        if (appliedCoupon.type === 'flat') {
            finalDiscount = Math.min(total, appliedCoupon.flat || 0);
        } else {
            finalDiscount = Math.round(total * ((appliedCoupon.pct || 0) / 100));
        }
    } else if (volDiscountPct > 0 && total > 0) {
        finalDiscount = Math.round(total * (volDiscountPct / 100));
        document.getElementById('coupon-result').innerHTML = `<span class="text-green-600 text-sm font-bold"><i class="fas fa-tags"></i> Volume Discount (${volDiscountPct}%) Applied!</span>`;
    }
    
    total = total - finalDiscount;
    
    if (finalDiscount > 0) {
        document.getElementById('cart-total').innerHTML = `<span class="line-through text-gray-400 text-sm mr-2">₹${baseTotal}</span>₹${total}`;
    } else {
        document.getElementById('cart-total').textContent = total;
    }
}

let savedGiftMsg = "";
function saveGiftMessage() {
    savedGiftMsg = document.getElementById('cart-gift-msg').value.trim();
}

// WHATSAPP CHECKOUT
function formatWAOrder(items, total, orderId = null) {
    let msg = `Hello ${settings.name} 👋\nI want to place an order:\n\n`;
    if (orderId) {
        msg += `🧾 *Order ID:* ${orderId}\n\n`;
    }
    items.forEach(i => {
        if (i.isCombo && i.comboDetails && i.comboDetails.items) {
            msg += `🎁 *COMBO OFFER: ${i.name}*\n`;
            msg += `💰 *Combo Price:* ₹${i.price} (Saved ₹${i.comboDetails.discount || 0})\n`;
            if (i.custom && i.custom !== 'None') {
                msg += `📝 *Notes:* ${i.custom}\n`;
            }
            msg += `📦 *Included Items:*\n`;
            i.comboDetails.items.forEach(it => {
                msg += `   • ${it.name} (Qty ${it.qty})${it.note ? ` - Note: "${it.note}"` : ''}\n`;
            });
            msg += `\n`;
        } else {
            msg += `📦 *${i.name}*\nPrice: ₹${i.price}\nCustomization: ${i.custom || 'None'}\n\n`;
        }
    });
    
    // Add Gift Wrap info if checked
    const gwBox = document.getElementById('cart-gift-wrap');
    if (gwBox && gwBox.checked) {
        msg += `🎁 *Premium Gift Wrap Included (+₹50)*\n`;
        if (savedGiftMsg) msg += `   💌 Message: "${savedGiftMsg}"\n\n`;
    }

    let volDiscountPct = 0;
    if (settings.volQty && items.length >= settings.volQty) volDiscountPct = settings.volPct || 0;

    if (appliedCoupon) {
        const discLabel = appliedCoupon.type === 'flat' ? `₹${appliedCoupon.flat} off` : `${appliedCoupon.pct}% off`;
        msg += `🏷️ *Coupon Applied:* ${appliedCoupon.code} (${discLabel})\n\n`;
    } else if (volDiscountPct > 0 && items.length > 1) { // Cart multiple items
        msg += `🏷️ *Volume Discount:* ${volDiscountPct}% off\n\n`;
    }
    
    if (total) msg += `*Total: ₹${total}*\n\n`;
    if (orderId) {
        const billUrl = `${window.location.origin}/?bill=${orderId}`;
        msg += `🧾 *Your Official Bill Link:* ${billUrl}\n`;
        msg += `🔍 Track status anytime on our site with Order ID: *${orderId}*\n\n`;
    }
    msg += `Please confirm my order.`;
    return encodeURIComponent(msg);
}

function orderSingleProductWA() {
    const customName = document.getElementById('custom-name') ? document.getElementById('custom-name').value : '';
    const customNotes = document.getElementById('custom-notes') ? document.getElementById('custom-notes').value : '';
    const customText = [customName, customNotes].filter(v => v.trim()).join(' | ') || 'None';
    if (activeCustomFilter && activeCustomFilter !== 'Original') {
        customNotes += (customNotes ? ' | ' : '') + 'Photo Filter: ' + activeCustomFilter;
    }
    let price = activeProduct.salePrice || activeProduct.price;
    const itemName = activeProduct.name + (selectedVariant ? ` (${selectedVariant})` : '') + (productQuantity > 1 ? ` x${productQuantity}` : '');
    let total = price * productQuantity;
    let couponLabel = '';
    if (appliedCoupon) {
        const disc = appliedCoupon.type === 'flat' ? Math.min(total, appliedCoupon.flat || 0) : Math.round(total * ((appliedCoupon.pct || 0) / 100));
        total = Math.max(0, total - disc);
        couponLabel = appliedCoupon.type === 'flat' ? `₹${appliedCoupon.flat} off` : `${appliedCoupon.pct}% off`;
    }
    const item = { 
        name: itemName, 
        price: total, 
        custom: customText + (appliedCoupon ? ` | Coupon: ${appliedCoupon.code} (${couponLabel})` : ''),
        customerName: (customName || '').trim()
    };
    // Log order to Firebase and get Order ID
    const orderId = logOrder(item);
    const waUrl = `https://wa.me/${settings.wa}?text=${formatWAOrder([item], total, orderId)}`;
    openUPIPaymentModal(orderId, total, [item], waUrl);
}

function checkoutCartWA() {
    if (cart.length === 0) return alert('Cart is empty!');
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    let cartCustom = '';
    
    const gwBox = document.getElementById('cart-gift-wrap');
    if (gwBox && gwBox.checked) {
        total += 50;
        cartCustom += 'Gift Wrap: Yes. ';
        if (savedGiftMsg) cartCustom += `Msg: ${savedGiftMsg}. `;
    }

    let volDiscountPct = 0;
    if (settings.volQty && cart.length >= settings.volQty) {
        volDiscountPct = settings.volPct || 0;
    }

    if (appliedCoupon) {
        const disc = appliedCoupon.type === 'flat' ? Math.min(total, appliedCoupon.flat || 0) : Math.round(total * ((appliedCoupon.pct || 0) / 100));
        total = Math.max(0, total - disc);
        const discLabel = appliedCoupon.type === 'flat' ? `₹${appliedCoupon.flat} off` : `${appliedCoupon.pct}% off`;
        cartCustom += `Coupon: ${appliedCoupon.code} (${discLabel})`;
    } else if (volDiscountPct > 0) {
        total = Math.round(total * (1 - volDiscountPct / 100));
        cartCustom += `Volume Discount: ${volDiscountPct}% off`;
    }

    const itemStr = cart.map(c => c.name).join(', ');
    const orderItemsCopy = [...cart];
    const orderId = logOrder({ name: 'Cart Order: ' + itemStr.substring(0, 50) + (itemStr.length > 50 ? '...' : ''), price: total, custom: cartCustom.trim(), items: orderItemsCopy });
    const waUrl = `https://wa.me/${settings.wa}?text=${formatWAOrder(orderItemsCopy, total, orderId)}`;

    // ── CLEAR CART IMMEDIATELY AFTER ORDER PLACEMENT ──
    cart = [];
    localStorage.removeItem('lh_cart');
    renderCart();
    const cartDrawer = document.getElementById('cart-drawer');
    if (cartDrawer) cartDrawer.classList.add('translate-x-full');
    const overlay = document.getElementById('overlay');
    if (overlay) overlay.classList.add('hidden');

    openUPIPaymentModal(orderId, total, orderItemsCopy, waUrl);
}

// ADMIN LOGIC
function showAdminLogin() {
    document.getElementById('overlay').classList.remove('hidden');
    document.getElementById('admin-login-modal').classList.remove('hidden');
}

function loginAdmin() {
    if (document.getElementById('admin-password').value === settings.adminPass) {
        closeAllModals();
        document.getElementById('admin-view').classList.remove('hidden');
        document.getElementById('customer-view').classList.add('hidden');
        showAdminSection('dashboard');
        onAdminPanelOpened();
    } else {
        alert('Incorrect password');
    }
}

function loginAdminWithGoogle() {
    if (window.location.protocol === 'file:') {
        alert('Google Sign-In requires a web server (http:// or https://).\n\nPlease log in using your Admin Password below, or launch start_server.bat in your project folder.');
        return;
    }
    auth.signInWithPopup(googleProvider).then(result => {
        const user = result.user;
        const email = user && user.email ? user.email.toLowerCase().trim() : '';
        const allowed = (settings.adminEmails || '')
            .split(',')
            .map(e => e.trim().toLowerCase())
            .filter(Boolean);

        // If no admin emails registered yet in settings:
        if (allowed.length === 0) {
            const pass = prompt(`Welcome ${user.displayName || email}!\n\nNo Admin Gmail has been linked yet.\nEnter your current Admin Password to link "${email}" as your Admin Gmail:`);
            if (pass === settings.adminPass) {
                settings.adminEmails = email;
                saveData();
                closeAllModals();
                document.getElementById('admin-view').classList.remove('hidden');
                document.getElementById('customer-view').classList.add('hidden');
                showAdminSection('dashboard');
                alert(`Success! "${email}" is now saved as your Admin Gmail. In the future, you can log in with one click!`);
                onAdminPanelOpened();
            } else if (pass !== null) {
                alert('Incorrect password. Could not authorize this Gmail.');
            }
            return;
        }

        // If registered:
        if (allowed.includes(email)) {
            closeAllModals();
            document.getElementById('admin-view').classList.remove('hidden');
            document.getElementById('customer-view').classList.add('hidden');
            showAdminSection('dashboard');
            onAdminPanelOpened();
        } else {
            alert(`Access Denied: "${email}" is not listed as an authorized Admin Gmail.\n\nTo authorize this email, log in with password first and add it in Admin Settings > Security.`);
        }
    }).catch(err => {
        if (err.code === 'auth/unauthorized-domain') {
            alert(`Domain Not Authorized in Firebase!\n\nThe domain "${window.location.hostname}" is not added to Firebase Authorized Domains yet.\n\nTo fix this:\n1. Go to Firebase Console > Authentication > Settings\n2. Scroll to "Authorized domains"\n3. Click "Add domain" and enter: ${window.location.hostname}\n\nTip: You can still log in using your Admin Password below!`);
        } else if (err.code === 'auth/operation-not-allowed') {
            alert('Google Sign-In is not enabled yet in your Firebase Console.\n\nPlease enable Google in Firebase Console > Authentication > Sign-in method.');
        } else if (err.code !== 'auth/popup-closed-by-user') {
            alert('Admin Google Login failed: ' + err.message);
        }
    });
}

function openAdminFromProfile() {
    closeAllModals();
    document.getElementById('admin-view').classList.remove('hidden');
    document.getElementById('customer-view').classList.add('hidden');
    showAdminSection('dashboard');
    onAdminPanelOpened();
}

function logoutAdmin() {
    document.getElementById('admin-view').classList.add('hidden');
    document.getElementById('customer-view').classList.remove('hidden');
    document.getElementById('admin-password').value = '';
    init(); // reload customer view
}

function closeAdmin() {
    logoutAdmin();
}


// ═════════════════════════════════════════════════════════════════════════════
// ── BILL TEMPLATE & VISUAL LAYOUT DESIGNER ──────────────────────────────────
// ═════════════════════════════════════════════════════════════════════════════

const DEFAULT_BILL_LAYOUT = {
    templateUrl: 'bill-template.jpg',
    name: { top: 308, left: 154, size: 13 },
    phone: { top: 334, left: 154, size: 13 },
    address: { top: 362, left: 142, size: 11.5 },
    billNo: { top: 333, left: 495, size: 13 },
    date: { top: 359, left: 495, size: 12.5 },
    itemsStartY: 468,
    itemsRowHeight: 23,
    qr: { top: 616, left: 288, size: 88 },
    subtotal: { top: 602, left: 548, size: 12.5 },
    discount: { top: 632, left: 548, size: 12.5 },
    due: { top: 663, left: 548, size: 12.5 },
    grandTotal: { top: 692, left: 548, size: 13 }
};

let currentBillLayout = null;
let currentDesignerZoom = 0.85;
let designerDraggingElement = null;
let designerDragStartX = 0;
let designerDragStartY = 0;
let designerElemStartLeft = 0;
let designerElemStartTop = 0;

function getActiveBillLayout() {
    let layout = {};
    if (settings && settings.billLayout && typeof settings.billLayout === 'object') {
        layout = JSON.parse(JSON.stringify(settings.billLayout));
    }
    for (const key in DEFAULT_BILL_LAYOUT) {
        if (layout[key] === undefined || layout[key] === null) {
            layout[key] = JSON.parse(JSON.stringify(DEFAULT_BILL_LAYOUT[key]));
        } else if (typeof DEFAULT_BILL_LAYOUT[key] === 'object' && !Array.isArray(DEFAULT_BILL_LAYOUT[key])) {
            for (const subKey in DEFAULT_BILL_LAYOUT[key]) {
                if (layout[key][subKey] === undefined) {
                    layout[key][subKey] = DEFAULT_BILL_LAYOUT[key][subKey];
                }
            }
        }
    }
    if (!layout.templateUrl) {
        layout.templateUrl = (settings && settings.billTemplateUrl) || 'bill-template.jpg';
    }
    return layout;
}

function initBillDesigner() {
    currentBillLayout = getActiveBillLayout();
    const activeUrl = currentBillLayout.templateUrl || (settings && settings.billTemplateUrl) || 'bill-template.jpg';

    const badge = document.getElementById('template-status-badge');
    const bgImg = document.getElementById('designer-bg-img');
    const urlInput = document.getElementById('designer-template-url');

    if (bgImg) bgImg.src = activeUrl;
    if (urlInput) urlInput.value = (activeUrl && activeUrl !== 'bill-template.jpg' && !activeUrl.startsWith('data:')) ? activeUrl : '';
    
    if (badge) {
        if (activeUrl && activeUrl !== 'bill-template.jpg') {
            badge.textContent = activeUrl.startsWith('data:') ? 'Custom Uploaded Template' : 'Custom Template Active';
            badge.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300';
        } else {
            badge.textContent = 'Default Template';
            badge.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300';
        }
    }

    renderDesignerState();
    setupDesignerDragAndDrop();
}

function renderDesignerState() {
    if (!currentBillLayout) currentBillLayout = getActiveBillLayout();
    const L = currentBillLayout;

    const setChipAndInput = (fieldKey, chipId, inputLeftId, inputTopId) => {
        const item = L[fieldKey];
        if (!item) return;
        const chip = document.getElementById(chipId);
        const inpL = document.getElementById(inputLeftId);
        const inpT = document.getElementById(inputTopId);
        if (inpL) inpL.value = Math.round(item.left);
        if (inpT) inpT.value = Math.round(item.top);
        if (chip) {
            chip.style.left = item.left + 'px';
            chip.style.top = item.top + 'px';
        }
    };

    setChipAndInput('name', 'df-name', 'inp-name-left', 'inp-name-top');
    setChipAndInput('phone', 'df-phone', 'inp-phone-left', 'inp-phone-top');
    setChipAndInput('address', 'df-address', 'inp-address-left', 'inp-address-top');
    setChipAndInput('billNo', 'df-billno', 'inp-billNo-left', 'inp-billNo-top');
    setChipAndInput('date', 'df-date', 'inp-date-left', 'inp-date-top');
    setChipAndInput('subtotal', 'df-subtotal', 'inp-subtotal-left', 'inp-subtotal-top');
    setChipAndInput('discount', 'df-discount', 'inp-discount-left', 'inp-discount-top');
    setChipAndInput('due', 'df-due', 'inp-due-left', 'inp-due-top');
    setChipAndInput('grandTotal', 'df-grandtotal', 'inp-grandTotal-left', 'inp-grandTotal-top');

    // QR Code
    const chipQr = document.getElementById('df-qr');
    const inpQrL = document.getElementById('inp-qr-left');
    const inpQrT = document.getElementById('inp-qr-top');
    const inpQrS = document.getElementById('inp-qr-size');
    if (inpQrL) inpQrL.value = Math.round(L.qr.left);
    if (inpQrT) inpQrT.value = Math.round(L.qr.top);
    if (inpQrS) inpQrS.value = Math.round(L.qr.size || 88);
    if (chipQr) {
        chipQr.style.left = L.qr.left + 'px';
        chipQr.style.top = L.qr.top + 'px';
        chipQr.style.width = (L.qr.size || 88) + 'px';
        chipQr.style.height = (L.qr.size || 88) + 'px';
    }

    // Products Table start Y & row height
    const chipItems = document.getElementById('df-items');
    const inpTableY = document.getElementById('inp-table-starty');
    const inpTableH = document.getElementById('inp-table-rowh');
    if (inpTableY) inpTableY.value = Math.round(L.itemsStartY);
    if (inpTableH) inpTableH.value = Math.round(L.itemsRowHeight);
    if (chipItems) {
        chipItems.style.top = L.itemsStartY + 'px';
    }
}

function setupDesignerDragAndDrop() {
    const canvas = document.getElementById('designer-canvas');
    if (!canvas || canvas.dataset.dragInitialized === 'true') return;
    canvas.dataset.dragInitialized = 'true';

    // File Drag & Drop on Canvas to upload new template graphic
    canvas.addEventListener('dragover', (e) => {
        e.preventDefault();
        canvas.classList.add('ring-4', 'ring-emerald-500');
    });
    canvas.addEventListener('dragleave', (e) => {
        e.preventDefault();
        canvas.classList.remove('ring-4', 'ring-emerald-500');
    });
    canvas.addEventListener('drop', (e) => {
        e.preventDefault();
        canvas.classList.remove('ring-4', 'ring-emerald-500');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
            uploadBillTemplateFile({ target: { files: e.dataTransfer.files } });
        }
    });

    const draggables = canvas.querySelectorAll('.designer-draggable');

    draggables.forEach(elem => {
        elem.addEventListener('mousedown', startDrag);
        elem.addEventListener('touchstart', startDrag, { passive: false });
    });

    function startDrag(e) {
        e.preventDefault();
        designerDraggingElement = this;
        const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;

        designerDragStartX = clientX;
        designerDragStartY = clientY;
        designerElemStartLeft = parseFloat(this.style.left) || 0;
        designerElemStartTop = parseFloat(this.style.top) || 0;

        document.addEventListener('mousemove', onDragMove);
        document.addEventListener('mouseup', endDrag);
        document.addEventListener('touchmove', onDragMove, { passive: false });
        document.addEventListener('touchend', endDrag);
        this.classList.add('opacity-90', 'scale-[1.02]', 'cursor-grabbing');
    }

    function onDragMove(e) {
        if (!designerDraggingElement) return;
        e.preventDefault();
        const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;

        const deltaX = (clientX - designerDragStartX) / currentDesignerZoom;
        const deltaY = (clientY - designerDragStartY) / currentDesignerZoom;

        const elemWidth = designerDraggingElement.offsetWidth || 50;
        const elemHeight = designerDraggingElement.offsetHeight || 20;

        let newLeft = Math.round(Math.max(0, Math.min(658 - elemWidth, designerElemStartLeft + deltaX)));
        let newTop = Math.round(Math.max(0, Math.min(876 - elemHeight, designerElemStartTop + deltaY)));

        if (designerDraggingElement.id === 'df-items') {
            newLeft = 88;
        }

        designerDraggingElement.style.left = newLeft + 'px';
        designerDraggingElement.style.top = newTop + 'px';

        const fieldKeyMap = {
            'df-name': 'name',
            'df-phone': 'phone',
            'df-address': 'address',
            'df-billno': 'billNo',
            'df-date': 'date',
            'df-items': 'items',
            'df-qr': 'qr',
            'df-subtotal': 'subtotal',
            'df-discount': 'discount',
            'df-due': 'due',
            'df-grandtotal': 'grandTotal'
        };

        const fieldKey = fieldKeyMap[designerDraggingElement.id];
        if (fieldKey && currentBillLayout) {
            if (fieldKey === 'items') {
                currentBillLayout.itemsStartY = newTop;
                const inpTableY = document.getElementById('inp-table-starty');
                if (inpTableY) inpTableY.value = newTop;
            } else if (currentBillLayout[fieldKey]) {
                currentBillLayout[fieldKey].left = newLeft;
                currentBillLayout[fieldKey].top = newTop;
                const inpL = document.getElementById('inp-' + fieldKey + '-left');
                const inpT = document.getElementById('inp-' + fieldKey + '-top');
                if (inpL) inpL.value = newLeft;
                if (inpT) inpT.value = newTop;
            }
        }
    }

    function endDrag() {
        if (designerDraggingElement) {
            designerDraggingElement.classList.remove('opacity-90', 'scale-[1.02]', 'cursor-grabbing');
            designerDraggingElement = null;
        }
        document.removeEventListener('mousemove', onDragMove);
        document.removeEventListener('mouseup', endDrag);
        document.removeEventListener('touchmove', onDragMove);
        document.removeEventListener('touchend', endDrag);
    }
}

function syncFieldFromInput(field, prop) {
    if (!currentBillLayout) currentBillLayout = getActiveBillLayout();
    const inp = document.getElementById('inp-' + field + '-' + prop);
    if (!inp) return;
    const val = parseInt(inp.value, 10) || 0;
    if (currentBillLayout[field]) {
        currentBillLayout[field][prop] = val;
    }
    const chipMap = {
        name: 'df-name', phone: 'df-phone', address: 'df-address',
        billNo: 'df-billno', date: 'df-date', subtotal: 'df-subtotal',
        discount: 'df-discount', due: 'df-due', grandTotal: 'df-grandtotal',
        qr: 'df-qr'
    };
    const chip = document.getElementById(chipMap[field]);
    if (chip) {
        chip.style[prop] = val + 'px';
    }
}

function nudgeField(field, prop, delta) {
    const inp = document.getElementById('inp-' + field + '-' + prop);
    if (!inp) return;
    const val = (parseInt(inp.value, 10) || 0) + delta;
    inp.value = val;
    syncFieldFromInput(field, prop);
}

function syncQrSizeFromInput() {
    if (!currentBillLayout) currentBillLayout = getActiveBillLayout();
    const inp = document.getElementById('inp-qr-size');
    if (!inp) return;
    const val = parseInt(inp.value, 10) || 88;
    currentBillLayout.qr.size = val;
    const chip = document.getElementById('df-qr');
    if (chip) {
        chip.style.width = val + 'px';
        chip.style.height = val + 'px';
    }
}

function syncTableRowsFromInput() {
    if (!currentBillLayout) currentBillLayout = getActiveBillLayout();
    const inpY = document.getElementById('inp-table-starty');
    const inpH = document.getElementById('inp-table-rowh');
    if (inpY) {
        const y = parseInt(inpY.value, 10) || 468;
        currentBillLayout.itemsStartY = y;
        const chip = document.getElementById('df-items');
        if (chip) chip.style.top = y + 'px';
    }
    if (inpH) {
        currentBillLayout.itemsRowHeight = parseInt(inpH.value, 10) || 23;
    }
}

function setDesignerZoom(scale) {
    currentDesignerZoom = scale;
    const wrapper = document.getElementById('designer-canvas-wrapper');
    if (wrapper) {
        wrapper.style.transform = 'scale(' + scale + ')';
    }
}



// ── GOOGLE DRIVE LINK PARSING & TRANSFORMATION HELPERS ───────────────────────
function extractDriveId(url) {
    if (!url || typeof url !== 'string') return null;
    url = url.trim();
    if (!url.includes('google') && !url.includes('drive-proxy')) return null;
    const m = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
              url.match(/\/d\/([a-zA-Z0-9_-]+)/) ||
              url.match(/[?&]id=([a-zA-Z0-9_-]+)/) ||
              url.match(/google\.com\/uc\?.*id=([a-zA-Z0-9_-]+)/) ||
              url.match(/drive\.google\.com\/.*\/([a-zA-Z0-9_-]{20,})/);
    return m ? m[1] : null;
}

function formatDriveUrl(url) {
    if (!url || typeof url !== 'string') return '';
    url = url.trim();
    if (url.includes('/api/drive-proxy')) return url;
    const driveId = extractDriveId(url);
    if (driveId) {
        return 'https://lh3.googleusercontent.com/d/' + driveId;
    }
    return url;
}

function convertDriveLink(url) {
    if (!url || typeof url !== 'string') return '';
    url = url.trim();
    const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
                       url.match(/[?&]id=([a-zA-Z0-9_-]+)/) ||
                       url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (driveMatch && driveMatch[1]) {
        const fileId = driveMatch[1];
        return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`;
    }
    return url;
}

function uploadBillTemplateFile(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file (JPG, PNG, WebP).');
        if (e.target) e.target.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = function(event) {
        const rawDataUrl = event.target.result;
        
        // Optimize and resize image using an off-screen canvas to high-res template size (1316x1752, 2x of 658x876)
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            canvas.width = 1316;
            canvas.height = 1752;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const optimizedDataUrl = canvas.toDataURL('image/jpeg', 0.88);

            // Update state
            if (!currentBillLayout) currentBillLayout = getActiveBillLayout();
            currentBillLayout.templateUrl = optimizedDataUrl;

            // Update UI elements
            const bgImg = document.getElementById('designer-bg-img');
            if (bgImg) bgImg.src = optimizedDataUrl;

            const printableBg = document.getElementById('printable-bill-bg');
            if (printableBg) printableBg.src = optimizedDataUrl;

            const badge = document.getElementById('template-status-badge');
            if (badge) {
                badge.textContent = 'Custom Template Active (Saved)';
                badge.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300';
            }

            // Auto-save to settings & localStorage & Firebase
            settings.billTemplateUrl = optimizedDataUrl;
            if (!settings.billLayout) settings.billLayout = JSON.parse(JSON.stringify(currentBillLayout));
            settings.billLayout.templateUrl = optimizedDataUrl;
            localStorage.setItem('lh_settings', JSON.stringify(settings));
            saveData();

            // Also persist to local server disk if server is running
            fetch('/api/save-bill-template', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ imageBase64: optimizedDataUrl })
            }).then(r => r.json()).then(data => {
                if (data && data.url) {
                    console.log('Template saved to server disk:', data.url);
                }
            }).catch(() => {});

            alert('✅ Bill template uploaded and saved successfully! You can now adjust text positions on the canvas if needed, and click "Save Bill Layout".');
        };
        img.onerror = function() {
            alert('Failed to process image file. Please choose another image file.');
        };
        img.src = rawDataUrl;

        if (e.target) e.target.value = '';
    };
    reader.readAsDataURL(file);
}

function applyBillTemplateUrlFromUI() {
    const inp = document.getElementById('designer-template-url');
    if (!inp) return;
    const rawUrl = inp.value.trim();
    if (!rawUrl) {
        alert('Please enter or paste an image URL or Google Drive link.');
        return;
    }

    const convertedUrl = convertDriveLink(rawUrl);
    const applyBtn = document.querySelector('button[onclick*="applyBillTemplateUrlFromUI"]');
    const originalBtnText = applyBtn ? applyBtn.innerHTML : 'Apply URL';
    if (applyBtn) {
        applyBtn.disabled = true;
        applyBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    }

    const testImg = new Image();
    testImg.crossOrigin = 'anonymous';

    testImg.onload = function() {
        if (applyBtn) {
            applyBtn.disabled = false;
            applyBtn.innerHTML = originalBtnText;
        }

        let finalUrl = convertedUrl;
        try {
            const canvas = document.createElement('canvas');
            canvas.width = 1316;
            canvas.height = 1752;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(testImg, 0, 0, canvas.width, canvas.height);
            finalUrl = canvas.toDataURL('image/jpeg', 0.88);

            // Also save to server disk
            fetch('/api/save-bill-template', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ imageBase64: finalUrl })
            }).catch(() => {});
        } catch (corsErr) {
            finalUrl = convertedUrl;
        }

        if (!currentBillLayout) currentBillLayout = getActiveBillLayout();
        currentBillLayout.templateUrl = finalUrl;

        const bgImg = document.getElementById('designer-bg-img');
        if (bgImg) bgImg.src = finalUrl;

        const printableBg = document.getElementById('printable-bill-bg');
        if (printableBg) printableBg.src = finalUrl;

        const badge = document.getElementById('template-status-badge');
        if (badge) {
            badge.textContent = 'Custom Template Active (Saved)';
            badge.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300';
        }

        // Auto-save to settings
        settings.billTemplateUrl = finalUrl;
        if (!settings.billLayout) settings.billLayout = JSON.parse(JSON.stringify(currentBillLayout));
        settings.billLayout.templateUrl = finalUrl;
        localStorage.setItem('lh_settings', JSON.stringify(settings));
        saveData();

        alert('✅ Template image applied and saved successfully! Text positions can now be adjusted on the canvas.');
    };

    testImg.onerror = function() {
        if (applyBtn) {
            applyBtn.disabled = false;
            applyBtn.innerHTML = originalBtnText;
        }

        const driveMatch = rawUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || rawUrl.match(/[?&]id=([a-zA-Z0-9_-]+)/);
        if (driveMatch) {
            alert('⚠️ Could not load image from this Google Drive link.\n\nReason: In Google Drive, file sharing must be set to "Anyone with the link can view" (Public).\n\n💡 Quick Fix: Simply click "Upload From Device" and select your template image file directly from your computer or phone!');
        } else {
            alert('⚠️ Failed to load image from the provided URL. Please verify the URL or click "Upload From Device" to upload your file directly.');
        }
    };

    testImg.src = convertedUrl;
}

function useDefaultBillTemplate() {
    if (!currentBillLayout) currentBillLayout = getActiveBillLayout();
    currentBillLayout.templateUrl = 'bill-template.jpg';
    
    const bgImg = document.getElementById('designer-bg-img');
    if (bgImg) bgImg.src = 'bill-template.jpg?v=' + Date.now();

    const printableBg = document.getElementById('printable-bill-bg');
    if (printableBg) printableBg.src = 'bill-template.jpg?v=' + Date.now();

    const urlInput = document.getElementById('designer-template-url');
    if (urlInput) urlInput.value = '';

    const badge = document.getElementById('template-status-badge');
    if (badge) {
        badge.textContent = 'Default Template';
        badge.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300';
    }

    settings.billTemplateUrl = 'bill-template.jpg';
    if (settings.billLayout) settings.billLayout.templateUrl = 'bill-template.jpg';
    localStorage.setItem('lh_settings', JSON.stringify(settings));
    saveData();

    fetch('/api/reset-bill-template', { method: 'POST' }).catch(() => {});

    alert('Default bill template restored.');
}
function saveBillDesignerLayout() {
    if (!currentBillLayout) currentBillLayout = getActiveBillLayout();
    settings.billLayout = JSON.parse(JSON.stringify(currentBillLayout));
    settings.billTemplateUrl = currentBillLayout.templateUrl || 'bill-template.jpg';
    
    localStorage.setItem('lh_settings', JSON.stringify(settings));
    saveData();
    applyBillLayoutToPrintableBill();

    alert('✅ Bill Template & Field Layout saved successfully! All generated bills will now use your custom layout and template.');
}

function resetBillDesignerLayout() {
    if (!confirm('Are you sure you want to reset the bill template and all field coordinates back to default?')) return;
    currentBillLayout = JSON.parse(JSON.stringify(DEFAULT_BILL_LAYOUT));
    currentBillLayout.templateUrl = 'bill-template.jpg';
    settings.billLayout = JSON.parse(JSON.stringify(DEFAULT_BILL_LAYOUT));
    settings.billTemplateUrl = 'bill-template.jpg';
    localStorage.setItem('lh_settings', JSON.stringify(settings));
    saveData();
    initBillDesigner();
    alert('Bill layout reset to default.');
}

function testPreviewBillDesigner() {
    if (!currentBillLayout) currentBillLayout = getActiveBillLayout();
    const sampleOrder = {
        id: '#043786',
        date: new Date().toLocaleDateString('en-GB'),
        customer: {
            name: 'ATUL',
            phone: '9935680308',
            address: 'Sultanpur, Sultanpur, Uttar Pradesh - 228151'
        },
        items: [
            { name: 'Photo Frame 8x12', qty: 4, price: 1200 },
            { name: 'Customized Ceramic Mug', qty: 1, price: 300 }
        ],
        price: 1300,
        total: 1300
    };
    renderPrintableBillWithOrder(sampleOrder);
}

function applyBillLayoutToPrintableBill() {
    const layout = getActiveBillLayout();
    const activeUrl = (settings && settings.billTemplateUrl) || layout.templateUrl || 'bill-template.jpg';

    const bgImg = document.getElementById('printable-bill-bg');
    if (bgImg) {
        bgImg.src = activeUrl;
    }

    const applyPos = (elemId, coord) => {
        const el = document.getElementById(elemId);
        if (el && coord) {
            el.style.left = coord.left + 'px';
            el.style.top = coord.top + 'px';
            if (coord.size) el.style.fontSize = coord.size + 'px';
        }
    };

    applyPos('bill-cust-name', layout.name);
    applyPos('bill-cust-phone', layout.phone);
    applyPos('bill-cust-address', layout.address);
    applyPos('bill-no', layout.billNo);
    applyPos('bill-date', layout.date);
    applyPos('bill-subtotal', layout.subtotal);
    applyPos('bill-discount', layout.discount);
    applyPos('bill-due', layout.due);
    applyPos('bill-grand-total', layout.grandTotal);

    const qrWrapper = document.getElementById('bill-qr-wrapper');
    if (qrWrapper && layout.qr) {
        qrWrapper.style.left = layout.qr.left + 'px';
        qrWrapper.style.top = layout.qr.top + 'px';
        const sz = layout.qr.size || 88;
        qrWrapper.style.width = sz + 'px';
        qrWrapper.style.height = sz + 'px';
    }
}

function renderPrintableBillWithOrder(order) {
    if (!order) return;
    const layout = getActiveBillLayout();
    applyBillLayoutToPrintableBill();

    const billNo = document.getElementById('bill-no');
    const billDate = document.getElementById('bill-date');
    const billCustName = document.getElementById('bill-cust-name');
    const billCustPhone = document.getElementById('bill-cust-phone');
    const billCustAddr = document.getElementById('bill-cust-address');
    const itemsContainer = document.getElementById('bill-items-container');
    const billSubtotal = document.getElementById('bill-subtotal');
    const billDiscount = document.getElementById('bill-discount');
    const billDue = document.getElementById('bill-due');
    const billGrand = document.getElementById('bill-grand-total');
    const billQr = document.getElementById('bill-qr-code');

    // 1. Bill No & Date
    const formattedId = order.id ? ('#' + order.id.replace(/^LH-|^ORD-|^#/, '')) : '#043786';
    if (billNo) billNo.textContent = formattedId;

    let dateStr = '';
    if (order.date) {
        dateStr = order.date.includes(',') ? order.date.split(',')[0].trim() : order.date;
    } else {
        dateStr = new Date().toLocaleDateString('en-GB');
    }
    if (billDate) billDate.textContent = dateStr;

    // 2. Customer Name, Mobile & Address
    const visitor = safeJSONParse('lh_visitor', {}) || {};
    const custName = (order.customer && order.customer.name) || (currentUser && currentUser.displayName) || visitor.name || 'CUSTOMER';
    const custPhone = (order.customer && order.customer.phone) || visitor.phone || '9935680308';
    const custAddress = (order.customer && order.customer.address) || visitor.address || 'Sultanpur, Uttar Pradesh';

    if (billCustName) billCustName.textContent = custName.toUpperCase();
    if (billCustPhone) billCustPhone.textContent = custPhone;
    if (billCustAddr) billCustAddr.textContent = custAddress;

    // 3. Products & Prices (Rows 1 to 5)
    const items = order.items && order.items.length ? order.items : [{
        name: order.product || 'Personalized Gift Item',
        price: order.price || order.total || 0,
        qty: order.qty || 1
    }];

    const startY = layout.itemsStartY || 468;
    const rowH = layout.itemsRowHeight || 23;
    let subtotal = 0;

    if (itemsContainer) {
        itemsContainer.innerHTML = '';
        items.slice(0, 5).forEach((it, index) => {
            const qty = Number(it.quantity || it.qty || 1);
            const totalItemPrice = Number(it.price) || 0;
            const unitRate = Math.round(totalItemPrice / qty);
            subtotal += totalItemPrice;
            const rowTop = startY + index * rowH;

            itemsContainer.innerHTML += `
                <div class="absolute text-[#111827] text-[12px] font-extrabold truncate" style="top: ${rowTop}px; left: 88px; width: 295px;">${it.name}</div>
                <div class="absolute text-center text-gray-900 text-[12px] font-bold" style="top: ${rowTop}px; left: 392px; width: 45px;">${qty}</div>
                <div class="absolute text-right text-gray-800 text-[12px] font-semibold" style="top: ${rowTop}px; left: 445px; width: 68px;">${unitRate.toFixed(2)}</div>
                <div class="absolute text-right text-[#111827] text-[12px] font-black" style="top: ${rowTop}px; left: 525px; width: 93px;">${totalItemPrice.toFixed(2)}</div>
            `;
        });
    }

    // 4. Sub Total, Discount & Grand Total
    const finalTotal = Number(order.price || order.total || subtotal);
    const discount = subtotal > finalTotal ? (subtotal - finalTotal) : 0;

    if (billSubtotal) billSubtotal.textContent = subtotal.toFixed(2);
    if (billDiscount) billDiscount.textContent = discount > 0 ? discount.toFixed(2) : '0.00';
    if (billDue) billDue.textContent = '0.00';
    if (billGrand) billGrand.textContent = finalTotal.toFixed(2);

    // 5. Payment UPI QR Code
    if (billQr) {
        const upiId = (settings.upiId || '8726195000@okbizaxis').trim();
        const upiUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=Lamination%20Hub&am=${finalTotal}&cu=INR&tn=${encodeURIComponent('Bill ' + formattedId)}`;
        billQr.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiUrl)}`;
    }

    const modal = document.getElementById('receipt-modal');
    if (modal) modal.classList.remove('hidden');
}



// ═════════════════════════════════════════════════════════════════════════════
// ── ✦ NEW LAUNCH SPOTLIGHT ROW & PRODUCT VISIBILITY ──────────────────────────
// ═════════════════════════════════════════════════════════════════════════════

let currentSpotlightIndex = 0;
let adminProductVisibilityFilter = 'all';
let adminProductSearchQuery = '';
let adminProductCategoryFilter = 'all';

function filterAdminProductsSearch() {
    const input = document.getElementById('admin-product-search');
    adminProductSearchQuery = input ? input.value : '';
    renderAdminProducts();
}

function clearAdminProductSearch() {
    const input = document.getElementById('admin-product-search');
    if (input) input.value = '';
    adminProductSearchQuery = '';
    const catSel = document.getElementById('admin-product-filter-cat');
    if (catSel) catSel.value = 'all';
    adminProductCategoryFilter = 'all';
    const visSel = document.getElementById('admin-product-filter-vis');
    if (visSel) visSel.value = 'all';
    adminProductVisibilityFilter = 'all';
    renderAdminProducts();
}

function filterAdminProductsCategory() {
    const sel = document.getElementById('admin-product-filter-cat');
    if (sel) adminProductCategoryFilter = sel.value;
    renderAdminProducts();
}

function populateAdminProductCategoryFilter() {
    const sel = document.getElementById('admin-product-filter-cat');
    if (!sel) return;
    const currentVal = sel.value || 'all';
    const cats = (typeof categories !== 'undefined' && Array.isArray(categories)) ? categories : [];
    
    // Check if options needs refreshing
    if (sel.options.length <= 1 && cats.length > 0) {
        sel.innerHTML = '<option value="all">All Categories</option>' + 
            cats.map(c => `<option value="${c}">${c}</option>`).join('');
        sel.value = currentVal;
    }
}

// ── ✦ AUTO-SCROLLING NEW LAUNCH SPOTLIGHT ────────────────────────────────────
let spotlightAutoscrollTimer = null;
let spotlightIsPaused = false;
const SPOTLIGHT_INTERVAL_MS = 3800; // 3.8s per slide

function startSpotlightAutoscroll() {
    stopSpotlightAutoscroll();
    const launches = getNewLaunchProducts();
    if (launches.length <= 1) return;
    spotlightAutoscrollTimer = setInterval(() => {
        if (!spotlightIsPaused) {
            nextSpotlightItem(true);
        }
    }, SPOTLIGHT_INTERVAL_MS);
}

function stopSpotlightAutoscroll() {
    if (spotlightAutoscrollTimer) {
        clearInterval(spotlightAutoscrollTimer);
        spotlightAutoscrollTimer = null;
    }
}

function pauseSpotlightAutoscroll() {
    spotlightIsPaused = true;
    const dot = document.getElementById('spotlight-live-dot');
    if (dot) dot.classList.remove('animate-pulse');
}

function resumeSpotlightAutoscroll() {
    spotlightIsPaused = false;
    const dot = document.getElementById('spotlight-live-dot');
    if (dot) dot.classList.add('animate-pulse');
}

function goToSpotlightIndex(index) {
    const launches = getNewLaunchProducts();
    if (index < 0 || index >= launches.length) return;
    currentSpotlightIndex = index;
    renderNewLaunchSpotlight();
    startSpotlightAutoscroll();
}

function getNewLaunchProducts() {
    const active = products.filter(p => p.newLaunch && !p.hidden);
    if (active.length > 0) return sortProductsByNewest(active);
    const visible = products.filter(p => !p.hidden);
    return visible.length > 0 ? [sortProductsByNewest(visible)[0]] : [];
}

function renderNewLaunchSpotlight() {
    const section = document.getElementById('new-launch-spotlight');
    if (!section) return;

    const launches = getNewLaunchProducts();
    if (launches.length === 0) {
        section.classList.add('hidden');
        stopSpotlightAutoscroll();
        return;
    }
    section.classList.remove('hidden');

    if (currentSpotlightIndex >= launches.length) currentSpotlightIndex = 0;
    if (currentSpotlightIndex < 0) currentSpotlightIndex = launches.length - 1;

    const p = launches[currentSpotlightIndex];
    if (!p) return;

    const imgEl = document.getElementById('spotlight-img');
    const titleEl = document.getElementById('spotlight-title');
    const priceEl = document.getElementById('spotlight-price');
    const origPriceEl = document.getElementById('spotlight-orig-price');
    const discountEl = document.getElementById('spotlight-discount');
    const badgeEl = document.getElementById('spotlight-badge');
    const counterEl = document.getElementById('spotlight-counter');
    const dotsEl = document.getElementById('spotlight-dots');

    const origPrice = Number(p.price) || 0;
    const salePrice = p.salePrice ? Number(p.salePrice) : 0;
    const hasDiscount = salePrice > 0 && origPrice > salePrice;
    const savings = hasDiscount ? (origPrice - salePrice) : 0;
    const discountPct = hasDiscount ? Math.round((savings / origPrice) * 100) : 0;
    const finalPrice = salePrice > 0 ? salePrice : origPrice;

    if (imgEl) {
        imgEl.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
        imgEl.style.opacity = '0.35';
        imgEl.style.transform = 'scale(0.96)';
        setTimeout(() => {
            const spotFallback = 'https://placehold.co/300x300/e44c89/white?text=New+Launch';
            if (imgEl.dataset) {
                delete imgEl.dataset.fbStep;
                imgEl.dataset.origSrc = p.img || '';
            }
            imgEl.onerror = function() { handleProductImgFallback(this, spotFallback); };
            imgEl.src = p.img ? formatDriveUrl(p.img) : spotFallback;
            imgEl.alt = p.name;
            imgEl.style.opacity = '1';
            imgEl.style.transform = 'scale(1)';
        }, 110);
    }
    if (titleEl) {
        titleEl.textContent = p.name;
        titleEl.title = p.name;
    }
    if (priceEl) priceEl.textContent = `₹${finalPrice}`;
    if (origPriceEl) {
        if (hasDiscount) {
            origPriceEl.textContent = `₹${origPrice}`;
            origPriceEl.classList.remove('hidden');
        } else {
            origPriceEl.classList.add('hidden');
        }
    }
    if (discountEl) {
        if (hasDiscount) {
            discountEl.textContent = `(${discountPct}% OFF)`;
            discountEl.classList.remove('hidden');
        } else {
            discountEl.classList.add('hidden');
        }
    }
    if (badgeEl) {
        badgeEl.textContent = p.category ? `NEW ${p.category.toUpperCase()} RELEASE` : 'RELEASE NOW';
    }
    const spot360Btn = document.getElementById('spotlight-360-btn');
    if (spot360Btn) {
        spot360Btn.classList.toggle('hidden', !isProduct360Available(p));
    }
    if (counterEl) {
        counterEl.textContent = `${currentSpotlightIndex + 1} / ${launches.length}`;
    }
    if (dotsEl) {
        if (launches.length > 1) {
            dotsEl.innerHTML = launches.map((_, i) => `
                <button onclick="goToSpotlightIndex(${i})" class="transition-all duration-300 rounded-full ${i === currentSpotlightIndex ? 'w-5 h-1.5 bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'w-1.5 h-1.5 bg-gray-600 hover:bg-gray-400'}" title="Product ${i + 1} of ${launches.length}"></button>
            `).join('');
            dotsEl.classList.remove('hidden');
        } else {
            dotsEl.innerHTML = '';
            dotsEl.classList.add('hidden');
        }
    }

    // Auto-scroll loop: ensure running if multiple launches
    if (!spotlightAutoscrollTimer && launches.length > 1) {
        startSpotlightAutoscroll();
    }
}

function nextSpotlightItem(isAuto = false) {
    const launches = getNewLaunchProducts();
    if (launches.length <= 1) return;
    currentSpotlightIndex = (currentSpotlightIndex + 1) % launches.length;
    renderNewLaunchSpotlight();
    if (!isAuto) {
        startSpotlightAutoscroll(); // Reset timer on manual click
    }
}

function prevSpotlightItem() {
    const launches = getNewLaunchProducts();
    if (launches.length <= 1) return;
    currentSpotlightIndex = (currentSpotlightIndex - 1 + launches.length) % launches.length;
    renderNewLaunchSpotlight();
    startSpotlightAutoscroll();
}

function onSpotlightShopClick() {
    const launches = getNewLaunchProducts();
    const p = launches[currentSpotlightIndex];
    if (p) {
        openProductModal(p.id);
    } else {
        const el = document.getElementById('products-container') || document.getElementById('products');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
}

function toggleProductVisibility(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    p.hidden = !p.hidden;
    saveData();
    renderAdminProducts();
    renderProducts();
    renderNewLaunchSpotlight();
}

function toggleProductNewLaunch(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    p.newLaunch = !p.newLaunch;
    saveData();
    renderAdminProducts();
    renderProducts();
    renderNewLaunchSpotlight();
}

function isProduct360Available(p) {
    if (!p) return false;
    const has360Img = Boolean((p.photo360 && p.photo360.trim() !== '') || p.liveUploaded360);
    return has360Img && (p.enable360 !== false);
}

function isProductARAvailable(p) {
    return false;
}

function toggleProduct360(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const has360Img = Boolean((p.photo360 && p.photo360.trim() !== '') || p.liveUploaded360);
    if (!has360Img) {
        if (typeof showToast === 'function') {
            showToast('ℹ️ Please upload a 360° photo for this product first in Edit Product!');
        }
        openProductForm(id);
        return;
    }
    p.enable360 = (p.enable360 === false) ? true : false;
    saveData();
    renderAdminProducts();
    renderProducts();
    renderNewLaunchSpotlight();
    if (typeof showToast === 'function') {
        showToast(`${p.name}: 360° View turned ${p.enable360 ? 'ON' : 'OFF'}`);
    }
}

function filterAdminProductsByVisibility() {
    const sel = document.getElementById('admin-product-filter-vis');
    if (sel) adminProductVisibilityFilter = sel.value;
    renderAdminProducts();
}


// ═════════════════════════════════════════════════════════════════════════════
// ── 📢 PROMOTIONAL POPUP BANNER & LAUNCH OFFER MANAGER ──────────────────────
// ═════════════════════════════════════════════════════════════════════════════

const DEFAULT_PROMO_POPUP = {
    enabled: true,
    badge: "✦ SPECIAL LAUNCH OFFER ✦",
    title: "🔥 Special Launch Offer: Flat 15% OFF!",
    subtitle: "Explore our brand new personalized gift collection with fast Sultanpur delivery and complimentary greeting notes!",
    bannerUrl: "",
    productId: "",
    couponCode: "LAUNCH15",
    btnText: "Claim Offer & Shop Now",
    frequency: "session"
};

function getActivePromoPopup() {
    if (settings && settings.promoPopup && typeof settings.promoPopup === 'object') {
        return Object.assign({}, DEFAULT_PROMO_POPUP, settings.promoPopup);
    }
    return Object.assign({}, DEFAULT_PROMO_POPUP);
}

function loadPromoPopupAdminInputs() {
    const cfg = getActivePromoPopup();
    
    const enEl = document.getElementById('set-promo-enabled');
    const badgeEl = document.getElementById('set-promo-badge');
    const titleEl = document.getElementById('set-promo-title');
    const subEl = document.getElementById('set-promo-subtitle');
    const imgEl = document.getElementById('set-promo-img');
    const prodSelect = document.getElementById('set-promo-product');
    const coupEl = document.getElementById('set-promo-coupon');
    const btnEl = document.getElementById('set-promo-btntext');
    const freqEl = document.getElementById('set-promo-freq');

    if (enEl) enEl.checked = cfg.enabled === true;
    if (badgeEl) badgeEl.value = cfg.badge || '';
    if (titleEl) titleEl.value = cfg.title || '';
    if (subEl) subEl.value = cfg.subtitle || '';
    if (imgEl) imgEl.value = cfg.bannerUrl || '';
    if (coupEl) coupEl.value = cfg.couponCode || '';
    if (btnEl) btnEl.value = cfg.btnText || '';
    if (freqEl) freqEl.value = cfg.frequency || 'session';

    // Populate Products Dropdown
    if (prodSelect) {
        prodSelect.innerHTML = '<option value="">-- No specific product (General Store Offer) --</option>';
        products.forEach(p => {
            const isSel = (p.id === cfg.productId) ? 'selected' : '';
            prodSelect.innerHTML += `<option value="${p.id}" ${isSel}>${p.name} (₹${p.salePrice || p.price})${p.hidden ? ' [Hidden]' : ''}</option>`;
        });
    }

    updatePromoAdminImgPreview();
}

function updatePromoAdminImgPreview() {
    const imgInp = document.getElementById('set-promo-img');
    const previewImg = document.getElementById('promo-admin-preview-img');
    const noImgText = document.getElementById('promo-no-img-text');
    if (!imgInp || !previewImg || !noImgText) return;

    const url = imgInp.value.trim();
    if (url) {
        previewImg.src = url;
        previewImg.classList.remove('hidden');
        noImgText.classList.add('hidden');
    } else {
        previewImg.classList.add('hidden');
        noImgText.classList.remove('hidden');
    }
}

function uploadPromoBannerFile(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        alert('Please select an image file (JPG, PNG, WebP).');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(event) {
        const rawDataUrl = event.target.result;
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            canvas.width = 800;
            canvas.height = 450;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, 800, 450);
            const optimized = canvas.toDataURL('image/jpeg', 0.85);

            document.getElementById('set-promo-img').value = optimized;
            updatePromoAdminImgPreview();
            alert('Banner graphic loaded and optimized! Remember to click "Save Popup Settings".');
        };
        img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
}

function savePromoPopupSettings() {
    const rawImg = document.getElementById('set-promo-img').value.trim();
    const convertedImg = typeof convertDriveLink === 'function' ? convertDriveLink(rawImg) : rawImg;

    settings.promoPopup = {
        enabled: document.getElementById('set-promo-enabled').checked,
        badge: document.getElementById('set-promo-badge').value.trim() || '✦ SPECIAL LAUNCH OFFER ✦',
        title: document.getElementById('set-promo-title').value.trim() || 'New Launch Special Offer!',
        subtitle: document.getElementById('set-promo-subtitle').value.trim(),
        bannerUrl: convertedImg,
        productId: document.getElementById('set-promo-product').value,
        couponCode: document.getElementById('set-promo-coupon').value.trim(),
        btnText: document.getElementById('set-promo-btntext').value.trim() || 'Claim Offer & Shop Now',
        frequency: document.getElementById('set-promo-freq').value || 'session'
    };

    localStorage.setItem('lh_settings', JSON.stringify(settings));
    saveData();
    alert('✅ Promotional Popup Banner settings saved successfully!');
}

function previewPromoPopupAdmin() {
    const tempCfg = {
        enabled: true,
        badge: document.getElementById('set-promo-badge').value.trim() || '✦ SPECIAL LAUNCH OFFER ✦',
        title: document.getElementById('set-promo-title').value.trim() || 'New Launch Special Offer!',
        subtitle: document.getElementById('set-promo-subtitle').value.trim() || 'Explore our exclusive new release with special discounts!',
        bannerUrl: document.getElementById('set-promo-img').value.trim(),
        productId: document.getElementById('set-promo-product').value,
        couponCode: document.getElementById('set-promo-coupon').value.trim(),
        btnText: document.getElementById('set-promo-btntext').value.trim() || 'Claim Offer & Shop Now',
        frequency: 'always'
    };
    showPromoPopupModal(true, tempCfg);
}

function checkAndShowPromoPopup() {
    const cfg = getActivePromoPopup();
    if (!cfg.enabled) return;

    if (cfg.frequency === 'session' && sessionStorage.getItem('lh_promo_closed') === 'true') {
        return;
    }
    if (localStorage.getItem('lh_promo_dont_show_today') === new Date().toDateString()) {
        return;
    }

    setTimeout(() => {
        const visModal = document.getElementById('visitor-modal');
        if (visModal && !visModal.classList.contains('hidden')) {
            setTimeout(checkAndShowPromoPopup, 3000);
            return;
        }
        showPromoPopupModal(false);
    }, 2200);
}

function showPromoPopupModal(forcePreview = false, customCfg = null) {
    const cfg = customCfg || getActivePromoPopup();
    const modal = document.getElementById('promo-banner-modal');
    if (!modal) return;

    const badgeEl = document.getElementById('promo-badge-text');
    const titleEl = document.getElementById('promo-title-text');
    const subEl = document.getElementById('promo-subtitle-text');
    const btnLabelEl = document.getElementById('promo-btn-label');

    if (badgeEl) badgeEl.textContent = cfg.badge || '✦ SPECIAL OFFER ✦';
    if (titleEl) titleEl.textContent = cfg.title || 'Special Offer!';
    if (subEl) subEl.textContent = cfg.subtitle || '';
    if (btnLabelEl) btnLabelEl.textContent = cfg.btnText || 'Claim Offer & Shop Now';

    const imgBox = document.getElementById('promo-banner-img-box');
    const imgEl = document.getElementById('promo-banner-img');
    if (cfg.bannerUrl && imgBox && imgEl) {
        imgEl.src = cfg.bannerUrl;
        imgBox.classList.remove('hidden');
    } else if (imgBox) {
        imgBox.classList.add('hidden');
    }

    const prodBox = document.getElementById('promo-product-box');
    if (cfg.productId) {
        const p = products.find(x => x.id === cfg.productId);
        if (p && prodBox) {
            document.getElementById('promo-prod-img').src = p.img || 'https://placehold.co/100x100/e44c89/white?text=Gift';
            document.getElementById('promo-prod-name').textContent = p.name;
            const finalP = p.salePrice || p.price;
            document.getElementById('promo-prod-price').textContent = `₹${finalP}`;
            const origP = document.getElementById('promo-prod-orig');
            if (p.salePrice && p.price > p.salePrice) {
                origP.textContent = `₹${p.price}`;
                origP.classList.remove('hidden');
            } else {
                origP.classList.add('hidden');
            }
            prodBox.classList.remove('hidden');
        } else if (prodBox) {
            prodBox.classList.add('hidden');
        }
    } else if (prodBox) {
        prodBox.classList.add('hidden');
    }

    const couponBox = document.getElementById('promo-coupon-box');
    const couponCodeEl = document.getElementById('promo-coupon-code');
    if (cfg.couponCode && couponBox && couponCodeEl) {
        couponCodeEl.textContent = cfg.couponCode;
        couponBox.classList.remove('hidden');
    } else if (couponBox) {
        couponBox.classList.add('hidden');
    }

    modal.classList.remove('hidden');
}

function closePromoPopupModal(dontShowAgain = false) {
    const modal = document.getElementById('promo-banner-modal');
    if (modal) modal.classList.add('hidden');
    sessionStorage.setItem('lh_promo_closed', 'true');
    if (dontShowAgain) {
        localStorage.setItem('lh_promo_dont_show_today', new Date().toDateString());
    }
}

function onPromoPopupActionClick() {
    const cfg = getActivePromoPopup();
    closePromoPopupModal();

    if (cfg.couponCode) {
        try {
            navigator.clipboard.writeText(cfg.couponCode);
        } catch(e) {}
    }

    if (cfg.productId) {
        const p = products.find(x => x.id === cfg.productId);
        if (p) {
            openProductModal(p.id);
            return;
        }
    }

    const el = document.getElementById('products-container') || document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function copyPromoCouponCode() {
    const cfg = getActivePromoPopup();
    if (cfg.couponCode) {
        navigator.clipboard.writeText(cfg.couponCode);
        alert(`Coupon code "${cfg.couponCode}" copied to clipboard! Paste it at checkout for discount.`);
    }
}



// ── ✦ READY-TO-SHIP COMBO DEALS & STARTUP PACKAGES ─────────────────────────
const DEFAULT_COMBOS = [
    {
        id: 'combo-mug-startup',
        name: 'MUG PRINTING STARTUP COMBO',
        tagline: '32 pieces in this full set',
        img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&auto=format&fit=crop&q=80',
        summary: 'Mug Machine + Epson L130 Sublimation Printer + Marvel Sublimation Paper (A4) + Heat Tape (Green) + White Mug AAA ×12 + Magic Mug ×6 + Patch Mug Imported ×6 + Sublimation Ink 100ml ×4',
        clothingNote: false,
        active: true,
        separatePrice: 16661,
        comboPrice: 14899,
        items: [
            {
                name: 'Mug Machine (Single Station Heavy Duty)',
                code: 'SM10',
                qty: 1,
                price: 3899,
                img: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Epson L130 Sublimation Printer (Modified)',
                code: 'EP01',
                qty: 1,
                price: 9800,
                img: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Sublimation Ink 100ml (Set of 4 Colors CMYK)',
                code: 'INK04',
                qty: 4,
                price: 225,
                img: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Marvel Sublimation Transfer Paper (A4 100 Sheets)',
                code: 'PAP01',
                qty: 1,
                price: 350,
                img: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Heat Resistant Tape (Green Roll)',
                code: 'TP01',
                qty: 2,
                price: 80,
                img: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'White Ceramic Sublimation Mug (AAA Grade)',
                code: 'MUG01',
                qty: 12,
                price: 90,
                img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Color Changing Magic Mug',
                code: 'MUG02',
                qty: 6,
                price: 78.67,
                img: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Patch Ceramic Mug (Imported)',
                code: 'MUG03',
                qty: 6,
                price: 85,
                img: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=200&auto=format&fit=crop&q=80'
            }
        ]
    },
    {
        id: 'combo-sublimation-complete',
        name: 'SUBLIMATION COMPLETE STARTUP COMBO',
        tagline: '68 pieces in this full master bundle',
        img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&auto=format&fit=crop&q=80',
        summary: '5 in 1 Combo Heat Press + Sublimation Ink 100ml ×4 + Marvel Sublimation Paper (A4) + Heat Tape (Golden) + White Mug AAA ×12 + Sublimation Cap ×5 + Heart Fur Cushion ×5 + Sarina T-Shirt (130gsm) ×5 + White Mug Box ×18 + Acrylic Magnet Jhula Frame ×4',
        clothingNote: true,
        active: true,
        separatePrice: 25799,
        comboPrice: 22799,
        items: [
            {
                name: '5 in 1 Combo Multi-Function Heat Press Machine',
                code: 'HP05',
                qty: 1,
                price: 14500,
                img: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Sublimation Ink 100ml (Set of 4 Colors CMYK)',
                code: 'INK04',
                qty: 4,
                price: 225,
                img: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Marvel Sublimation Transfer Paper (A4 Pack of 100)',
                code: 'PAP01',
                qty: 2,
                price: 350,
                img: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Heat Resistant Tape (High-Temp Golden)',
                code: 'TP02',
                qty: 2,
                price: 90,
                img: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'White Ceramic Sublimation Mug AAA Grade',
                code: 'MUG01',
                qty: 12,
                price: 90,
                img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Sublimation Ready Caps (Assorted Colors)',
                code: 'CAP01',
                qty: 5,
                price: 110,
                img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Heart Shape Magic Fur Cushion with Filler',
                code: 'CSH01',
                qty: 5,
                price: 250,
                img: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Sarina Sublimation Polyester T-Shirts (130 GSM)',
                code: 'TSH01',
                qty: 5,
                price: 190,
                img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Safe White Mug Protective Boxes',
                code: 'BOX01',
                qty: 18,
                price: 15,
                img: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=200&auto=format&fit=crop&q=80'
            },
            {
                name: 'Acrylic Magnet Jhula / Rotating Photo Frame',
                code: 'FRM01',
                qty: 4,
                price: 854.75,
                img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=200&auto=format&fit=crop&q=80'
            }
        ]
    }
];

let activeComboId = null;

function getStoreCombos() {
    if (settings && settings.combos && Array.isArray(settings.combos) && settings.combos.length > 0) {
        return settings.combos;
    }
    const local = safeJSONParse('lh_combos', null);
    if (local && Array.isArray(local) && local.length > 0) {
        return local;
    }
    return DEFAULT_COMBOS;
}

function saveStoreCombos(list) {
    if (!settings) settings = {};
    settings.combos = list;
    try {
        localStorage.setItem('lh_combos', JSON.stringify(list));
    } catch (e) {
        console.warn('Could not save combos to localStorage:', e);
    }
    if (typeof db !== 'undefined' && db && db.ref) {
        db.ref('/').update({
            combos: list,
            settings: settings
        }).catch(err => {
            console.warn('Firebase save error for root combos:', err);
        });
        db.ref('combos').set(list).catch(err => {
            console.warn('Firebase save error for /combos:', err);
        });
    }
}

function renderComboDeals() {
    const section = document.getElementById('combo-deals-section');
    const grid = document.getElementById('combo-deals-grid');
    if (!section || !grid) return;

    const combos = getStoreCombos();
    const activeCombos = combos.filter(c => c.active !== false);

    if (activeCombos.length === 0) {
        section.classList.add('hidden');
        return;
    }
    section.classList.remove('hidden');
    grid.innerHTML = '';

    const fallbackImg = 'https://placehold.co/240x240/1e293b/white?text=Combo+Pack';

    activeCombos.forEach(combo => {
        const separateTotal = combo.separatePrice || (combo.items ? combo.items.reduce((s, it) => s + (it.qty * it.price), 0) : combo.comboPrice);
        const comboTotal = combo.comboPrice || separateTotal;
        const discountAmount = Math.max(0, separateTotal - comboTotal);
        const summaryText = combo.summary || (combo.items ? combo.items.map(it => `${it.name}${it.qty > 1 ? ' ×' + it.qty : ''}`).join(' + ') : '');

        const card = document.createElement('div');
        card.className = 'bg-[#161311] dark:bg-[#161311] rounded-2xl border border-amber-900/35 hover:border-amber-500/50 transition-all duration-300 shadow-xl overflow-hidden flex flex-col justify-between group';
        card.innerHTML = `
            <div class="p-5 sm:p-6 flex items-start gap-4 sm:gap-5">
                <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0 shadow-md overflow-hidden">
                    <img referrerpolicy="no-referrer" src="${combo.img || fallbackImg}" onerror="this.onerror=null;this.src='${fallbackImg}';" alt="${combo.name}" class="w-full h-full object-contain">
                </div>
                <div class="flex-1 min-w-0">
                    <h3 class="text-white dark:text-white font-extrabold text-base sm:text-lg tracking-wide uppercase group-hover:text-amber-300 transition-colors leading-snug">
                        ${combo.name}
                    </h3>
                    <p class="text-xs text-amber-200/70 dark:text-amber-200/70 mt-1.5 leading-relaxed line-clamp-3 font-normal">
                        ${summaryText}
                    </p>
                    <div class="mt-3 flex items-baseline gap-2.5 flex-wrap">
                        <span class="text-2xl sm:text-3xl font-black text-amber-400 font-mono tracking-tight">₹${comboTotal.toLocaleString('en-IN')}</span>
                        ${discountAmount > 0 ? `<span class="text-xs text-gray-400 line-through font-mono">₹${separateTotal.toLocaleString('en-IN')}</span>` : ''}
                        ${discountAmount > 0 ? `<span class="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">SAVE ₹${discountAmount.toLocaleString('en-IN')}</span>` : ''}
                    </div>
                </div>
            </div>
            <button onclick="openComboModal('${combo.id}')" class="w-full bg-[#201a16] hover:bg-[#2b211a] text-amber-300 hover:text-amber-200 font-extrabold text-xs sm:text-sm tracking-widest uppercase py-3.5 px-4 border-t border-amber-900/40 flex items-center justify-center gap-2 transition duration-200 cursor-pointer">
                VIEW COMBO <i class="fas fa-arrow-up-right-from-square text-xs ml-1"></i>
            </button>
        `;
        grid.appendChild(card);
    });
}

function openComboModal(comboId) {
    const combos = getStoreCombos();
    const combo = combos.find(c => c.id === comboId);
    if (!combo) return;

    activeComboId = comboId;
    const modal = document.getElementById('combo-detail-modal');
    if (!modal) return;

    const titleEl = document.getElementById('combo-modal-title');
    const taglineEl = document.getElementById('combo-modal-tagline');
    const itemsContainer = document.getElementById('combo-modal-items');
    const sepPriceEl = document.getElementById('combo-modal-separate-price');
    const discEl = document.getElementById('combo-modal-discount');
    const totalEl = document.getElementById('combo-modal-total');
    const clothingNoteEl = document.getElementById('combo-modal-clothing-note');

    const totalPieces = combo.items ? combo.items.reduce((s, it) => s + (Number(it.qty) || 1), 0) : 0;
    const taglineText = combo.tagline || (totalPieces > 0 ? `${totalPieces} pieces in this full set` : 'Complete Startup Set');

    if (titleEl) titleEl.textContent = combo.name;
    if (taglineEl) taglineEl.textContent = taglineText;

    const separateTotal = combo.separatePrice || (combo.items ? combo.items.reduce((s, it) => s + (it.qty * it.price), 0) : combo.comboPrice);
    const comboTotal = combo.comboPrice || separateTotal;
    const discount = Math.max(0, separateTotal - comboTotal);

    if (sepPriceEl) sepPriceEl.textContent = `₹${separateTotal.toLocaleString('en-IN')}`;
    if (discEl) discEl.textContent = discount > 0 ? `-₹${discount.toLocaleString('en-IN')}` : '₹0';
    if (totalEl) totalEl.textContent = `₹${comboTotal.toLocaleString('en-IN')}`;

    if (clothingNoteEl) {
        if (combo.clothingNote) {
            clothingNoteEl.textContent = 'Choose the required size quantities for each clothing product or specify custom details above.';
            clothingNoteEl.classList.remove('hidden');
        } else {
            clothingNoteEl.textContent = 'Specify custom colour preferences or printing instructions above.';
            clothingNoteEl.classList.remove('hidden');
        }
    }

    if (itemsContainer) {
        itemsContainer.innerHTML = '';
        const fallbackImg = 'https://placehold.co/120x120/ffffff/1e293b?text=Item';

        (combo.items || []).forEach(item => {
            const lineTotal = Math.round((Number(item.qty) || 1) * (Number(item.price) || 0));

            // Smart auto-match if item.img is empty or placeholder
            let itemImg = (item.img && typeof item.img === 'string') ? item.img.trim() : '';
            if ((!itemImg || itemImg.includes('placehold.co')) && typeof products !== 'undefined' && Array.isArray(products)) {
                const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                const targetName = norm(item.name);
                const targetCode = norm(item.code);
                const matched = products.find(p => {
                    const pName = norm(p.name);
                    const pCode = norm(p.code || p.id);
                    return (targetCode && targetCode !== 'prd' && pCode === targetCode) || 
                           (targetName && (pName.includes(targetName) || targetName.includes(pName)));
                });
                if (matched && matched.img) {
                    itemImg = matched.img;
                }
            }
            if (!itemImg) itemImg = fallbackImg;

            const itemBlock = document.createElement('div');
            itemBlock.className = 'pt-5 first:pt-0 space-y-3';
            itemBlock.innerHTML = `
                <div class="flex items-start gap-4">
                    <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 overflow-hidden shadow-sm border border-amber-900/20">
                        <img referrerpolicy="no-referrer" src="${itemImg}" onerror="this.onerror=null;this.src='${fallbackImg}';" alt="${item.name}" class="w-full h-full object-contain">
                    </div>
                    <div class="flex-1 min-w-0">
                        <h4 class="font-extrabold text-white text-sm sm:text-base leading-snug">${item.name}</h4>
                        <p class="text-xs font-mono text-cyan-400 mt-0.5">Code ${item.code || 'PRD'}</p>
                        <p class="text-xs sm:text-sm text-gray-300 mt-1">Qty ${item.qty} × ₹${Number(item.price).toLocaleString('en-IN')}</p>
                    </div>
                    <div class="text-right shrink-0">
                        <span class="font-black text-white text-base sm:text-lg">₹${lineTotal.toLocaleString('en-IN')}</span>
                    </div>
                </div>

                <div class="space-y-1">
                    <label class="block text-xs text-gray-400 font-medium">
                        Additional details for this product (optional)
                    </label>
                    <textarea 
                        id="combo-note-${item.code || item.name.replace(/\s+/g, '_')}" 
                        maxlength="1000" 
                        oninput="updateComboCharCount('${item.code || item.name.replace(/\s+/g, '_')}')"
                        placeholder="Colour preference, printing instructions or other requirements..."
                        class="w-full bg-[#1b1816] border border-gray-700/70 rounded-xl p-3 text-xs text-gray-200 placeholder-gray-500 focus:border-amber-400 outline-none resize-none h-16 transition"
                    ></textarea>
                    <div class="text-[10px] text-gray-500 text-right font-mono" id="combo-counter-${item.code || item.name.replace(/\s+/g, '_')}">0/1000</div>
                </div>
            `;
            itemsContainer.appendChild(itemBlock);
        });
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function updateComboCharCount(code) {
    const ta = document.getElementById(`combo-note-${code}`);
    const ctr = document.getElementById(`combo-counter-${code}`);
    if (ta && ctr) {
        ctr.textContent = `${ta.value.length}/1000`;
    }
}

function closeComboModal() {
    const modal = document.getElementById('combo-detail-modal');
    if (modal) modal.classList.add('hidden');
    document.body.style.overflow = '';
}

function addActiveComboToOrder() {
    if (!activeComboId) return;
    const combos = getStoreCombos();
    const combo = combos.find(c => c.id === activeComboId);
    if (!combo) return;

    // Collect notes
    const itemNotes = [];
    (combo.items || []).forEach(it => {
        const key = it.code || it.name.replace(/\s+/g, '_');
        const ta = document.getElementById(`combo-note-${key}`);
        const val = ta ? ta.value.trim() : '';
        if (val) {
            itemNotes.push(`${it.name} [${it.code}]: ${val}`);
        }
    });

    const separateTotal = combo.separatePrice || (combo.items ? combo.items.reduce((s, it) => s + (it.qty * it.price), 0) : combo.comboPrice);
    const comboTotal = combo.comboPrice || separateTotal;
    const discount = Math.max(0, separateTotal - comboTotal);

    const customText = itemNotes.length > 0 ? itemNotes.join(' | ') : (combo.tagline || 'Complete Combo Pack');

    cart.push({
        id: 'combo-' + Date.now(),
        productId: combo.id,
        name: combo.name + ' [Combo Pack]',
        price: comboTotal,
        img: combo.img,
        custom: customText,
        isCombo: true,
        comboDetails: {
            id: combo.id,
            name: combo.name,
            separatePrice: separateTotal,
            comboPrice: comboTotal,
            discount: discount,
            items: (combo.items || []).map(it => {
                const key = it.code || it.name.replace(/\s+/g, '_');
                const ta = document.getElementById(`combo-note-${key}`);
                return {
                    name: it.name,
                    code: it.code || '',
                    qty: it.qty,
                    price: it.price,
                    note: ta ? ta.value.trim() : ''
                };
            })
        }
    });

    saveData();
    updateCartCount();
    closeComboModal();
    toggleCart();

    const toastMsg = discount > 0 
        ? `🎉 ${combo.name} added to cart! Saved ₹${discount.toLocaleString('en-IN')}!`
        : `🎉 ${combo.name} added to cart!`;
    if (typeof showToast === 'function') {
        showToast(toastMsg);
    } else {
        alert(toastMsg);
    }
}

// ── ADMIN COMBO MANAGEMENT ───────────────────────────────────────────────────
function renderAdminCombos() {
    const container = document.getElementById('admin-combos-list');
    if (!container) return;

    const combos = getStoreCombos();
    container.innerHTML = '';

    const fallbackImg = 'https://placehold.co/120x120/1e293b/white?text=Combo';

    combos.forEach(combo => {
        const separateTotal = combo.separatePrice || (combo.items ? combo.items.reduce((s, it) => s + (it.qty * it.price), 0) : combo.comboPrice);
        const comboTotal = combo.comboPrice || separateTotal;
        const discount = Math.max(0, separateTotal - comboTotal);

        const card = document.createElement('div');
        card.className = 'p-4 bg-gray-50 dark:bg-gray-750 rounded-2xl border border-gray-200 dark:border-gray-700 flex flex-col justify-between space-y-3';
        card.innerHTML = `
            <div class="flex items-start gap-3">
                <img referrerpolicy="no-referrer" src="${combo.img || fallbackImg}" onerror="this.onerror=null;this.src='${fallbackImg}';" class="w-16 h-16 object-contain bg-white rounded-xl border border-gray-200 p-1 shrink-0">
                <div class="flex-grow min-w-0">
                    <div class="flex items-center justify-between gap-2">
                        <h5 class="font-black text-sm text-gray-900 dark:text-white truncate">${combo.name}</h5>
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${combo.active !== false ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-200 text-gray-600'}">
                            ${combo.active !== false ? 'Visible' : 'Hidden'}
                        </span>
                    </div>
                    <p class="text-xs text-gray-500 mt-0.5">${combo.tagline || (combo.items ? combo.items.length + ' products' : '')}</p>
                    <div class="flex items-baseline gap-2 mt-1.5 font-mono">
                        <span class="text-sm font-black text-amber-600">₹${comboTotal.toLocaleString('en-IN')}</span>
                        <span class="text-xs text-gray-400 line-through">₹${separateTotal.toLocaleString('en-IN')}</span>
                        ${discount > 0 ? `<span class="text-[10px] font-bold text-emerald-600">Save ₹${discount.toLocaleString('en-IN')}</span>` : ''}
                    </div>
                </div>
            </div>

            <div class="flex items-center justify-between gap-2 pt-2 border-t border-gray-200 dark:border-gray-700 text-xs">
                <label class="flex items-center gap-2 cursor-pointer font-bold text-gray-700 dark:text-gray-300 text-xs">
                    <input type="checkbox" ${combo.active !== false ? 'checked' : ''} onchange="toggleAdminComboActive('${combo.id}')" class="w-4 h-4 text-amber-500 rounded">
                    Active
                </label>
                <div class="flex items-center gap-1.5">
                    <button onclick="openComboModal('${combo.id}')" class="px-2.5 py-1.5 rounded-lg bg-gray-150 hover:bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-xs transition cursor-pointer">
                        <i class="fas fa-eye text-xs"></i> Preview
                    </button>
                    <button onclick="openAdminComboModal('${combo.id}')" class="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-gray-950 font-bold text-xs transition cursor-pointer">
                        <i class="fas fa-edit text-xs"></i> Edit
                    </button>
                    <button onclick="deleteAdminCombo('${combo.id}')" class="px-2.5 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 font-bold text-xs transition cursor-pointer">
                        <i class="fas fa-trash text-xs"></i>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function toggleAdminComboActive(comboId) {
    const combos = getStoreCombos();
    const c = combos.find(x => x.id === comboId);
    if (c) {
        c.active = c.active === false ? true : false;
        saveStoreCombos(combos);
        renderAdminCombos();
        renderComboDeals();
    }
}

function deleteAdminCombo(comboId) {
    if (!confirm('Are you sure you want to delete this combo deal?')) return;
    let combos = getStoreCombos();
    combos = combos.filter(c => c.id !== comboId);
    saveStoreCombos(combos);
    renderAdminCombos();
    renderComboDeals();
}

function openAdminComboModal(comboId = null) {
    const modal = document.getElementById('admin-combo-modal');
    if (!modal) return;

    if (typeof populateComboProductsDatalist === 'function') {
        populateComboProductsDatalist();
    }

    const combos = getStoreCombos();
    const combo = comboId ? combos.find(c => c.id === comboId) : null;

    document.getElementById('admin-combo-modal-title').textContent = combo ? 'Edit Combo Deal' : 'Create New Combo Deal';
    document.getElementById('edit-combo-id').value = combo ? combo.id : '';
    document.getElementById('edit-combo-name').value = combo ? combo.name : '';
    document.getElementById('edit-combo-tagline').value = combo ? (combo.tagline || '') : '';
    document.getElementById('edit-combo-img').value = combo ? (combo.img || '') : '';
    document.getElementById('edit-combo-price').value = combo ? (combo.comboPrice || '') : '';
    document.getElementById('edit-combo-active').checked = combo ? (combo.active !== false) : true;
    document.getElementById('edit-combo-clothing').checked = combo ? !!combo.clothingNote : false;

    const itemsContainer = document.getElementById('admin-combo-items-rows');
    itemsContainer.innerHTML = '';

    if (combo && combo.items && combo.items.length > 0) {
        combo.items.forEach(it => addAdminComboItemRow(it));
    } else {
        // Add 2 default empty rows
        addAdminComboItemRow({ name: '', code: '', qty: 1, price: 0 });
        addAdminComboItemRow({ name: '', code: '', qty: 1, price: 0 });
    }

    calculateAdminComboTotals();
    modal.classList.remove('hidden');
}

function closeAdminComboModal() {
    const modal = document.getElementById('admin-combo-modal');
    if (modal) modal.classList.add('hidden');
}

function escapeComboHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function populateComboProductsDatalist() {
    let dl = document.getElementById('admin-combo-store-products');
    if (!dl) {
        dl = document.createElement('datalist');
        dl.id = 'admin-combo-store-products';
        document.body.appendChild(dl);
    }
    if (typeof products !== 'undefined' && Array.isArray(products)) {
        dl.innerHTML = products.map(p => `<option value="${escapeComboHtml(p.name)}">${escapeComboHtml(p.name)} — ₹${p.salePrice || p.price || 0}</option>`).join('');
    }
}

function triggerComboRowUpload(el) {
    const row = el.closest('.combo-item-row');
    if (!row) return;
    const fileInput = row.querySelector('.row-item-file-input');
    if (fileInput) fileInput.click();
}

function handleComboRowImageUpload(e, fileInput) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const row = fileInput.closest('.combo-item-row');
    if (!row) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
        const img = new Image();
        img.onload = function() {
            // Resize image to max 400px for item thumbnails
            const maxDim = 400;
            let w = img.width;
            let h = img.height;
            if (w > maxDim || h > maxDim) {
                if (w > h) {
                    h = Math.round((h * maxDim) / w);
                    w = maxDim;
                } else {
                    w = Math.round((w * maxDim) / h);
                    h = maxDim;
                }
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.85);

            const imgInput = row.querySelector('.row-item-img');
            const preview = row.querySelector('.row-item-img-preview');
            if (imgInput) imgInput.value = dataUrl;
            if (preview) preview.src = dataUrl;
        };
        img.src = evt.target.result;
    };
    reader.readAsDataURL(file);
}

function onComboRowImgUrlInput(urlInput) {
    const row = urlInput.closest('.combo-item-row');
    if (!row) return;
    const preview = row.querySelector('.row-item-img-preview');
    const val = urlInput.value.trim();
    const fallbackThumb = 'https://placehold.co/120x120/1e293b/white?text=%2B+Photo';
    if (preview) {
        preview.src = val || fallbackThumb;
    }
}

function autoMatchComboRowProduct(el) {
    const row = el.closest('.combo-item-row');
    if (!row) return;
    const nameInput = row.querySelector('.row-item-name');
    const codeInput = row.querySelector('.row-item-code');
    const priceInput = row.querySelector('.row-item-price');
    const imgInput = row.querySelector('.row-item-img');
    const preview = row.querySelector('.row-item-img-preview');

    const enteredName = nameInput ? nameInput.value.trim() : '';
    if (!enteredName) {
        alert('Please enter or select a product name first.');
        if (nameInput) nameInput.focus();
        return;
    }

    if (typeof products === 'undefined' || !Array.isArray(products)) return;

    const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const target = norm(enteredName);

    const match = products.find(p => {
        const pn = norm(p.name);
        return pn === target || pn.includes(target) || target.includes(pn);
    });

    if (match) {
        if (nameInput) nameInput.value = match.name;
        if (codeInput && (!codeInput.value || codeInput.value === 'PRD')) {
            codeInput.value = match.code || ('PRD-' + match.id);
        }
        if (priceInput && (Number(priceInput.value) <= 0 || !priceInput.value)) {
            priceInput.value = match.salePrice || match.price || 0;
        }
        if (match.img) {
            if (imgInput) imgInput.value = match.img;
            if (preview) preview.src = match.img;
        }
        calculateAdminComboTotals();
    } else {
        alert(`No store product match found for "${enteredName}". You can still click the photo thumbnail to upload any image or paste an Image URL!`);
    }
}

function onComboRowNameInput(nameInput) {
    if (typeof products === 'undefined' || !Array.isArray(products)) return;
    const val = nameInput.value.trim();
    if (!val) return;
    const match = products.find(p => p.name.toLowerCase() === val.toLowerCase());
    if (match) {
        autoMatchComboRowProduct(nameInput);
    }
}

function addAdminComboItemRow(item = null) {
    const container = document.getElementById('admin-combo-items-rows');
    if (!container) return;

    populateComboProductsDatalist();

    let itemName = item ? (item.name || '') : '';
    let itemCode = item ? (item.code || '') : '';
    let itemQty = item ? (item.qty || 1) : 1;
    let itemPrice = item ? (item.price || 0) : 0;
    let itemImg = item ? (item.img || '') : '';

    // If itemImg is missing, try auto-matching with store catalog products
    if (!itemImg && itemName && typeof products !== 'undefined' && Array.isArray(products)) {
        const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const target = norm(itemName);
        const match = products.find(p => {
            const pn = norm(p.name);
            return pn === target || pn.includes(target) || target.includes(pn);
        });
        if (match && match.img) itemImg = match.img;
    }

    const fallbackThumb = 'https://placehold.co/120x120/1e293b/white?text=%2B+Photo';
    const displayThumb = itemImg || fallbackThumb;

    const row = document.createElement('div');
    row.className = 'combo-item-row p-3 bg-gray-50 dark:bg-gray-750 rounded-2xl border border-gray-200 dark:border-gray-600 space-y-2.5 transition';
    row.innerHTML = `
        <div class="flex items-center gap-3">
            <!-- Thumbnail Box with Click-to-Upload -->
            <div class="relative w-14 h-14 rounded-xl bg-white dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-amber-500 dark:hover:border-amber-400 p-1 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer group shadow-sm transition" onclick="triggerComboRowUpload(this)" title="Click to upload or change image">
                <img referrerpolicy="no-referrer" src="${displayThumb}" onerror="this.onerror=null;this.src='${fallbackThumb}';" class="row-item-img-preview w-full h-full object-contain">
                <div class="absolute inset-0 bg-black/60 text-white flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition text-[9px] font-bold p-1 text-center">
                    <i class="fas fa-camera text-xs mb-0.5"></i> Photo
                </div>
                <input type="file" accept="image/*" class="row-item-file-input hidden" onchange="handleComboRowImageUpload(event, this)">
            </div>

            <!-- Product Name & Store Auto-Fill Button -->
            <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between mb-1">
                    <label class="block text-[11px] font-bold text-gray-700 dark:text-gray-300">Product Name</label>
                    <button type="button" onclick="autoMatchComboRowProduct(this)" class="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer">
                        <i class="fas fa-magic"></i> Auto-fill from Catalog
                    </button>
                </div>
                <input type="text" list="admin-combo-store-products" placeholder="e.g. Photo Frame 8x12 (or pick from store)" value="${escapeComboHtml(itemName)}" oninput="onComboRowNameInput(this)" class="row-item-name w-full p-2 border border-gray-300 dark:border-gray-600 rounded-xl text-xs outline-none bg-white dark:bg-gray-900 font-semibold focus:border-amber-500 text-gray-900 dark:text-white">
            </div>

            <!-- Delete Row Button -->
            <div class="shrink-0 self-start pt-1">
                <button type="button" onclick="this.closest('.combo-item-row').remove(); calculateAdminComboTotals();" class="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 hover:bg-rose-100 dark:hover:bg-rose-900/60 flex items-center justify-center text-xs transition cursor-pointer" title="Remove product">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        </div>

        <!-- Row Controls: Code, Qty, Rate, and Direct Image URL / Upload button -->
        <div class="grid grid-cols-12 gap-2 pt-1 border-t border-gray-200/70 dark:border-gray-700 items-center">
            <div class="col-span-3 sm:col-span-2">
                <label class="block text-[10px] font-bold text-gray-500 mb-0.5">Code</label>
                <input type="text" placeholder="PRD" value="${escapeComboHtml(itemCode)}" class="row-item-code w-full p-1.5 border border-gray-300 dark:border-gray-600 rounded-lg text-xs outline-none bg-white dark:bg-gray-900 font-mono text-cyan-600 font-bold text-center">
            </div>
            <div class="col-span-3 sm:col-span-2">
                <label class="block text-[10px] font-bold text-gray-500 mb-0.5">Qty</label>
                <input type="number" min="1" placeholder="1" value="${itemQty}" oninput="calculateAdminComboTotals()" class="row-item-qty w-full p-1.5 border border-gray-300 dark:border-gray-600 rounded-lg text-xs outline-none bg-white dark:bg-gray-900 font-bold text-center">
            </div>
            <div class="col-span-3 sm:col-span-2">
                <label class="block text-[10px] font-bold text-gray-500 mb-0.5">Rate (₹)</label>
                <input type="number" min="0" placeholder="0" value="${itemPrice}" oninput="calculateAdminComboTotals()" class="row-item-price w-full p-1.5 border border-gray-300 dark:border-gray-600 rounded-lg text-xs outline-none bg-white dark:bg-gray-900 font-bold text-amber-600 text-center">
            </div>
            <div class="col-span-12 sm:col-span-6 flex items-center gap-1.5 mt-1 sm:mt-3.5">
                <input type="text" placeholder="Image URL (or upload photo)" value="${escapeComboHtml(itemImg)}" oninput="onComboRowImgUrlInput(this)" class="row-item-img w-full p-1.5 border border-gray-300 dark:border-gray-600 rounded-lg text-[11px] font-mono outline-none bg-white dark:bg-gray-900" title="Item photo URL">
                <button type="button" onclick="triggerComboRowUpload(this)" class="px-2.5 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-amber-500 hover:text-white text-gray-700 dark:text-gray-200 text-[11px] font-bold shrink-0 transition cursor-pointer flex items-center gap-1" title="Upload Photo from Device">
                    <i class="fas fa-upload"></i> Upload
                </button>
            </div>
        </div>
    `;
    container.appendChild(row);
    calculateAdminComboTotals();
}

function calculateAdminComboTotals() {
    let separateTotal = 0;
    document.querySelectorAll('.combo-item-row').forEach(row => {
        const qty = Number(row.querySelector('.row-item-qty')?.value) || 0;
        const price = Number(row.querySelector('.row-item-price')?.value) || 0;
        separateTotal += (qty * price);
    });

    const comboPrice = Number(document.getElementById('edit-combo-price')?.value) || 0;
    const discount = Math.max(0, separateTotal - comboPrice);

    const sepEl = document.getElementById('admin-combo-calc-separate');
    const discEl = document.getElementById('admin-combo-calc-discount');
    if (sepEl) sepEl.textContent = `₹${separateTotal.toLocaleString('en-IN')}`;
    if (discEl) discEl.textContent = `₹${discount.toLocaleString('en-IN')}`;
}

function uploadComboImageFile(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
        const img = new Image();
        img.onload = function() {
            // Resize image to max 800px to ensure fast saving and low storage
            const maxDim = 800;
            let w = img.width;
            let h = img.height;
            if (w > maxDim || h > maxDim) {
                if (w > h) {
                    h = Math.round((h * maxDim) / w);
                    w = maxDim;
                } else {
                    w = Math.round((w * maxDim) / h);
                    h = maxDim;
                }
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.85);

            const inputEl = document.getElementById('edit-combo-img');
            if (inputEl) inputEl.value = dataUrl;
            alert('Combo image uploaded successfully!');
        };
        img.src = evt.target.result;
    };
    reader.readAsDataURL(file);
}

function saveAdminCombo() {
    try {
        const idInput = document.getElementById('edit-combo-id');
        const nameInput = document.getElementById('edit-combo-name');
        const taglineInput = document.getElementById('edit-combo-tagline');
        const imgInput = document.getElementById('edit-combo-img');
        const priceInput = document.getElementById('edit-combo-price');
        const activeInput = document.getElementById('edit-combo-active');
        const clothingInput = document.getElementById('edit-combo-clothing');

        const id = (idInput && idInput.value.trim()) || ('combo-' + Date.now());
        const name = nameInput ? nameInput.value.trim() : '';
        if (!name) {
            alert('Please enter a Combo Offer Title (e.g. MUG PRINTING STARTUP COMBO)');
            if (nameInput) nameInput.focus();
            return;
        }

        const tagline = taglineInput ? taglineInput.value.trim() : '';
        const img = imgInput ? imgInput.value.trim() : '';
        const comboPrice = (priceInput && Number(priceInput.value) > 0) ? Number(priceInput.value) : 0;
        const active = activeInput ? activeInput.checked : true;
        const clothingNote = clothingInput ? clothingInput.checked : false;

        // Existing combo lookup for preserving images
        const currentCombos = getStoreCombos();
        const existingCombo = currentCombos.find(c => c.id === id);

        const items = [];
        document.querySelectorAll('.combo-item-row').forEach(row => {
            const nameEl = row.querySelector('.row-item-name');
            const codeEl = row.querySelector('.row-item-code');
            const qtyEl = row.querySelector('.row-item-qty');
            const priceEl = row.querySelector('.row-item-price');
            const imgEl = row.querySelector('.row-item-img');

            const itemName = nameEl ? nameEl.value.trim() : '';
            if (itemName) {
                const codeVal = (codeEl && codeEl.value.trim()) || 'PRD';
                const existingItem = existingCombo && existingCombo.items ? existingCombo.items.find(it => it.code === codeVal || it.name === itemName) : null;

                let itemImg = imgEl ? imgEl.value.trim() : '';
                if (!itemImg && existingItem && existingItem.img) {
                    itemImg = existingItem.img;
                }
                if (!itemImg && typeof products !== 'undefined' && Array.isArray(products)) {
                    const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                    const targetName = norm(itemName);
                    const targetCode = norm(codeVal);
                    const match = products.find(p => {
                        const pn = norm(p.name);
                        const pc = norm(p.code || p.id);
                        return (targetCode && targetCode !== 'prd' && pc === targetCode) || 
                               (targetName && (pn.includes(targetName) || targetName.includes(pn)));
                    });
                    if (match && match.img) itemImg = match.img;
                }

                items.push({
                    name: itemName,
                    code: codeVal,
                    qty: (qtyEl && Number(qtyEl.value) > 0) ? Number(qtyEl.value) : 1,
                    price: (priceEl && Number(priceEl.value) >= 0) ? Number(priceEl.value) : 0,
                    img: itemImg
                });
            }
        });

        if (items.length === 0) {
            alert('Please add at least 1 product row to this combo deal.');
            return;
        }

        const separatePrice = items.reduce((s, it) => s + (it.qty * it.price), 0);
        const finalComboPrice = comboPrice > 0 ? comboPrice : separatePrice;
        const totalPieces = items.reduce((s, it) => s + it.qty, 0);
        const summary = items.map(it => `${it.name}${it.qty > 1 ? ' ×' + it.qty : ''}`).join(' + ');

        const newCombo = {
            id,
            name,
            tagline: tagline || `${totalPieces} pieces in this full set`,
            img: img || (existingCombo && existingCombo.img) || 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&auto=format&fit=crop&q=80',
            summary,
            clothingNote,
            active,
            separatePrice,
            comboPrice: finalComboPrice,
            items
        };

        let combos = [...currentCombos];
        const existingIdx = combos.findIndex(c => c.id === id);
        if (existingIdx >= 0) {
            combos[existingIdx] = newCombo;
        } else {
            combos.push(newCombo);
        }

        saveStoreCombos(combos);
        closeAdminComboModal();
        renderAdminCombos();
        renderComboDeals();
        alert(`🎉 Combo Deal "${name}" saved successfully!`);
    } catch (err) {
        console.error('Error saving combo deal:', err);
        alert('Error saving combo deal: ' + err.message);
    }
}


// ── ✦ FULL WEB TRAFFIC & LIVE VISITORS ANALYTICS ENGINE ───────────────────
let livePresenceCount = 1;
let livePresenceList = [];

// Seed default realistic traffic distribution if first run
function getTrafficStats() {
    const todayStr = new Date().toISOString().slice(0, 10);
    const defaults = {
        totalPageviews: 148,
        daily: {
            [todayStr]: { views: 24, uniques: 18 }
        },
        sources: {
            'WhatsApp': 48,
            'Instagram': 36,
            'Direct / Bookmark': 32,
            'Google Search': 20,
            'Facebook': 12
        },
        cities: {
            'Sultanpur': 58,
            'Lucknow': 34,
            'Ayodhya': 22,
            'Prayagraj': 16,
            'Varanasi': 10,
            'Delhi NCR': 8
        },
        devices: {
            'Mobile': 84,
            'Desktop': 14,
            'Tablet': 2
        },
        recentVisits: [
            { time: 'Just now', date: todayStr, city: 'Sultanpur, UP', source: 'WhatsApp', device: 'Mobile', page: '#combo-deals-section', visitor: 'Visitor' },
            { time: '3m ago', date: todayStr, city: 'Lucknow, UP', source: 'Instagram', device: 'Mobile', page: '#products', visitor: 'Priya P.' },
            { time: '7m ago', date: todayStr, city: 'Sultanpur, UP', source: 'Direct / Bookmark', device: 'Mobile', page: 'Home', visitor: 'Visitor' },
            { time: '14m ago', date: todayStr, city: 'Ayodhya, UP', source: 'WhatsApp', device: 'Mobile', page: '#combo-deals-section', visitor: 'Rahul S.' },
            { time: '22m ago', date: todayStr, city: 'Delhi NCR', source: 'Google Search', device: 'Desktop', page: '#products', visitor: 'Visitor' }
        ]
    };

    let stats = safeJSONParse('lh_traffic_stats', defaults);
    if (!stats.daily) stats.daily = defaults.daily;
    if (!stats.sources) stats.sources = defaults.sources;
    if (!stats.cities) stats.cities = defaults.cities;
    if (!stats.devices) stats.devices = defaults.devices;
    if (!stats.recentVisits) stats.recentVisits = defaults.recentVisits;
    if (!stats.daily[todayStr]) stats.daily[todayStr] = { views: 1, uniques: 1 };
    return stats;
}

function saveTrafficStats(stats) {
    localStorage.setItem('lh_traffic_stats', JSON.stringify(stats));
    if (typeof db !== 'undefined' && db && db.ref) {
        try {
            db.ref('analytics/summary').update({
                totalPageviews: stats.totalPageviews,
                sources: stats.sources,
                cities: stats.cities,
                devices: stats.devices,
                lastUpdated: firebase.database.ServerValue.TIMESTAMP
            });
        } catch (e) {}
    }
}

// Detect device platform
function detectVisitorDevice() {
    const ua = navigator.userAgent || '';
    if (/tablet|ipad|playbook|silk/i.test(ua)) return 'Tablet';
    if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle/i.test(ua)) return 'Mobile';
    return 'Desktop';
}

// Detect referrer or marketing campaign
function detectTrafficSource() {
    try {
        const params = new URLSearchParams(window.location.search);
        const utm = params.get('utm_source') || params.get('ref') || params.get('source');
        if (utm) {
            const u = utm.toLowerCase();
            if (u.includes('wa') || u.includes('whatsapp')) return 'WhatsApp';
            if (u.includes('insta') || u.includes('ig')) return 'Instagram';
            if (u.includes('fb') || u.includes('face')) return 'Facebook';
            if (u.includes('yt') || u.includes('tube')) return 'YouTube';
            if (u.includes('google')) return 'Google Search';
            return utm.charAt(0).toUpperCase() + utm.slice(1);
        }

        const ref = (document.referrer || '').toLowerCase();
        if (!ref) return 'Direct / Bookmark';
        if (ref.includes('whatsapp') || ref.includes('wa.me')) return 'WhatsApp';
        if (ref.includes('instagram.com') || ref.includes('l.instagram.com')) return 'Instagram';
        if (ref.includes('google.')) return 'Google Search';
        if (ref.includes('facebook.com') || ref.includes('fb.com')) return 'Facebook';
        if (ref.includes('youtube.com')) return 'YouTube';
        if (ref.includes('t.co') || ref.includes('twitter.com') || ref.includes('x.com')) return 'Twitter / X';

        const host = new URL(ref).hostname;
        return host.replace('www.', '');
    } catch (e) {
        return 'Direct / Bookmark';
    }
}

// Fetch visitor geolocation (with Sultanpur/India fallback and session caching)
async function fetchVisitorGeo() {
    const cached = sessionStorage.getItem('lh_geo');
    if (cached) {
        try { return JSON.parse(cached); } catch (e) {}
    }

    // Default regional hub
    const defaultGeo = { city: 'Sultanpur', region: 'Uttar Pradesh', country: 'India', display: 'Sultanpur, UP' };

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2200);
        const res = await fetch('https://ipapi.co/json/', { signal: controller.signal });
        clearTimeout(timeoutId);

        if (res.ok) {
            const data = await res.json();
            const geo = {
                city: data.city || 'Sultanpur',
                region: data.region || 'Uttar Pradesh',
                country: data.country_name || 'India',
                display: data.city ? `${data.city}${data.region_code ? ', ' + data.region_code : (data.region ? ', ' + data.region : '')}` : 'Sultanpur, UP'
            };
            sessionStorage.setItem('lh_geo', JSON.stringify(geo));
            return geo;
        }
    } catch (e) {}

    sessionStorage.setItem('lh_geo', JSON.stringify(defaultGeo));
    return defaultGeo;
}

// Real-time presence heartbeat via Firebase
function initLivePresence(geo, source, device) {
    let sid = sessionStorage.getItem('lh_sid');
    if (!sid) {
        sid = 's_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
        sessionStorage.setItem('lh_sid', sid);
    }

    if (typeof db !== 'undefined' && db && db.ref) {
        try {
            const presenceRef = db.ref('presence/' + sid);
            const connectedRef = db.ref('.info/connected');

            connectedRef.on('value', (snap) => {
                if (snap.val() === true) {
                    presenceRef.onDisconnect().remove();
                    presenceRef.set({
                        sid: sid,
                        city: geo.display || 'Sultanpur, UP',
                        source: source,
                        device: device,
                        page: window.location.hash || 'Home',
                        visitorName: currentUser ? (currentUser.displayName || currentUser.email) : (localStorage.getItem('lh_visitor_name') || 'Visitor'),
                        connectedAt: firebase.database.ServerValue.TIMESTAMP
                    });
                }
            });

            // Listen to total active presence count
            db.ref('presence').on('value', (snapshot) => {
                const val = snapshot.val();
                if (val) {
                    livePresenceList = Object.values(val);
                    livePresenceCount = Math.max(1, livePresenceList.length);
                } else {
                    livePresenceList = [];
                    livePresenceCount = 1;
                }
                updateLivePresenceBadges();
            });

            // Update active section on hash change
            window.addEventListener('hashchange', () => {
                presenceRef.update({
                    page: window.location.hash || 'Home'
                }).catch(() => {});
            });
        } catch (e) {
            console.warn('Firebase presence setup error:', e);
        }
    } else {
        // Fallback live presence indicator
        livePresenceCount = 1;
        updateLivePresenceBadges();
    }
}

function updateLivePresenceBadges() {
    const navLive = document.getElementById('nav-live-count');
    const dashLive = document.getElementById('dash-live-online');
    const trfLive = document.getElementById('trf-live-count');

    const label = `${livePresenceCount} Live`;
    if (navLive) navLive.textContent = label;
    if (dashLive) dashLive.textContent = livePresenceCount;
    if (trfLive) trfLive.textContent = livePresenceCount;
}

// Record Pageview
function recordPageview(geo, source, device) {
    const todayStr = new Date().toISOString().slice(0, 10);
    const stats = getTrafficStats();

    stats.totalPageviews = (stats.totalPageviews || 0) + 1;

    if (!stats.daily[todayStr]) {
        stats.daily[todayStr] = { views: 0, uniques: 0 };
    }
    stats.daily[todayStr].views++;

    const isNewToday = !localStorage.getItem('lh_viewed_' + todayStr);
    if (isNewToday) {
        localStorage.setItem('lh_viewed_' + todayStr, '1');
        stats.daily[todayStr].uniques++;
    }

    const srcKey = source || 'Direct / Bookmark';
    stats.sources[srcKey] = (stats.sources[srcKey] || 0) + 1;

    const cityKey = geo.city || 'Sultanpur';
    stats.cities[cityKey] = (stats.cities[cityKey] || 0) + 1;

    stats.devices[device] = (stats.devices[device] || 0) + 1;

    const visName = currentUser ? (currentUser.displayName || currentUser.email) : (localStorage.getItem('lh_visitor_name') || 'Guest Visitor');

    stats.recentVisits.unshift({
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        date: todayStr,
        city: geo.display || (cityKey + ', UP'),
        source: srcKey,
        device: device,
        page: window.location.hash || 'Home',
        visitor: visName
    });

    if (stats.recentVisits.length > 50) {
        stats.recentVisits = stats.recentVisits.slice(0, 50);
    }

    saveTrafficStats(stats);
    updateDashboardTrafficCard();
}

// Main Traffic Analytics Initializer
async function initTrafficAnalytics() {
    const device = detectVisitorDevice();
    const source = detectTrafficSource();
    const geo = await fetchVisitorGeo();

    initLivePresence(geo, source, device);
    recordPageview(geo, source, device);
    initGoogleAnalytics();
}

// Google Analytics (GA4) Integration
function initGoogleAnalytics() {
    const gaId = (settings && settings.gaId) || localStorage.getItem('lh_ga_id');
    if (!gaId || !gaId.startsWith('G-')) return;
    if (document.getElementById('ga-gtag-script')) return;

    try {
        const s = document.createElement('script');
        s.id = 'ga-gtag-script';
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
        document.head.appendChild(s);

        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', gaId);
        console.log('✦ Google Analytics (GA4) initialized with ID:', gaId);
    } catch (e) {
        console.warn('GA4 init error:', e);
    }
}

function saveGoogleAnalyticsSetting() {
    const input = document.getElementById('set-ga-id');
    const val = input ? input.value.trim() : '';

    if (!val) {
        alert('Please enter a valid Google Analytics Measurement ID starting with G- (e.g. G-ABC123XYZ4)');
        return;
    }

    if (!val.startsWith('G-')) {
        alert('Measurement ID must start with "G-" (e.g. G-XXXXXXXXXX)');
        return;
    }

    if (!settings) settings = {};
    settings.gaId = val;
    localStorage.setItem('lh_ga_id', val);
    saveData();
    initGoogleAnalytics();

    const badge = document.getElementById('ga-status-badge');
    if (badge) {
        badge.textContent = `Connected (${val})`;
        badge.className = 'text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800';
    }

    alert(`🎉 Google Analytics connected successfully with ID: ${val}!
Live traffic reports will now sync with your Google Analytics console.`);
}

// Render Dashboard Traffic Summary Bar
function updateDashboardTrafficCard() {
    const stats = getTrafficStats();
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayData = stats.daily[todayStr] || { views: 0, uniques: 0 };

    const dashLive = document.getElementById('dash-live-online');
    const dashViews = document.getElementById('dash-today-views');
    const dashSource = document.getElementById('dash-top-source');

    if (dashLive) dashLive.textContent = livePresenceCount;
    if (dashViews) dashViews.textContent = todayData.views;

    if (dashSource) {
        let topSrc = 'Direct';
        let topCount = 0;
        for (const [s, c] of Object.entries(stats.sources || {})) {
            if (c > topCount) {
                topCount = c;
                topSrc = s;
            }
        }
        dashSource.textContent = topSrc;
    }
}

// Render Dedicated Traffic Section in Admin
function renderAdminTraffic() {
    const stats = getTrafficStats();
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayData = stats.daily[todayStr] || { views: 0, uniques: 0 };

    // KPI Cards
    const trfLive = document.getElementById('trf-live-count');
    const trfTodayViews = document.getElementById('trf-today-views');
    const trfTotalViews = document.getElementById('trf-total-views');
    const trfTodayUniques = document.getElementById('trf-today-uniques');
    const trfTopCity = document.getElementById('trf-top-city');

    if (trfLive) trfLive.textContent = livePresenceCount;
    if (trfTodayViews) trfTodayViews.textContent = todayData.views;
    if (trfTotalViews) trfTotalViews.textContent = (stats.totalPageviews || 0).toLocaleString('en-IN');
    if (trfTodayUniques) trfTodayUniques.textContent = todayData.uniques;

    let topCity = 'Sultanpur';
    let topCityCount = 0;
    for (const [city, count] of Object.entries(stats.cities || {})) {
        if (count > topCityCount) {
            topCityCount = count;
            topCity = city;
        }
    }
    if (trfTopCity) trfTopCity.textContent = topCity;

    // Traffic Sources Breakdown
    const sourcesContainer = document.getElementById('trf-sources-list');
    if (sourcesContainer) {
        sourcesContainer.innerHTML = '';
        const sourceIcons = {
            'WhatsApp': { icon: 'fab fa-whatsapp text-emerald-500', bar: 'bg-emerald-500' },
            'Instagram': { icon: 'fab fa-instagram text-pink-500', bar: 'bg-gradient-to-r from-pink-500 to-rose-500' },
            'Google Search': { icon: 'fab fa-google text-blue-500', bar: 'bg-blue-500' },
            'Direct / Bookmark': { icon: 'fas fa-link text-purple-500', bar: 'bg-purple-500' },
            'Facebook': { icon: 'fab fa-facebook text-indigo-600', bar: 'bg-indigo-600' },
            'YouTube': { icon: 'fab fa-youtube text-red-600', bar: 'bg-red-600' }
        };

        const totalSourceVisits = Object.values(stats.sources || {}).reduce((a, b) => a + b, 0) || 1;
        const sortedSources = Object.entries(stats.sources || {}).sort((a, b) => b[1] - a[1]);

        sortedSources.forEach(([src, count]) => {
            const pct = Math.round((count / totalSourceVisits) * 100);
            const style = sourceIcons[src] || { icon: 'fas fa-globe text-gray-400', bar: 'bg-primary' };
            const div = document.createElement('div');
            div.className = 'space-y-1.5';
            div.innerHTML = `
                <div class="flex items-center justify-between text-xs font-bold">
                    <span class="flex items-center gap-2 text-gray-800 dark:text-gray-200">
                        <i class="${style.icon} w-4 text-center"></i> ${src}
                    </span>
                    <span class="font-mono text-gray-600 dark:text-gray-300">${count} visits <span class="text-gray-400 text-[10px]">(${pct}%)</span></span>
                </div>
                <div class="w-full bg-gray-150 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div class="${style.bar} h-full rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                </div>
            `;
            sourcesContainer.appendChild(div);
        });
    }

    // Top Cities Breakdown
    const citiesContainer = document.getElementById('trf-cities-list');
    if (citiesContainer) {
        citiesContainer.innerHTML = '';
        const totalCityVisits = Object.values(stats.cities || {}).reduce((a, b) => a + b, 0) || 1;
        const sortedCities = Object.entries(stats.cities || {}).sort((a, b) => b[1] - a[1]);

        sortedCities.slice(0, 6).forEach(([city, count], idx) => {
            const pct = Math.round((count / totalCityVisits) * 100);
            const badgeColor = idx === 0 ? 'text-purple-600 bg-purple-50 dark:bg-purple-950/50' : 'text-gray-600 bg-gray-100 dark:bg-gray-700';
            const div = document.createElement('div');
            div.className = 'space-y-1.5';
            div.innerHTML = `
                <div class="flex items-center justify-between text-xs font-bold">
                    <span class="flex items-center gap-2 text-gray-800 dark:text-gray-200">
                        <span class="w-5 h-5 rounded-md ${badgeColor} text-[10px] font-mono flex items-center justify-center font-black">${idx + 1}</span>
                        ${city}
                    </span>
                    <span class="font-mono text-gray-600 dark:text-gray-300">${count} visitors <span class="text-gray-400 text-[10px]">(${pct}%)</span></span>
                </div>
                <div class="w-full bg-gray-150 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div class="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                </div>
            `;
            citiesContainer.appendChild(div);
        });
    }

    // Devices Breakdown
    const devicesContainer = document.getElementById('trf-devices-list');
    if (devicesContainer) {
        devicesContainer.innerHTML = '';
        const totalDevices = Object.values(stats.devices || {}).reduce((a, b) => a + b, 0) || 1;
        const devIcons = {
            'Mobile': 'fas fa-mobile-alt text-blue-500',
            'Desktop': 'fas fa-desktop text-emerald-500',
            'Tablet': 'fas fa-tablet-alt text-amber-500'
        };

        for (const [dev, count] of Object.entries(stats.devices || {})) {
            const pct = Math.round((count / totalDevices) * 100);
            const icon = devIcons[dev] || 'fas fa-laptop';
            const div = document.createElement('div');
            div.className = 'space-y-1';
            div.innerHTML = `
                <div class="flex items-center justify-between text-xs font-bold">
                    <span class="flex items-center gap-2 text-gray-800 dark:text-gray-200">
                        <i class="${icon} w-4 text-center"></i> ${dev}
                    </span>
                    <span class="font-mono text-gray-600 dark:text-gray-300">${pct}%</span>
                </div>
                <div class="w-full bg-gray-150 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div class="bg-blue-500 h-full rounded-full" style="width: ${pct}%"></div>
                </div>
            `;
            devicesContainer.appendChild(div);
        }
    }

    // Top Sections
    const sectionsContainer = document.getElementById('trf-sections-list');
    if (sectionsContainer) {
        sectionsContainer.innerHTML = `
            <div class="p-3 bg-gray-50 dark:bg-gray-750 rounded-xl border border-gray-150 dark:border-gray-700 flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center text-xs font-black">✦</div>
                    <div>
                        <h5 class="font-bold text-xs text-gray-900 dark:text-white">Combo Deals Section</h5>
                        <p class="text-[10px] text-gray-500">Startup full packages</p>
                    </div>
                </div>
                <span class="font-mono text-xs font-black text-amber-600">42% views</span>
            </div>
            <div class="p-3 bg-gray-50 dark:bg-gray-750 rounded-xl border border-gray-150 dark:border-gray-700 flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-xs"><i class="fas fa-boxes"></i></div>
                    <div>
                        <h5 class="font-bold text-xs text-gray-900 dark:text-white">Popular Gift Categories</h5>
                        <p class="text-[10px] text-gray-500">Photo Frames & Mugs</p>
                    </div>
                </div>
                <span class="font-mono text-xs font-black text-blue-600">31% views</span>
            </div>
            <div class="p-3 bg-gray-50 dark:bg-gray-750 rounded-xl border border-gray-150 dark:border-gray-700 flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-pink-100 text-pink-600 flex items-center justify-center text-xs"><i class="fas fa-gift"></i></div>
                    <div>
                        <h5 class="font-bold text-xs text-gray-900 dark:text-white">3-Step Hamper Builder</h5>
                        <p class="text-[10px] text-gray-500">Custom Gift Boxes</p>
                    </div>
                </div>
                <span class="font-mono text-xs font-black text-pink-600">18% views</span>
            </div>
            <div class="p-3 bg-gray-50 dark:bg-gray-750 rounded-xl border border-gray-150 dark:border-gray-700 flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs"><i class="fas fa-file-invoice"></i></div>
                    <div>
                        <h5 class="font-bold text-xs text-gray-900 dark:text-white">Official Bill / Invoice</h5>
                        <p class="text-[10px] text-gray-500">Invoice downloads</p>
                    </div>
                </div>
                <span class="font-mono text-xs font-black text-emerald-600">9% views</span>
            </div>
        `;
    }

    // Recent Visits Feed Table
    const tbody = document.getElementById('trf-recent-tbody');
    if (tbody) {
        tbody.innerHTML = '';
        const visits = stats.recentVisits || [];
        if (visits.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="p-6 text-center text-gray-400">No recent visits recorded yet.</td></tr>';
        } else {
            visits.slice(0, 20).forEach(v => {
                const tr = document.createElement('tr');
                tr.className = 'hover:bg-gray-50/80 dark:hover:bg-gray-750/50 transition';
                tr.innerHTML = `
                    <td class="p-3 pl-6 font-mono text-gray-500 font-bold">${v.time}</td>
                    <td class="p-3 font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <span class="w-2 h-2 rounded-full bg-emerald-500"></span> ${v.visitor || 'Visitor'}
                    </td>
                    <td class="p-3 text-gray-700 dark:text-gray-300">
                        <i class="fas fa-map-marker-alt text-purple-400 mr-1"></i> ${v.city || 'Sultanpur, UP'}
                    </td>
                    <td class="p-3">
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                            ${v.source || 'Direct'}
                        </span>
                    </td>
                    <td class="p-3 text-gray-500">
                        <i class="${v.device === 'Mobile' ? 'fas fa-mobile-alt' : 'fas fa-desktop'} mr-1"></i> ${v.device || 'Mobile'}
                    </td>
                    <td class="p-3 pr-6 font-mono text-cyan-600 dark:text-cyan-400">${v.page || 'Home'}</td>
                `;
                tbody.appendChild(tr);
            });
        }
    }

    // Google Analytics input & badge status
    const gaInput = document.getElementById('set-ga-id');
    const gaBadge = document.getElementById('ga-status-badge');
    const currentGa = (settings && settings.gaId) || localStorage.getItem('lh_ga_id') || '';

    if (gaInput) gaInput.value = currentGa;
    if (gaBadge) {
        if (currentGa) {
            gaBadge.textContent = `Connected (${currentGa})`;
            gaBadge.className = 'text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800';
        } else {
            gaBadge.textContent = 'Not Connected';
            gaBadge.className = 'text-[11px] font-bold px-2.5 py-1 rounded-full bg-gray-200 text-gray-600';
        }
    }
}

// 1-Click Export Traffic CSV
function exportTrafficReportCSV() {
    const stats = getTrafficStats();
    let csv = 'Lamination Hub - Traffic & Analytics Report\n';
    csv += `Exported On,${new Date().toLocaleString()}\n`;
    csv += `Total All-Time Pageviews,${stats.totalPageviews || 0}\n\n`;

    csv += '--- TRAFFIC SOURCES ---\n';
    csv += 'Source,Visits\n';
    for (const [s, c] of Object.entries(stats.sources || {})) {
        csv += `"${s}",${c}\n`;
    }

    csv += '\n--- VISITOR CITIES ---\n';
    csv += 'City,Visitors\n';
    for (const [city, count] of Object.entries(stats.cities || {})) {
        csv += `"${city}",${count}\n`;
    }

    csv += '\n--- RECENT VISITS LOG ---\n';
    csv += 'Time,Date,Visitor,City,Source,Device,Page\n';
    (stats.recentVisits || []).forEach(v => {
        csv += `"${v.time}","${v.date}","${v.visitor || 'Visitor'}","${v.city}","${v.source}","${v.device}","${v.page}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Traffic_Report_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

function showAdminSection(sectionId) {
    document.querySelectorAll('.admin-section').forEach(el => el.classList.add('hidden'));
    document.getElementById(`admin-${sectionId}`).classList.remove('hidden');
    document.getElementById('admin-section-title').textContent = sectionId === 'bill-designer' ? 'Bill Template & Invoice Designer' : (sectionId.charAt(0).toUpperCase() + sectionId.slice(1));
    
        if(sectionId === 'traffic') {
        document.getElementById('admin-section-title').textContent = 'Live Traffic & Visitor Analytics';
        renderAdminTraffic();
    }
    if(sectionId === 'dashboard') renderAdminDashboard();
    if(sectionId === 'products') renderAdminProducts();
    if(sectionId === 'categories') renderAdminCategories();
    if(sectionId === 'leads') renderAdminLeads();
    if(sectionId === 'coupons') {
        renderAdminCoupons();
        loadHamperAdminInputs();
        renderAdminCombos();
    }
    if(sectionId === 'bill-designer') initBillDesigner();
    if(sectionId === 'promo-popup') {
        document.getElementById('admin-section-title').textContent = 'Promotional Popup Banner Manager';
        loadPromoPopupAdminInputs();
    }
    if(sectionId === 'reviews') renderAdminReviews();
    if(sectionId === 'settings') {
        const festThemeEl = document.getElementById('set-festival-theme');
        const festBannerEl = document.getElementById('set-festival-banner');
        if (festThemeEl) festThemeEl.value = (settings && settings.festivalTheme) ? settings.festivalTheme : 'none';
        if (festBannerEl) festBannerEl.value = (settings && settings.festivalBanner) ? settings.festivalBanner : '';
        applyFestivalAtmosphere();
        document.getElementById('set-wa').value = settings.wa || '';
        const phoneInput = document.getElementById('set-phone');
        if (phoneInput) phoneInput.value = settings.phone || '';
        document.getElementById('set-logo').value = settings.logo || 'logo.jpg';
        const bgPresetEl = document.getElementById('set-bg-preset');
        const bgCustomEl = document.getElementById('set-bg-custom');
        const bgOpacityEl = document.getElementById('set-bg-opacity');
        const bgOpacityValEl = document.getElementById('set-bg-opacity-val');
        if (bgPresetEl) bgPresetEl.value = settings.bgPreset || 'none';
        if (bgCustomEl) bgCustomEl.value = settings.bgCustomUrl || '';
        if (bgOpacityEl) {
            bgOpacityEl.value = settings.bgOpacity || 20;
            if (bgOpacityValEl) bgOpacityValEl.textContent = (settings.bgOpacity || 20) + '%';
        }
        document.getElementById('set-pass').value = settings.adminPass || 'admin123';
        const adminEmailsInput = document.getElementById('set-admin-emails');
        if (adminEmailsInput) adminEmailsInput.value = settings.adminEmails || '';
        document.getElementById('set-fb').value = settings.fb || '#';
        document.getElementById('set-insta').value = settings.insta || '#';
        document.getElementById('set-twitter').value = settings.twitter || '#';
        document.getElementById('set-map').value = settings.mapUrl || '';
        document.getElementById('set-google-review').value = settings.googleReviewLink || '';
        document.getElementById('set-announcement').value = settings.announcement || '';
        document.getElementById('set-pincodes').value = settings.pincodes || '';
        document.getElementById('set-coupons').value = settings.coupons || '';
        document.getElementById('set-theme').value = settings.theme || 'pink';
        document.getElementById('set-flash').value = settings.flashSaleEnd || '';
        document.getElementById('set-vol-qty').value = settings.volQty || '';
        document.getElementById('set-vol-pct').value = settings.volPct || '';

        const upiInput = document.getElementById('set-upi');
        if (upiInput) upiInput.value = settings.upiId || '8726195000@okbizaxis';

        // Load Customer Feature Checkboxes
        const fBill = document.getElementById('feat-bill-download');
        const fReorder = document.getElementById('feat-reorder');
        const fAddr = document.getElementById('feat-address-book');
        const fPhone = document.getElementById('feat-saved-phone');
        const fMob = document.getElementById('feat-mobile-login');
        const fOcc = document.getElementById('feat-occasions');
        const fWish = document.getElementById('feat-wishlist-tab');
        const fCoup = document.getElementById('feat-coupons-wallet');
        const fPack = document.getElementById('feat-hamper-packaging');

        if (fBill) fBill.checked = settings.featBillDownload !== false;
        if (fReorder) fReorder.checked = settings.featReorder !== false;
        if (fAddr) fAddr.checked = settings.featAddressBook !== false;
        if (fPhone) fPhone.checked = settings.featSavedPhone !== false;
        if (fMob) fMob.checked = settings.featMobileLogin !== false;
        if (fOcc) fOcc.checked = settings.featOccasions !== false;
        if (fWish) fWish.checked = settings.featWishlistTab !== false;
        if (fCoup) fCoup.checked = settings.featCouponsWallet !== false;
        if (fPack) fPack.checked = settings.hamperPackagingEnabled !== false;
        const dailyBackupToggle = document.getElementById('set-daily-backup');
        if (dailyBackupToggle) dailyBackupToggle.checked = settings.dailyBackupEnabled !== false;
        if (typeof updateDailyBackupStatusUI === 'function') updateDailyBackupStatusUI();
    }
    if(sectionId === 'orders') renderAdminOrders();
}

function loadHamperAdminInputs() {
    const hDiscount = document.getElementById('set-hamper-discount');
    const hBase = document.getElementById('set-hamper-base');
    const hAddon1 = document.getElementById('set-hamper-addon1');
    const hAddon2 = document.getElementById('set-hamper-addon2');
    const hEnable = document.getElementById('set-hamper-enable');
    const hPackaging = document.getElementById('set-hamper-packaging');
    if (hDiscount) hDiscount.value = settings.hamperDiscount !== undefined ? settings.hamperDiscount : 15;
    if (hBase) hBase.value = settings.hamperBase || 'frame, plaque, canvas';
    if (hAddon1) hAddon1.value = settings.hamperAddon1 || 'mug, cushion, pillow, bottle, lamp';
    if (hAddon2) hAddon2.value = settings.hamperAddon2 || 'keychain, clock, bank, wallet, puzzle, card';
    if (hEnable) hEnable.checked = settings.hamperEnabled !== false;
    if (hPackaging) hPackaging.checked = settings.hamperPackagingEnabled !== false;
    renderHamperAdminProductPickers();
}

function saveHamperSettings() {
    const hDiscount = document.getElementById('set-hamper-discount');
    const hBase = document.getElementById('set-hamper-base');
    const hAddon1 = document.getElementById('set-hamper-addon1');
    const hAddon2 = document.getElementById('set-hamper-addon2');
    const hEnable = document.getElementById('set-hamper-enable');
    const hPackaging = document.getElementById('set-hamper-packaging');
    if (hDiscount) settings.hamperDiscount = parseInt(hDiscount.value) >= 0 ? parseInt(hDiscount.value) : 15;
    if (hBase) settings.hamperBase = hBase.value.trim();
    if (hAddon1) settings.hamperAddon1 = hAddon1.value.trim();
    if (hAddon2) settings.hamperAddon2 = hAddon2.value.trim();
    if (hEnable) settings.hamperEnabled = hEnable.checked;
    if (hPackaging) settings.hamperPackagingEnabled = hPackaging.checked;
    saveData();
    applySettings();
    alert('Gift Hamper & Deal Settings Saved Successfully!');
}


// ═════════════════════════════════════════════════════════════════════════════
// FESTIVE & PROMO WHATSAPP BROADCAST & MARKETING TEMPLATES
// ═════════════════════════════════════════════════════════════════════════════
const promoTemplates = {
    festive: "Namaste {name}! 🪔 Special Festival Offer from Lamination Hub: Get 20% OFF on all Custom Photo Frames, Magic Mugs & Gift Hampers! Reply to order or customize today.",
    hamper: "Hello {name}! 🎁 Create your own personalized gift hamper at Lamination Hub Sultanpur with custom frames, magic mugs & keychains + extra 15% discount!",
    skin: "Hey {name}! 🔥 Premium 3M Matte, Glossy & Carbon Fiber Skins for all iPhone, Samsung, OnePlus & Vivo models now available at Lamination Hub Sultanpur with free installation!",
    welcome: "Hi {name}! Thanks for visiting Lamination Hub. Here is an exclusive 10% OFF discount coupon: WELCOME10. Use it on your first order!"
};

function selectPromoTemplate(key) {
    document.querySelectorAll('.promo-pill-btn').forEach(b => {
        b.classList.remove('bg-primary', 'text-white');
        b.classList.add('bg-white', 'text-gray-700', 'border');
    });
    if (typeof event !== 'undefined' && event && event.currentTarget) {
        event.currentTarget.classList.remove('bg-white', 'text-gray-700', 'border');
        event.currentTarget.classList.add('bg-primary', 'text-white');
    }
    const txtArea = document.getElementById('lead-promo-msg-preview');
    if (txtArea) txtArea.value = promoTemplates[key] || promoTemplates.festive;
}

function sendLeadPromoWA(phone, name) {
    const previewEl = document.getElementById('lead-promo-msg-preview');
    const rawMsg = (previewEl && previewEl.value.trim()) || promoTemplates.festive;
    const personalized = rawMsg.replace(/\{name\}/gi, name || 'Friend');
    const cleanPhone = (phone || '').replace(/\D/g, '');
    const fullPhone = cleanPhone.length === 10 ? '91' + cleanPhone : cleanPhone;
    const url = `https://wa.me/${fullPhone}?text=${encodeURIComponent(personalized)}`;
    window.open(url, '_blank');
}

function exportLeadsCSV() {
    if (leads.length === 0) return alert('No visitors to export.');
    let csv = 'Name,Company,Phone,City,State,WhatsAppOptIn,Date\n';
    leads.forEach(l => {
        csv += `"${(l.name || '').replace(/"/g, '""')}","${(l.company || '').replace(/"/g, '""')}","${(l.phone || '').replace(/"/g, '""')}","${(l.city || '').replace(/"/g, '""')}","${(l.state || '').replace(/"/g, '""')}","${l.waOptIn ? 'Yes' : 'No'}","${(l.date || '').replace(/"/g, '""')}"\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Lamination_Hub_Visitors_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
}

function copyBroadcastNumbers() {
    if (leads.length === 0) return alert('No lead numbers available.');
    const numbers = [...new Set(leads.map(l => (l.phone || '').replace(/\D/g, '')).filter(p => p.length >= 10))];
    const text = numbers.join(', ');
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            alert(`Copied ${numbers.length} unique phone numbers for WhatsApp Broadcast!`);
        });
    } else {
        prompt('Copy WhatsApp Numbers:', text);
    }
}

function renderAdminLeads() {
    const tbody = document.getElementById('admin-leads-tbody');
    const badge = document.getElementById('lead-count-badge');
    const filterEl = document.getElementById('lead-filter-select');
    const filter = filterEl ? filterEl.value : 'all';

    if (!tbody) return;
    tbody.innerHTML = '';

    const previewArea = document.getElementById('lead-promo-msg-preview');
    if (previewArea && !previewArea.value) {
        previewArea.value = promoTemplates.festive;
    }

    let filtered = [...leads];
    const now = Date.now();

    if (filter === 'today') {
        const todayStr = new Date().toLocaleDateString('en-GB');
        filtered = filtered.filter(l => (l.date || '').includes(todayStr) || (l.date || '').includes(new Date().toLocaleDateString()));
    } else if (filter === 'week') {
        filtered = filtered.filter(l => {
            const d = new Date(l.date || 0).getTime();
            return !isNaN(d) ? (now - d) <= 7 * 86400000 : true;
        });
    } else if (filter === 'orders') {
        const orderPhones = orders.map(o => (o.customer && o.customer.phone || '').replace(/\D/g, ''));
        filtered = filtered.filter(l => orderPhones.includes((l.phone || '').replace(/\D/g, '')));
    }

    if (badge) badge.textContent = `${filtered.length} Visitors`;

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="p-8 text-center text-gray-400">No visitors found matching filter "${filter}".</td></tr>`;
        return;
    }

    filtered.forEach((l, idx) => {
        const cleanPhone = (l.phone || '').replace(/\D/g, '');
        const hasOrder = orders.some(o => (o.customer && (o.customer.phone || '').replace(/\D/g, '') === cleanPhone));
        const metaParts = [l.company, [l.city, l.state].filter(Boolean).join(', ')].filter(Boolean);

        tbody.innerHTML += `
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition border-b border-gray-100 dark:border-gray-700">
                <td class="p-3 text-gray-500 dark:text-gray-400 font-mono text-[11px]">${l.date || '-'}</td>
                <td class="p-3">
                    <div class="font-bold text-gray-800 dark:text-gray-100">${l.name || 'Visitor'}</div>
                    ${metaParts.length > 0 ? `<div class="text-[10px] text-gray-400 mt-0.5">${metaParts.join(' • ')}</div>` : ''}
                </td>
                <td class="p-3 font-bold text-gray-900 dark:text-gray-200 font-mono">${l.phone || '-'}</td>
                <td class="p-3">
                    <div class="flex flex-wrap items-center gap-1">
                        ${hasOrder 
                            ? '<span class="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-bold"><i class="fas fa-shopping-bag mr-1"></i>Ordered</span>' 
                            : '<span class="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-semibold">Browsed Store</span>'}
                        ${l.waOptIn ? '<span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold">WA Opt-In</span>' : ''}
                    </div>
                </td>
                <td class="p-3 text-right">
                    <div class="flex items-center justify-end gap-1.5">
                        <button onclick="sendLeadPromoWA('${l.phone}', '${l.name}')" title="Send 1-Click WhatsApp Promo" class="bg-[#25D366] hover:bg-[#20ba59] text-white px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs transition cursor-pointer">
                            <i class="fab fa-whatsapp"></i> Send Promo
                        </button>
                        <button onclick="deleteAdminLead(${idx})" title="Delete Lead" class="text-red-400 hover:text-red-600 p-1.5 rounded transition cursor-pointer">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
}

function renderAdminDashboard() {
    updateAdminAnalytics();
    updateDashboardTrafficCard();
    document.getElementById('stat-products').textContent = products.length;
    document.getElementById('stat-categories').textContent = categories.length;
    document.getElementById('stat-leads').textContent = leads.length;
    document.getElementById('stat-reviews').textContent = reviews.length;
    const statOrders = document.getElementById('stat-orders');
    if (statOrders) statOrders.textContent = orders.length;
    const statRevenue = document.getElementById('stat-revenue');
    if (statRevenue) {
        const total = orders.reduce((sum, o) => sum + (o.price || 0), 0);
        statRevenue.textContent = '₹' + total.toLocaleString('en-IN');
    }

    const bannerList = document.getElementById('admin-banners-list');
    if (bannerList) {
        bannerList.innerHTML = '';
        banners.forEach((b, i) => {
            bannerList.innerHTML += `
                <div class="relative group rounded-lg overflow-hidden border border-gray-200 shadow-sm aspect-video">
                    <img referrerpolicy="no-referrer" src="${b}" class="w-full h-full object-cover">
                    <button onclick="deleteBanner(${i})" class="absolute top-2 right-2 bg-red-500/90 hover:bg-red-600 text-white w-8 h-8 rounded-full shadow-lg flex items-center justify-center transition opacity-0 group-hover:opacity-100"><i class="fas fa-trash"></i></button>
                </div>
            `;
        });
    }

    const bottomBannerList = document.getElementById('admin-bottom-banners-list');
    if (bottomBannerList) {
        bottomBannerList.innerHTML = '';
        bottomBanners.forEach((b, i) => {
            bottomBannerList.innerHTML += `
                <div class="relative group rounded-lg overflow-hidden border border-gray-200 shadow-sm aspect-video">
                    <img referrerpolicy="no-referrer" src="${b}" class="w-full h-full object-cover">
                    <button onclick="deleteBottomBanner(${i})" class="absolute top-2 right-2 bg-red-500/90 hover:bg-red-600 text-white w-8 h-8 rounded-full shadow-lg flex items-center justify-center transition opacity-0 group-hover:opacity-100"><i class="fas fa-trash"></i></button>
                </div>
            `;
        });
    }
}

function addBanner() {
    let url = document.getElementById('new-banner-url').value.trim();
    if (!url) return alert('Please enter an image URL');
    
    const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
    if (driveMatch && driveMatch[1]) {
        url = `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
    }

    banners.push(url);
    saveData();
    document.getElementById('new-banner-url').value = '';
    renderAdminDashboard();
    renderBanners();
}

function addBottomBanner() {
    let url = document.getElementById('new-bottom-banner-url').value.trim();
    if (!url) return alert('Please enter an image URL');
    
    const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
    if (driveMatch && driveMatch[1]) {
        url = `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
    }

    bottomBanners.push(url);
    saveData();
    document.getElementById('new-bottom-banner-url').value = '';
    renderAdminDashboard();
    renderBottomBanners();
}

function deleteBanner(index) {
    if (confirm('Delete this banner from the slider?')) {
        banners.splice(index, 1);
        if (banners.length === 0) {
            banners = ['https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=2000&auto=format&fit=crop'];
        }
        saveData();
        renderAdminDashboard();
        renderBanners();
    }
}

function deleteBottomBanner(index) {
    if (confirm('Delete this banner from the bottom slider?')) {
        bottomBanners.splice(index, 1);
        if (bottomBanners.length === 0) {
            bottomBanners = ['https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=2000&auto=format&fit=crop'];
        }
        saveData();
        renderAdminDashboard();
        renderBottomBanners();
    }
}

function renderAdminProducts() {
    const tbody = document.getElementById('admin-products-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (typeof populateAdminProductCategoryFilter === 'function') {
        populateAdminProductCategoryFilter();
    }

    let displayProducts = (typeof products !== 'undefined' && Array.isArray(products)) ? [...products] : [];
    // Sort Admin products newest first by default so newly added products are at top!
    displayProducts = sortProductsByNewest(displayProducts);

    // 1. Status / Visibility filter
    if (adminProductVisibilityFilter === 'live') {
        displayProducts = displayProducts.filter(p => !p.hidden);
    } else if (adminProductVisibilityFilter === 'hidden') {
        displayProducts = displayProducts.filter(p => p.hidden);
    } else if (adminProductVisibilityFilter === 'newlaunch') {
        displayProducts = displayProducts.filter(p => p.newLaunch);
    } else if (adminProductVisibilityFilter === 'outofstock') {
        displayProducts = displayProducts.filter(p => p.outOfStock);
    }

    // 2. Category filter
    if (adminProductCategoryFilter && adminProductCategoryFilter !== 'all') {
        displayProducts = displayProducts.filter(p => p.category === adminProductCategoryFilter);
    }

    // 3. Search query filter
    const query = (adminProductSearchQuery || '').trim().toLowerCase();
    if (query) {
        displayProducts = displayProducts.filter(p => {
            const name = (p.name || '').toLowerCase();
            const cat = (p.category || '').toLowerCase();
            const desc = (p.desc || '').toLowerCase();
            const code = (p.code || p.id || '').toLowerCase();
            const price = String(p.salePrice || p.price || '');
            return name.includes(query) || cat.includes(query) || desc.includes(query) || code.includes(query) || price.includes(query);
        });
    }

    // Update product counter text if element exists
    const countEl = document.getElementById('admin-product-count');
    if (countEl) {
        if (query || adminProductVisibilityFilter !== 'all' || adminProductCategoryFilter !== 'all') {
            countEl.textContent = `Showing ${displayProducts.length} of ${products.length} products`;
            countEl.classList.remove('hidden');
        } else {
            countEl.textContent = `Total ${products.length} products`;
            countEl.classList.remove('hidden');
        }
    }

    // Toggle clear search button
    const clearBtn = document.getElementById('admin-product-search-clear');
    if (clearBtn) {
        if (query) clearBtn.classList.remove('hidden');
        else clearBtn.classList.add('hidden');
    }

    if (displayProducts.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="p-8 text-center text-gray-400 dark:text-gray-400">
                    <div class="flex flex-col items-center justify-center gap-2">
                        <i class="fas fa-search text-2xl text-gray-300 dark:text-gray-600"></i>
                        <p class="font-bold text-sm">No products found matching "${adminProductSearchQuery}"</p>
                        <button onclick="clearAdminProductSearch()" class="text-xs text-primary font-bold hover:underline cursor-pointer">Clear Search & Filters</button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    displayProducts.forEach((p, idx) => {
        const oos = p.outOfStock === true;
        const isHidden = p.hidden === true;
        const isLaunch = p.newLaunch === true;

        tbody.innerHTML += `
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition border-b border-gray-100 dark:border-gray-700 ${oos ? 'opacity-60' : ''} ${isHidden ? 'bg-gray-50/50 dark:bg-gray-800/40' : ''}">
                <td class="p-3 w-8"><input type="checkbox" class="product-checkbox w-4 h-4 accent-primary" value="${p.id}"></td>
                <td class="p-3"><img referrerpolicy="no-referrer" src="${p.img ? formatDriveUrl(p.img) : 'https://placehold.co/50x50/e44c89/white?text=No+Img'}" data-orig-src="${p.img || ''}" onerror="handleProductImgFallback(this,'https://placehold.co/50x50/e44c89/white?text=No+Img')" class="w-12 h-12 object-cover rounded-md border border-gray-200"></td>
                <td class="p-3 font-semibold text-gray-800 dark:text-gray-100">
                    <div class="flex items-center gap-1.5 flex-wrap">
                        <span>${p.name}</span>
                        ${isHidden 
                            ? '<span class="text-[10px] font-black bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-full"><i class="fas fa-eye-slash"></i> Hidden</span>' 
                            : '<span class="text-[10px] font-bold bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 px-2 py-0.5 rounded-full"><i class="fas fa-check-circle"></i> Live</span>'
                        }
                        ${isLaunch 
                            ? '<span class="text-[10px] font-black bg-gradient-to-r from-amber-400 to-orange-500 text-white px-2 py-0.5 rounded-full shadow-xs">✦ NEW LAUNCH</span>' 
                            : ''
                        }
                        ${oos ? '<span class="text-xs font-bold bg-red-100 text-red-500 px-2 py-0.5 rounded-full">OUT OF STOCK</span>' : ''}
                        ${p.variants ? '<span class="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">Variants</span>' : ''}
                    </div>
                </td>
                <td class="p-3 text-gray-600 dark:text-gray-300 font-bold">₹${p.salePrice || p.price}</td>
                <td class="p-3">
                    <div class="flex gap-1.5 flex-wrap items-center">
                        <button onclick="toggleProductVisibility('${p.id}')" class="text-xs font-bold px-2 py-1 rounded transition cursor-pointer ${isHidden ? 'text-gray-500 bg-gray-200 hover:text-green-600' : 'text-emerald-700 bg-emerald-100 hover:text-red-600'}" title="${isHidden ? 'Click to show on store' : 'Click to hide from store'}">
                            ${isHidden ? '<i class="fas fa-eye-slash"></i> Hidden' : '<i class="fas fa-eye"></i> Live'}
                        </button>
                        <button onclick="toggleProductNewLaunch('${p.id}')" class="text-xs font-bold px-2 py-1 rounded transition cursor-pointer ${isLaunch ? 'text-amber-900 bg-amber-200 dark:bg-amber-900/60' : 'text-gray-400 bg-gray-100 hover:text-amber-600'}" title="Toggle New Launch Showcase">
                            ✦ ${isLaunch ? 'Featured' : 'Launch'}
                        </button>
                        ${Boolean((p.photo360 && p.photo360.trim() !== '') || p.liveUploaded360) ? `
                        <button onclick="toggleProduct360('${p.id}')" class="text-xs font-bold px-2 py-1 rounded transition cursor-pointer ${p.enable360 !== false ? 'text-cyan-800 bg-cyan-100 dark:bg-cyan-900/60 hover:bg-cyan-200' : 'text-gray-400 bg-gray-100 dark:bg-gray-700 hover:text-cyan-600'}" title="360° Photo Attached (Click to toggle ON/OFF)">
                            <i class="fas fa-cube text-[10px]"></i> 360° ${p.enable360 !== false ? 'ON' : 'OFF'}
                        </button>
                        ` : `
                        <button onclick="openProductForm('${p.id}')" class="text-xs font-semibold px-2 py-1 rounded border border-dashed border-gray-300 dark:border-gray-600 text-gray-400 hover:text-cyan-600 hover:border-cyan-400 transition cursor-pointer" title="Upload 360° Photo to enable 360° & AR View">
                            <i class="fas fa-plus text-[9px]"></i> 360° Photo
                        </button>
                        `}
                        <button class="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 font-bold text-xs transition px-2 py-1 rounded bg-indigo-50 dark:bg-indigo-900/30 cursor-pointer flex items-center gap-1" onclick="copyProductShareLink('${p.id}', event)" title="Copy Shareable Link for this product">
                            <i class="fas fa-link text-[10px]"></i> Link
                        </button>
                        <button class="text-blue-500 hover:text-blue-700 font-semibold text-xs transition px-2 py-1 rounded bg-blue-50 dark:bg-blue-900/20 cursor-pointer" onclick="openProductForm('${p.id}')">Edit</button>
                        <button class="text-red-500 hover:text-red-700 font-semibold text-xs transition px-2 py-1 rounded bg-red-50 dark:bg-red-900/20 cursor-pointer" onclick="deleteProduct('${p.id}')">Delete</button>
                    </div>
                </td>
            </tr>
        `;
    });
}

function exportCatalogue() {
    const data = {
        products: products,
        categories: categories
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "lamination_hub_catalogue.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
}

function importCatalogue(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            let updated = false;
            
            if (data.products && Array.isArray(data.products)) {
                products = data.products;
                updated = true;
            }
            if (data.categories && Array.isArray(data.categories)) {
                categories = data.categories;
                updated = true;
            }
            
            if (updated) {
                saveData();
                renderAdminProducts();
                renderAdminCategories();
                renderProducts();
                renderCategories();
                alert('Catalogue imported successfully!');
            } else {
                alert('No valid products or categories found in the file.');
            }
        } catch (err) {
            alert('Invalid JSON file format. Please upload a valid catalogue export.');
        }
        document.getElementById('import-file').value = '';
    };
    reader.readAsText(file);
}

// ── DAILY AUTO-BACKUP & FULL STORE RESTORE ─────────────────────────────────
const DAILY_BACKUP_LAST_DATE_KEY = 'lh_last_daily_backup_date';
const DAILY_BACKUP_LAST_TIME_KEY = 'lh_last_daily_backup_time';
const DAILY_BACKUP_PROMPTED_DATE_KEY = 'lh_daily_backup_prompted_date';

function getTodayBackupKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function updateDailyBackupStatusUI() {
    const badge = document.getElementById('daily-backup-status-badge');
    const infoEl = document.getElementById('daily-backup-last-info');
    const today = getTodayBackupKey();
    const lastDate = localStorage.getItem(DAILY_BACKUP_LAST_DATE_KEY) || '';
    const lastTime = localStorage.getItem(DAILY_BACKUP_LAST_TIME_KEY) || '';
    const enabled = settings.dailyBackupEnabled !== false;

    if (badge) {
        if (!enabled) {
            badge.textContent = 'Disabled';
            badge.className = 'text-[10px] font-bold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 whitespace-nowrap';
        } else if (lastDate === today) {
            badge.textContent = 'Backed Up Today';
            badge.className = 'text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 whitespace-nowrap';
        } else {
            badge.textContent = 'Pending Today';
            badge.className = 'text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 whitespace-nowrap';
        }
    }

    if (infoEl) {
        if (lastDate) {
            const label = lastTime ? `${lastDate} at ${lastTime}` : lastDate;
            infoEl.innerHTML = `<i class="fas fa-check-circle text-emerald-500"></i> <span>Last backup downloaded: <strong>${label}</strong></span>`;
        } else {
            infoEl.innerHTML = `<i class="fas fa-clock text-gray-400"></i> <span>No backup downloaded on this device yet.</span>`;
        }
    }
}

function buildFullStoreBackupPayload() {
    const today = getTodayBackupKey();
    const currentCombos = typeof getStoreCombos === 'function' ? getStoreCombos() : (settings.combos || []);
    return {
        backupVersion: 2,
        backupDate: today,
        backupTimestamp: new Date().toISOString(),
        storeName: settings.name || DEFAULT_SETTINGS.name,
        products: Array.isArray(products) ? products : [],
        categories: Array.isArray(categories) ? categories : [],
        settings: settings || {},
        banners: Array.isArray(banners) ? banners : [],
        bottomBanners: Array.isArray(bottomBanners) ? bottomBanners : [],
        combos: Array.isArray(currentCombos) ? currentCombos : [],
        orders: Array.isArray(orders) ? orders : [],
        reviews: Array.isArray(reviews) ? reviews : [],
        leads: Array.isArray(leads) ? leads : []
    };
}

function downloadFullStoreBackup(manual = false) {
    const payload = buildFullStoreBackupPayload();
    const filename = `Lamination_Hub_Full_Backup_${payload.backupDate}.json`;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    localStorage.setItem(DAILY_BACKUP_LAST_DATE_KEY, payload.backupDate);
    localStorage.setItem(DAILY_BACKUP_LAST_TIME_KEY, timeStr);
    localStorage.setItem(DAILY_BACKUP_PROMPTED_DATE_KEY, payload.backupDate);
    updateDailyBackupStatusUI();

    if (manual) {
        alert(`Full backup downloaded: ${filename}\n(${payload.products.length} products, ${payload.categories.length} categories, ${payload.banners.length} banners, ${payload.orders.length} orders)`);
    }
    return payload;
}

function onAdminPanelOpened() {
    updateDailyBackupStatusUI();
    checkAndPromptDailyBackup();
}

function checkAndPromptDailyBackup() {
    if (settings.dailyBackupEnabled === false) return false;
    const adminView = document.getElementById('admin-view');
    if (!adminView || adminView.classList.contains('hidden')) return false;

    const today = getTodayBackupKey();
    const lastDownloaded = localStorage.getItem(DAILY_BACKUP_LAST_DATE_KEY);
    const lastPrompted = localStorage.getItem(DAILY_BACKUP_PROMPTED_DATE_KEY);
    if (lastDownloaded === today || lastPrompted === today) return false;

    if (firebaseInitStarted && !firebaseSynced && (!Array.isArray(products) || products.length === 0)) {
        return false;
    }

    const modal = document.getElementById('daily-backup-modal');
    if (!modal || !modal.classList.contains('hidden')) return false;

    const countsEl = document.getElementById('daily-backup-counts');
    if (countsEl) {
        countsEl.textContent = `${products.length} products • ${categories.length} categories • ${(banners || []).length} banners • ${(orders || []).length} orders`;
    }

    modal.classList.remove('hidden');
    return true;
}

function confirmDailyBackupDownload() {
    downloadFullStoreBackup(false);
    const modal = document.getElementById('daily-backup-modal');
    if (modal) modal.classList.add('hidden');
}

function dismissDailyBackupPrompt() {
    localStorage.setItem(DAILY_BACKUP_PROMPTED_DATE_KEY, getTodayBackupKey());
    const modal = document.getElementById('daily-backup-modal');
    if (modal) modal.classList.add('hidden');
}

function restoreFullStoreBackup(event) {
    const fileInput = event && event.target ? event.target : document.getElementById('set-restore-backup-file');
    const file = fileInput && fileInput.files ? fileInput.files[0] : null;
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            const restoredSections = [];

            if (Array.isArray(data.products) && data.products.length > 0) {
                products = data.products;
                restoredSections.push('products');
            }
            if (Array.isArray(data.categories)) {
                categories = data.categories;
                restoredSections.push('categories');
            }
            if (data.settings && typeof data.settings === 'object' && !Array.isArray(data.settings)) {
                settings = Object.assign({}, settings, data.settings);
                restoredSections.push('settings');
            }
            if (Array.isArray(data.banners)) {
                banners = data.banners;
                restoredSections.push('banners');
            }
            if (Array.isArray(data.bottomBanners)) {
                bottomBanners = data.bottomBanners;
                restoredSections.push('bottomBanners');
            }
            if (Array.isArray(data.combos)) {
                settings.combos = data.combos;
                if (!restoredSections.includes('settings')) restoredSections.push('settings');
                restoredSections.push('combos');
            }
            if (Array.isArray(data.orders)) {
                orders = data.orders;
                restoredSections.push('orders');
            }
            if (Array.isArray(data.reviews)) {
                reviews = data.reviews;
                restoredSections.push('reviews');
            }
            if (Array.isArray(data.leads)) {
                leads = data.leads;
                restoredSections.push('leads');
            }

            if (restoredSections.length === 0) {
                alert('No valid store backup data found in this JSON file.');
                return;
            }

            firebaseSynced = true;
            saveData(restoredSections);
            applySettings();
            applyTheme();
            renderAdminProducts();
            renderAdminCategories();
            renderProducts();
            renderCategories();
            renderBanners();
            renderBottomBanners();
            updateDailyBackupStatusUI();
            alert(`Backup restored successfully!\nSections restored: ${restoredSections.join(', ')}\n(${products.length} products, ${categories.length} categories)`);
        } catch (err) {
            alert('Invalid backup JSON file. Could not restore: ' + err.message);
        } finally {
            if (fileInput) fileInput.value = '';
        }
    };
    reader.readAsText(file);
}

function openProductForm(id = null) {
    document.getElementById('product-form-container').classList.remove('hidden');
    const catSelect = document.getElementById('pf-category');
    catSelect.innerHTML = categories.map(c => `<option value="${c}">${c}</option>`).join('');
    
    if (id) {
        const p = products.find(x => x.id === id);
        document.getElementById('pf-id').value = p.id;
        document.getElementById('pf-name').value = p.name;
        document.getElementById('pf-category').value = p.category;
        document.getElementById('pf-price').value = p.price;
        document.getElementById('pf-saleprice').value = p.salePrice || '';
        document.getElementById('pf-desc').value = p.desc;
        document.getElementById('pf-custom').checked = p.custom;
        document.getElementById('pf-stock').checked = p.outOfStock === true;
        document.getElementById('pf-image-url').value = p.images ? p.images.join('\n') : (p.img || '');
        document.getElementById('pf-variants').value = p.variants || '';
        document.getElementById('pf-hidden').checked = p.hidden === true;
        document.getElementById('pf-newlaunch').checked = p.newLaunch === true;
        
        // 360° Photo Field & Preview
        const p360Input = document.getElementById('pf-photo360');
        const p360AutoRadio = document.getElementById('pf-360-type-auto');
        const p360GlbRadio = document.getElementById('pf-360-type-glb');
        if (p360AutoRadio) p360AutoRadio.checked = true;
        if (p360GlbRadio && p.photo360 && isGlbModel(p.photo360)) p360GlbRadio.checked = true;
        if (p360Input) p360Input.value = p.photo360 || '';
        handleAdmin360InputChange(p.photo360 || '');

        // 360 & AR feature toggles for this product
        const chk360 = document.getElementById('pf-enable-360');
        const chkAR = document.getElementById('pf-enable-ar');
        if (chk360) chk360.checked = p.enable360 !== false;
        if (chkAR) chkAR.checked = p.enableAR !== false;
        
        document.getElementById('pf-title').textContent = 'Edit Product';
    } else {
        document.getElementById('pf-id').value = '';
        document.getElementById('pf-name').value = '';
        document.getElementById('pf-price').value = '';
        document.getElementById('pf-saleprice').value = '';
        document.getElementById('pf-desc').value = '';
        document.getElementById('pf-custom').checked = false;
        document.getElementById('pf-stock').checked = false;
        document.getElementById('pf-image-url').value = '';
        document.getElementById('pf-variants').value = '';
        document.getElementById('pf-hidden').checked = false;
        document.getElementById('pf-newlaunch').checked = false;
        
        // Clear 360° Photo field
        const p360Input = document.getElementById('pf-photo360');
        const p360Box = document.getElementById('pf-photo360-preview-box');
        const p360AutoRadio = document.getElementById('pf-360-type-auto');
        if (p360Input) p360Input.value = '';
        if (p360Box) p360Box.classList.add('hidden');
        if (p360AutoRadio) p360AutoRadio.checked = true;

        // Reset toggles to ON by default for new products
        const chk360 = document.getElementById('pf-enable-360');
        const chkAR = document.getElementById('pf-enable-ar');
        if (chk360) chk360.checked = true;
        if (chkAR) chkAR.checked = true;

        document.getElementById('pf-title').textContent = 'Add Product';
    }
}

function closeProductForm() {
    document.getElementById('product-form-container').classList.add('hidden');
}


function handleAdmin360InputChange(val) {
    val = (val || '').trim();
    const previewBox = document.getElementById('pf-photo360-preview-box');
    const previewImg = document.getElementById('pf-photo360-preview');
    const label = document.getElementById('pf-photo360-label');
    if (!val) {
        if (previewBox) previewBox.classList.add('hidden');
        return;
    }
    const driveId = extractDriveId(val);
    const isImgRadio = document.getElementById('pf-360-type-img');
    const isGlbRadio = document.getElementById('pf-360-type-glb');
    const cachedMeta = driveId ? driveMetaCache[driveId] : null;
    const forcedImg = Boolean(isImgRadio && isImgRadio.checked);
    const forcedGlb = Boolean(isGlbRadio && isGlbRadio.checked);
    const isGlb = forcedGlb || (!forcedImg && (isGlbModel(val) || (cachedMeta && cachedMeta.isGlb)));

    if (previewImg) {
        delete previewImg.dataset.fallbackTried;
        if (isGlb) {
            previewImg.onerror = null;
            previewImg.src = 'https://placehold.co/100x100/0891b2/white?text=3D+GLB';
        } else if (driveId) {
            previewImg.src = 'https://lh3.googleusercontent.com/d/' + driveId;
            previewImg.onerror = function() {
                this.onerror = null;
                this.src = 'https://drive.google.com/thumbnail?id=' + driveId + '&sz=w600';
            };
        } else {
            previewImg.onerror = null;
            previewImg.src = val;
        }
    }
    if (label) {
        if (isGlb) label.textContent = '3D GLB Model Attached' + (driveId ? ' (Google Drive)' : '');
        else if (driveId) label.textContent = '360° Photo Attached (Google Drive)';
        else label.textContent = '360° Photo Attached';
    }
    if (previewBox) previewBox.classList.remove('hidden');

    // Auto-detect via backend whether Google Drive link points to a .GLB 3D model or raster image
    if (driveId && !forcedImg && !forcedGlb && !cachedMeta && typeof fetchDriveMeta === 'function') {
        fetchDriveMeta(driveId).then(meta => {
            const currentInput = document.getElementById('pf-photo360');
            if (!meta || !currentInput || extractDriveId(currentInput.value) !== driveId) return;
            if (meta.isGlb) {
                if (previewImg) {
                    previewImg.onerror = null;
                    previewImg.src = 'https://placehold.co/100x100/0891b2/white?text=3D+GLB';
                }
                if (label) label.textContent = '3D GLB Model Attached (Google Drive' + (meta.filename ? ': ' + meta.filename : '') + ')';
            }
        });
    }
}

function handleAdmin360FileUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const lowerName = (file.name || '').toLowerCase();
    const isGltfExt = lowerName.endsWith('.gltf');
    const isGlbExt = lowerName.endsWith('.glb');
    const reader = new FileReader();
    reader.onload = async (e) => {
        const input = document.getElementById('pf-photo360');
        const previewBox = document.getElementById('pf-photo360-preview-box');
        const previewImg = document.getElementById('pf-photo360-preview');
        const label = document.getElementById('pf-photo360-label');
        const p360GlbRadio = document.getElementById('pf-360-type-glb');
        const p360AutoRadio = document.getElementById('pf-360-type-auto');

        let dataUrl = String(e.target.result || '');
        const hasGlbMagic = /;base64,Z2xURg/.test(dataUrl);
        const isGlb = isGlbExt || isGltfExt || hasGlbMagic;

        if (isGlb) {
            const targetMime = isGltfExt ? 'model/gltf+json' : 'model/gltf-binary';
            dataUrl = dataUrl.replace(/^data:[^;]*;base64,/i, `data:${targetMime};base64,`);
            if (file.size > 1.5 * 1024 * 1024 && typeof window !== 'undefined' && window.location && window.location.protocol.startsWith('http') && typeof fetch === 'function') {
                let uploadedLocal = false;
                if (typeof isLocalProxyAvailable === 'function' && isLocalProxyAvailable()) {
                    try {
                        const upRes = await fetch('/api/upload-glb', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ filename: file.name, dataBase64: dataUrl })
                        });
                        if (upRes.ok) {
                            const upJson = await upRes.json();
                            if (upJson && upJson.success && upJson.url) {
                                dataUrl = upJson.url;
                                uploadedLocal = true;
                            }
                        }
                    } catch (err) {}
                }
                if (!uploadedLocal) {
                    try {
                        const cleanKey = 'custom_' + Date.now() + '_' + (file.name || 'model').replace(/[^a-zA-Z0-9_-]/g, '_');
                        const cleanB64 = dataUrl.replace(/^data:[^;]*;base64,/i, '');
                        const fbRes = await fetch(FIREBASE_GLB_BASE_URL + '/glbModels/' + cleanKey + '.json', {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(cleanB64)
                        });
                        if (fbRes.ok) dataUrl = 'firebase-glb:' + cleanKey;
                    } catch (err) {}
                }
            }
        }

        if (input) input.value = dataUrl;
        if (isGlb && p360GlbRadio) p360GlbRadio.checked = true;
        else if (!isGlb && p360AutoRadio) p360AutoRadio.checked = true;

        if (previewImg) {
            previewImg.onerror = null;
            previewImg.src = isGlb 
                ? 'https://placehold.co/100x100/0891b2/white?text=3D+GLB' 
                : dataUrl;
        }
        if (label) label.textContent = isGlb ? `3D GLB Model Attached (${file.name})` : '360° Photo Attached';
        if (previewBox) previewBox.classList.remove('hidden');
        if (typeof showToast === 'function') {
            showToast(isGlb ? '🧊 3D .GLB model attached! Click Save to publish.' : '📸 360° photo attached! Click Save to publish.');
        }
    };
    reader.readAsDataURL(file);
}

function clearAdmin360Photo() {
    const input = document.getElementById('pf-photo360');
    const previewBox = document.getElementById('pf-photo360-preview-box');
    const fileInput = document.getElementById('pf-photo360-file');
    if (input) input.value = '';
    if (previewBox) previewBox.classList.add('hidden');
    if (fileInput) fileInput.value = '';
}

function handleAdminImageFileUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        const txtArea = document.getElementById('pf-image-url');
        if (txtArea) {
            const current = txtArea.value.trim();
            txtArea.value = current ? `${current}\n${e.target.result}` : e.target.result;
        }
    };
    reader.readAsDataURL(file);
}

function saveProduct() {
    const id = document.getElementById('pf-id').value;
    const name = document.getElementById('pf-name').value.trim();
    const category = document.getElementById('pf-category').value;
    
    let rawUrls = document.getElementById('pf-image-url').value.split('\n').map(u => u.trim()).filter(u => u);
    let images = rawUrls.map(url => {
        if (typeof formatDriveUrl === 'function') {
            return formatDriveUrl(url);
        }
        const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
        if (driveMatch && driveMatch[1]) {
            return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
        }
        return url;
    });
    
    const img = images.length > 0 ? images[0] : '';
    const price = parseInt(document.getElementById('pf-price').value) || 0;
    const salePrice = parseInt(document.getElementById('pf-saleprice').value) || null;
    const desc = document.getElementById('pf-desc').value.trim();
    const custom = document.getElementById('pf-custom').checked;
    const outOfStock = document.getElementById('pf-stock').checked;
    const variants = document.getElementById('pf-variants').value.trim();

    if (!name || price <= 0) return alert('Name and Original Price are required');

    const hidden = document.getElementById('pf-hidden').checked;
    const newLaunch = document.getElementById('pf-newlaunch').checked;
    let rawPhoto360 = document.getElementById('pf-photo360') ? document.getElementById('pf-photo360').value.trim() : '';
    let photo360 = rawPhoto360;
    const p360DriveId = extractDriveId(rawPhoto360);
    if (p360DriveId) {
        const isImgRadio = document.getElementById('pf-360-type-img');
        const isGlbRadio = document.getElementById('pf-360-type-glb');
        const cachedMeta = driveMetaCache[p360DriveId];
        const forcedImg = Boolean(isImgRadio && isImgRadio.checked);
        const isGlb = (isGlbRadio && isGlbRadio.checked) || (!forcedImg && (isGlbModel(rawPhoto360) || (cachedMeta && cachedMeta.isGlb)));
        if (isGlb) {
            photo360 = '/api/drive-proxy?id=' + p360DriveId + '&type=glb';
        } else {
            photo360 = 'https://lh3.googleusercontent.com/d/' + p360DriveId;
        }
    } else if (photo360 && typeof normalizeGlbDataUrl === 'function') {
        const isGlbRadio = document.getElementById('pf-360-type-glb');
        photo360 = normalizeGlbDataUrl(photo360, Boolean(isGlbRadio && isGlbRadio.checked));
    }
    const enable360 = document.getElementById('pf-enable-360') ? document.getElementById('pf-enable-360').checked : true;
    const enableAR = document.getElementById('pf-enable-ar') ? document.getElementById('pf-enable-ar').checked : true;
    const nowTime = Date.now();
    const product = { id: id || nowTime.toString(), name, category, img, images, price, salePrice, desc, custom, outOfStock, variants, hidden, newLaunch, photo360, enable360, enableAR, createdAt: nowTime };

    if (!id) {
        products.unshift(product); // Add directly to top of products list
    } else {
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            product.createdAt = products[index].createdAt || nowTime;
            products[index] = product;
        } else {
            products.unshift(product);
        }
    }
    saveData(['products']);
    closeProductForm();
    renderAdminProducts();
    renderProducts();
    renderNewLaunchSpotlight();
}

function deleteProduct(id) {
    if (confirm('Delete this product?')) {
        products = products.filter(x => x.id !== id);
        saveData(['products']);
        renderAdminProducts();
        renderProducts();
    }
}

function renderAdminCategories(searchQuery = '') {
    const tbody = document.getElementById('admin-categories-tbody');
    if (!tbody) return;
    const badge = document.getElementById('admin-cat-count-badge');
    if (badge) badge.textContent = `${categories.length} Categories`;
    const statCatCount = document.getElementById('admin-stat-cat-count');
    if (statCatCount) statCatCount.textContent = categories.length;
    const statProdCount = document.getElementById('admin-stat-cat-prod-count');
    if (statProdCount) statProdCount.textContent = products.length;

    const query = String(searchQuery || '').trim().toLowerCase();
    const filteredCats = categories.filter(c => !query || c.toLowerCase().includes(query));

    tbody.innerHTML = '';
    if (categories.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="p-8 text-center text-gray-400 font-normal">No categories created yet. Use the Add Category form on the left to create one.</td></tr>`;
        return;
    }
    if (filteredCats.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="p-8 text-center text-gray-400 font-normal">No categories match "${searchQuery}".</td></tr>`;
        return;
    }

    filteredCats.forEach(c => {
        const prodCount = products.filter(p => (p.category || '').toLowerCase() === c.toLowerCase()).length;
        tbody.innerHTML += `<tr class="hover:bg-pink-50/40 dark:hover:bg-gray-750 transition border-b border-gray-100 dark:border-gray-700">
            <td class="p-4 pl-6 font-bold text-gray-800 dark:text-gray-100">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-lg bg-pink-100 dark:bg-pink-900/40 text-primary flex items-center justify-center text-xs font-bold shadow-xs">
                        <i class="fas fa-folder"></i>
                    </div>
                    <div>
                        <span class="font-bold text-sm text-gray-800 dark:text-gray-100">${c}</span>
                        <p class="text-[11px] text-gray-400">Storefront Category</p>
                    </div>
                </div>
            </td>
            <td class="p-4 text-center">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                    ${prodCount} Products
                </span>
            </td>
            <td class="p-4 text-center">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Active
                </span>
            </td>
            <td class="p-4 pr-6 text-right space-x-2">
                <button class="bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-bold text-xs px-3 py-1.5 rounded-lg transition inline-flex items-center gap-1 cursor-pointer" onclick="closeAdmin(); filterCategory('${c}');" title="View products in this category on storefront">
                    <i class="fas fa-eye text-[10px]"></i> View in Store
                </button>
                <button class="bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 font-bold text-xs px-3 py-1.5 rounded-lg transition inline-flex items-center gap-1 cursor-pointer" onclick="deleteCategory('${c}')" title="Delete category">
                    <i class="fas fa-trash-alt text-[10px]"></i> Delete
                </button>
            </td>
        </tr>`;
    });
}

function addCategory() {
    const val = document.getElementById('new-cat-name').value.trim();
    if (val && !categories.includes(val)) {
        categories.push(val);
        saveData();
        document.getElementById('new-cat-name').value = '';
        renderAdminCategories();
        renderCategories(); // update dropdowns on customer side
    }
}

function deleteCategory(c) {
    if (confirm(`Delete category "${c}"?`)) {
        categories = categories.filter(x => x !== c);
        saveData();
        renderAdminCategories();
        renderCategories();
    }
}

function saveSettings() {
    const festThemeEl = document.getElementById('set-festival-theme');
    const festBannerEl = document.getElementById('set-festival-banner');
    if (festThemeEl) settings.festivalTheme = festThemeEl.value;
    if (festBannerEl) settings.festivalBanner = festBannerEl.value.trim();
    applyFestivalAtmosphere();

    settings.wa = document.getElementById('set-wa').value.trim();
    settings.phone = getStoreFormattedPhone();
    
    let logoUrl = document.getElementById('set-logo').value.trim() || 'logo.jpg';
    const driveMatch = logoUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || logoUrl.match(/id=([a-zA-Z0-9_-]+)/);
    if (driveMatch && driveMatch[1]) {
        logoUrl = `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
    }
    settings.logo = logoUrl;

    // Background settings
    const bgPresetEl = document.getElementById('set-bg-preset');
    const bgCustomEl = document.getElementById('set-bg-custom');
    const bgOpacityEl = document.getElementById('set-bg-opacity');
    if (bgPresetEl) settings.bgPreset = bgPresetEl.value;
    if (bgCustomEl) {
        let customBg = bgCustomEl.value.trim();
        const driveMatchBg = customBg.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || customBg.match(/id=([a-zA-Z0-9_-]+)/);
        if (driveMatchBg && driveMatchBg[1]) {
            customBg = `https://lh3.googleusercontent.com/d/${driveMatchBg[1]}`;
        }
        settings.bgCustomUrl = customBg;
    }
    if (bgOpacityEl) settings.bgOpacity = bgOpacityEl.value;

    settings.adminPass = document.getElementById('set-pass').value.trim();
    const adminEmailsInput = document.getElementById('set-admin-emails');
    if (adminEmailsInput) settings.adminEmails = adminEmailsInput.value.trim();
    settings.fb = document.getElementById('set-fb').value.trim();
    settings.insta = document.getElementById('set-insta').value.trim();
    settings.twitter = document.getElementById('set-twitter').value.trim();
    settings.mapUrl = document.getElementById('set-map').value.trim();
    settings.googleReviewLink = document.getElementById('set-google-review').value.trim();
    settings.announcement = document.getElementById('set-announcement').value.trim();
    settings.pincodes = document.getElementById('set-pincodes').value.trim();
    settings.coupons = document.getElementById('set-coupons').value.trim();
    settings.theme = document.getElementById('set-theme').value;
    settings.flashSaleEnd = document.getElementById('set-flash').value;
    settings.volQty = parseInt(document.getElementById('set-vol-qty').value) || 0;
    settings.volPct = parseInt(document.getElementById('set-vol-pct').value) || 0;

    // Customer Profile & Store Feature Controls
    const fBill = document.getElementById('feat-bill-download');
    const fReorder = document.getElementById('feat-reorder');
    const fAddr = document.getElementById('feat-address-book');
    const fPhone = document.getElementById('feat-saved-phone');
    const fMob = document.getElementById('feat-mobile-login');
    const fOcc = document.getElementById('feat-occasions');
    const fWish = document.getElementById('feat-wishlist-tab');
    const fCoup = document.getElementById('feat-coupons-wallet');
    const fPack = document.getElementById('feat-hamper-packaging');

    if (fBill) settings.featBillDownload = fBill.checked;
    if (fReorder) settings.featReorder = fReorder.checked;
    if (fAddr) settings.featAddressBook = fAddr.checked;
    if (fPhone) settings.featSavedPhone = fPhone.checked;
    if (fMob) settings.featMobileLogin = fMob.checked;
    if (fOcc) settings.featOccasions = fOcc.checked;
    if (fWish) settings.featWishlistTab = fWish.checked;
    if (fCoup) settings.featCouponsWallet = fCoup.checked;
    if (fPack) settings.hamperPackagingEnabled = fPack.checked;

    // Gift Hamper settings
    const hDiscount = document.getElementById('set-hamper-discount');
    const hBase = document.getElementById('set-hamper-base');
    const hAddon1 = document.getElementById('set-hamper-addon1');
    const hAddon2 = document.getElementById('set-hamper-addon2');
    const hEnable = document.getElementById('set-hamper-enable');
    const hPackaging = document.getElementById('set-hamper-packaging');
    if (hDiscount) settings.hamperDiscount = parseInt(hDiscount.value) >= 0 ? parseInt(hDiscount.value) : 15;
    if (hBase) settings.hamperBase = hBase.value.trim();
    if (hAddon1) settings.hamperAddon1 = hAddon1.value.trim();
    if (hAddon2) settings.hamperAddon2 = hAddon2.value.trim();
    if (hEnable) settings.hamperEnabled = hEnable.checked;
    if (hPackaging) settings.hamperPackagingEnabled = hPackaging.checked;
    const upiInput = document.getElementById('set-upi');
    if (upiInput) settings.upiId = upiInput.value.trim();
    const dailyBackupEl = document.getElementById('set-daily-backup');
    if (dailyBackupEl) settings.dailyBackupEnabled = dailyBackupEl.checked;
    saveData();
    applySettings();
    applyTheme();
    if (typeof updateDailyBackupStatusUI === 'function') updateDailyBackupStatusUI();
    alert('Settings Saved Successfully!');
}

// Start
init();

function generateDescriptionAI() {
    const name = document.getElementById('pf-name').value.trim();
    const category = document.getElementById('pf-category').value;
    const descField = document.getElementById('pf-desc');
    
    if (!name) return alert('Please enter a product name first!');
    
    descField.value = "✨ AI is writing...";
    
    // Simulate AI generation
    setTimeout(() => {
        const descriptions = [
            `Make a lasting impression with our beautifully crafted ${name}. Perfect for any occasion, this customized piece is designed to bring joy and preserve your most cherished memories.`,
            `The ${name} is more than just a gift—it's a personal statement. Crafted with premium materials and attention to detail, it stands out as a unique keepsake.`,
            `Surprise your loved ones with the elegant ${name}. Whether it's for a birthday, anniversary, or just because, this bespoke item adds a special touch to everyday life.`,
            `Elevate your gifting experience with our premium ${name}. Personalize it to match your style, making it a perfect memento or a thoughtful surprise for someone special.`
        ];
        
        let chosen = descriptions[Math.floor(Math.random() * descriptions.length)];
        
        if (category && category !== 'Select Category') {
            chosen += ` A beautiful addition to our ${category} collection.`;
        }
        
        descField.value = chosen;
    }, 1200);
}

function generateAiSuggestions() {
    const recipient = document.getElementById('ai-recipient').value.trim();
    const occasion = document.getElementById('ai-occasion').value.trim();
    const resultsContainer = document.getElementById('ai-results');
    const list = document.getElementById('ai-results-list');
    
    if(!recipient && !occasion) return alert('Please enter who it is for or the occasion!');
    
    resultsContainer.classList.remove('hidden');
    list.innerHTML = '<div class="text-center text-gray-500 py-4"><i class="fas fa-spinner fa-spin text-2xl mb-2"></i><p>AI is analyzing...</p></div>';
    
    // Simulate AI delay
    setTimeout(() => {
        // Pick 3 random products as suggestions
        let shuffled = [...products].sort(() => 0.5 - Math.random());
        let selected = shuffled.slice(0, 3);
        
        if (selected.length === 0) {
            list.innerHTML = '<p class="text-gray-500">No products found to suggest.</p>';
            return;
        }
        
        list.innerHTML = selected.map(p => `
            <div class="flex items-center gap-4 bg-gray-50 p-3 rounded-lg border border-gray-100 cursor-pointer hover:bg-pink-50 transition" onclick="document.getElementById('ai-modal').classList.add('hidden'); openProductModal('${p.id}')">
                <img referrerpolicy="no-referrer" src="${p.img || 'https://placehold.co/150x150/e44c89/white?text=Gift'}" class="w-16 h-16 object-cover rounded-md" onerror="this.onerror=null;this.src='https://placehold.co/150x150/e44c89/white?text=Gift';">
                <div>
                    <h5 class="font-bold text-primary">${p.name}</h5>
                    <p class="text-sm text-gray-600 font-semibold">₹${p.salePrice || p.price}</p>
                </div>
                <i class="fas fa-arrow-right ml-auto text-gray-400"></i>
            </div>
        `).join('');
    }, 1500);
}


// ══════════════════════════════════════════════════════════════
// PHASE 1: QUICK WINS
// ══════════════════════════════════════════════════════════════

// 1. Mobile Menu
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('translate-x-full');
    menu.classList.toggle('translate-x-0');
    document.getElementById('mobile-overlay').classList.toggle('hidden');
}
function closeMobileMenu() {
    document.getElementById('mobile-menu').classList.add('translate-x-full');
    document.getElementById('mobile-menu').classList.remove('translate-x-0');
    document.getElementById('mobile-overlay').classList.add('hidden');
}

// 2. Dark Mode
function toggleDarkMode() {
    darkMode = !darkMode;
    localStorage.setItem('lh_dark_mode', darkMode);
    applyDarkMode();
}
function applyDarkMode() {
    const btn = document.getElementById('dark-mode-btn');
    const btnMobile = document.getElementById('dark-mode-btn-mobile');
    if (darkMode) {
        document.documentElement.classList.add('dark');
        if (btn) btn.innerHTML = '<i class="fas fa-sun text-yellow-400"></i>';
        if (btnMobile) btnMobile.innerHTML = '<i class="fas fa-sun text-yellow-400"></i>';
    } else {
        document.documentElement.classList.remove('dark');
        if (btn) btn.innerHTML = '<i class="fas fa-moon text-gray-600"></i>';
        if (btnMobile) btnMobile.innerHTML = '<i class="fas fa-moon text-gray-600"></i>';
    }
}

// 3. Festive Themes
const THEMES = {
    pink:       { primary: '#e44c89', dark: '#c8346e', footer: '#fbdce6', footerText: '#d13b77' },
    diwali:     { primary: '#f59e0b', dark: '#d97706', footer: '#fef3c7', footerText: '#92400e' },
    christmas:  { primary: '#16a34a', dark: '#15803d', footer: '#dcfce7', footerText: '#166534' },
    valentine:  { primary: '#dc2626', dark: '#b91c1c', footer: '#fee2e2', footerText: '#991b1b' },
    royal:      { primary: '#7c3aed', dark: '#6d28d9', footer: '#ede9fe', footerText: '#4c1d95' }
};
function applyTheme() {
    const theme = THEMES[settings.theme] || THEMES.pink;
    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.primary);
    root.style.setProperty('--color-primary-dark', theme.dark);
}

// ══════════════════════════════════════════════════════════════
// PHASE 2: SHOPPING EXPERIENCE
// ══════════════════════════════════════════════════════════════

// 4. Quantity Selector
function changeQty(delta) {
    productQuantity = Math.max(1, productQuantity + delta);
    const d = document.getElementById('qty-display');
    if (d) d.textContent = productQuantity;
}

// 5. Variant Selector
function selectVariant(btn, variant) {
    selectedVariant = variant;
    document.querySelectorAll('.variant-btn').forEach(b => {
        b.classList.remove('border-primary', 'text-primary', 'bg-pink-50');
        b.classList.add('border-gray-200', 'text-gray-600');
    });
    btn.classList.add('border-primary', 'text-primary', 'bg-pink-50');
    btn.classList.remove('border-gray-200', 'text-gray-600');
}

// 6. Coupon Codes
function applyCoupon() {
    const input = document.getElementById('coupon-input');
    const result = document.getElementById('coupon-result');
    if (!input || !result) return;
    const code = input.value.trim().toUpperCase();

    let found = null;
    if (settings.couponList && settings.couponList.length > 0) {
        found = settings.couponList.find(c => c.code.toUpperCase() === code && c.active);
    }

    if (!found && settings.coupons) {
        const pairs = settings.coupons.split(',').map(s => s.trim());
        for (const pair of pairs) {
            const [c, val] = pair.split(':');
            if (c && c.trim().toUpperCase() === code) {
                found = { code: c.trim().toUpperCase(), type: 'pct', val: parseInt(val) || 0, minOrder: 0 };
                break;
            }
        }
    }

    if (found && found.val > 0) {
        appliedCoupon = {
            code: found.code,
            pct: found.type === 'pct' ? found.val : 0,
            flat: found.type === 'flat' ? found.val : 0,
            type: found.type || 'pct',
            minOrder: found.minOrder || 0
        };
        const label = found.type === 'flat' ? `₹${found.val} Flat Discount` : `${found.val}% OFF`;
        result.innerHTML = `<span class="text-green-600 text-sm font-bold"><i class="fas fa-check-circle mr-1"></i>${label} applied!</span>`;
    } else {
        appliedCoupon = null;
        result.innerHTML = '<span class="text-red-500 text-sm"><i class="fas fa-times-circle mr-1"></i>Invalid or expired coupon.</span>';
    }
    renderCart();
}

// 7. Pincode Check
function checkPincode() {
    const input = document.getElementById('pincode-input');
    const result = document.getElementById('pincode-result');
    if (!input || !result) return;
    const pin = input.value.trim();
    if (!pin || pin.length < 6) { result.innerHTML = '<span class="text-red-500 text-xs">Enter a valid 6-digit pincode.</span>'; return; }
    if (!settings.pincodes || !settings.pincodes.trim()) {
        result.innerHTML = '<span class="text-blue-500 text-xs"><i class="fas fa-info-circle mr-1"></i>Contact us to confirm delivery.</span>';
        return;
    }
    const codes = settings.pincodes.split(',').map(s => s.trim());
    if (codes.includes(pin)) {
        result.innerHTML = '<span class="text-green-600 text-xs font-bold"><i class="fas fa-check-circle mr-1"></i>Delivery available!</span>';
    } else {
        result.innerHTML = '<span class="text-red-500 text-xs"><i class="fas fa-times-circle mr-1"></i>Delivery not available. Contact us.</span>';
    }
}

// 8. Recently Viewed
function trackRecentlyViewed(product) {
    recentlyViewed = recentlyViewed.filter(p => p.id !== product.id);
    recentlyViewed.unshift({ id: product.id, name: product.name, img: product.img, price: product.salePrice || product.price });
    if (recentlyViewed.length > 8) recentlyViewed = recentlyViewed.slice(0, 8);
    localStorage.setItem('lh_recently_viewed', JSON.stringify(recentlyViewed));
    renderRecentlyViewed();
        renderNewLaunchSpotlight();
        renderComboDeals();
        checkAndShowPromoPopup();
}
function renderRecentlyViewed() {
    const section = document.getElementById('recently-viewed-section');
    const container = document.getElementById('recently-viewed-list');
    if (!section || !container) return;
    if (recentlyViewed.length === 0) { section.classList.add('hidden'); return; }
    section.classList.remove('hidden');
    const fb = 'https://placehold.co/100x100/e44c89/white?text=Gift';
    container.innerHTML = recentlyViewed.map(p => `
        <div onclick="openProductModal('${p.id}')" class="flex-shrink-0 w-28 cursor-pointer group">
            <div class="w-28 h-28 rounded-xl overflow-hidden border-2 border-transparent group-hover:border-primary transition shadow-sm">
                <img referrerpolicy="no-referrer" src="${p.img ? formatDriveUrl(p.img) : fb}" data-orig-src="${p.img || ''}" onerror="handleProductImgFallback(this,'${fb}')" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
            </div>
            <p class="text-xs font-semibold text-gray-700 text-center mt-2 truncate">${p.name}</p>
            <p class="text-xs text-primary font-bold text-center">₹${p.price}</p>
        </div>
    `).join('');
}

// ══════════════════════════════════════════════════════════════
// PHASE 3: ADMIN POWER TOOLS
// ══════════════════════════════════════════════════════════════

function logOrder(item) {
    const orderId = 'ORD-' + Date.now();
    const visitor = safeJSONParse('lh_visitor', {}) || {};
    const savedPhone = localStorage.getItem('lh_user_phone') || localStorage.getItem('lh_whatsapp_phone') || '';
    const savedName = localStorage.getItem('lh_user_name') || '';
    const savedAddresses = safeJSONParse('lh_addresses', []);
    const defAddr = savedAddresses.find(a => a.isDefault) || savedAddresses[0] || {};

    let customerName = (item && item.customerName) || (currentUser && currentUser.displayName) || visitor.name || savedName || defAddr.name || '';
    let customerPhone = (item && item.customerPhone) || visitor.phone || savedPhone || (currentUser && currentUser.phoneNumber) || defAddr.phone || '';
    let customerAddress = (item && item.customerAddress) || visitor.address || defAddr.address || '';

    // If still blank, check if user provided custom name on product page
    if (!customerName && typeof document !== 'undefined') {
        const customNameEl = document.getElementById('custom-name');
        if (customNameEl && customNameEl.value.trim()) {
            customerName = customNameEl.value.trim();
        }
    }

    // If still blank, inspect item.custom for name or phone patterns
    if (item && item.custom) {
        if (!customerName) {
            const mName = item.custom.match(/Name:\s*([^|\r\n]+)/i);
            if (mName) customerName = mName[1].trim();
        }
        if (!customerPhone) {
            const mPhone = item.custom.match(/(?:Phone|WhatsApp|Mobile|Mob):\s*([0-9\+\s\-]{10,15})/i) || item.custom.match(/\b([6-9]\d{9})\b/);
            if (mPhone) customerPhone = mPhone[1].trim();
        }
    }

    // Ensure visitor record has the latest details
    if (customerName || customerPhone) {
        const updatedVisitor = { ...visitor };
        if (customerName && !updatedVisitor.name) updatedVisitor.name = customerName;
        if (customerPhone && !updatedVisitor.phone) updatedVisitor.phone = customerPhone.replace(/[^0-9]/g, '').slice(-10);
        try { localStorage.setItem('lh_visitor', JSON.stringify(updatedVisitor)); } catch(e){}
    }

    const orderObj = {
        id: orderId,
        date: new Date().toLocaleDateString('en-IN'),
        product: item.name,
        price: item.price,
        custom: item.custom,
        items: item.items || null,
        customer: {
            name: customerName,
            phone: customerPhone,
            address: customerAddress
        },
        status: 'New',
        uid: currentUser ? currentUser.uid : null
    };
    orders.unshift(orderObj);
    saveData();

    try {
        const localOrders = safeJSONParse('lh_my_orders', []);
        if (!localOrders.includes(orderId)) {
            localOrders.unshift(orderId);
            localStorage.setItem('lh_my_orders', JSON.stringify(localOrders.slice(0, 50)));
        }
    } catch(e) {}

    return orderId;
}

// 10. Render Orders in Admin
function clearAdminOrderSearch() {
    const input = document.getElementById('admin-order-search');
    if (input) input.value = '';
    const sel = document.getElementById('admin-order-filter-status');
    if (sel) sel.value = 'all';
    renderAdminOrders();
}

function editOrderCustomer(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    if (!order.customer) order.customer = {};

    const curName = (order.customer && order.customer.name) || order.customerName || '';
    const curPhone = (order.customer && order.customer.phone) || order.customerPhone || order.phone || '';

    const newName = prompt('Enter Customer Full Name:', curName);
    if (newName === null) return;

    const newPhone = prompt('Enter Customer Phone / WhatsApp Number (10 digits):', curPhone);
    if (newPhone === null) return;

    order.customer.name = newName.trim();
    order.customer.phone = newPhone.trim();
    order.customerName = newName.trim();
    order.customerPhone = newPhone.trim();

    saveData();
    renderAdminOrders();
    alert('Customer details updated successfully!');
}

function renderAdminOrders() {
    const tbody = document.getElementById('admin-orders-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    let displayOrders = (typeof orders !== 'undefined' && Array.isArray(orders)) ? [...orders] : [];

    // Filter by Status
    const statusSel = document.getElementById('admin-order-filter-status');
    const selectedStatus = statusSel ? statusSel.value : 'all';
    if (selectedStatus && selectedStatus !== 'all') {
        displayOrders = displayOrders.filter(o => o.status === selectedStatus);
    }

    // Filter by Search Query
    const searchInput = document.getElementById('admin-order-search');
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

    const clearBtn = document.getElementById('admin-order-search-clear');
    if (clearBtn) {
        if (query) clearBtn.classList.remove('hidden');
        else clearBtn.classList.add('hidden');
    }

    if (query) {
        displayOrders = displayOrders.filter(o => {
            const id = (o.id || '').toLowerCase();
            const date = (o.date || '').toLowerCase();
            const prod = (o.product || '').toLowerCase();
            const cust = o.customer || {};
            const name = (cust.name || o.customerName || o.buyerName || '').toLowerCase();
            const phone = (cust.phone || o.customerPhone || o.phone || '').toLowerCase();
            const custom = (o.custom || '').toLowerCase();
            return id.includes(query) || 
                   name.includes(query) || 
                   phone.includes(query) || 
                   prod.includes(query) || 
                   date.includes(query) || 
                   custom.includes(query);
        });
    }

    // Update order counter text
    const countEl = document.getElementById('admin-order-count');
    if (countEl) {
        if (query || selectedStatus !== 'all') {
            countEl.textContent = `Showing ${displayOrders.length} of ${orders.length} orders`;
        } else {
            countEl.textContent = `Total ${orders.length} orders`;
        }
    }

    if (displayOrders.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="p-8 text-center text-gray-400 dark:text-gray-400">
            <div class="flex flex-col items-center justify-center gap-2">
                <i class="fas fa-shopping-bag text-2xl text-gray-300 dark:text-gray-600"></i>
                <p class="font-bold text-sm">${query ? `No orders found matching "${query}"` : 'No orders yet. Orders will appear here when customers place orders.'}</p>
                ${(query || selectedStatus !== 'all') ? '<button onclick="clearAdminOrderSearch()" class="text-xs text-primary font-bold hover:underline cursor-pointer">Clear Search & Filters</button>' : ''}
            </div>
        </td></tr>`;
        return;
    }

    displayOrders.forEach(o => {
        const cust = o.customer || {};
        let name = (cust.name || o.customerName || o.buyerName || o.name || '').trim();
        let phone = (cust.phone || o.customerPhone || o.phone || o.whatsapp || o.userPhone || '').trim();
        let address = (cust.address || o.address || '').trim();

        // If name or phone is empty, check custom instructions
        if (!name && o.custom) {
            const mName = o.custom.match(/Name:\s*([^|\r\n]+)/i);
            if (mName) name = mName[1].trim();
        }
        if (!phone && o.custom) {
            const mPhone = o.custom.match(/(?:Phone|WhatsApp|Mobile|Mob):\s*([0-9\+\s\-]{10,15})/i) || o.custom.match(/\b([6-9]\d{9})\b/);
            if (mPhone) phone = mPhone[1].trim();
        }

        const cleanPhone = phone.replace(/[^0-9]/g, '');
        const waLink = cleanPhone ? `https://wa.me/91${cleanPhone.slice(-10)}?text=Hello%20${encodeURIComponent(name || 'Customer')},%20regarding%20your%20order%20${encodeURIComponent(o.id)}%20at%20Lamination%20Hub:` : '';

        tbody.innerHTML += `
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition border-b border-gray-150 dark:border-gray-700">
                <td class="p-3.5 text-gray-500 dark:text-gray-400 font-mono text-xs font-bold whitespace-nowrap">${o.id}</td>
                <td class="p-3.5 text-gray-500 dark:text-gray-400 text-xs whitespace-nowrap">${o.date}</td>
                <td class="p-3.5">
                    <div class="flex items-start justify-between gap-2 min-w-[160px] max-w-[220px]">
                        <div class="flex-1 min-w-0">
                            <div class="font-bold text-gray-900 dark:text-gray-100 text-xs flex items-center gap-1.5 truncate">
                                <i class="fas fa-user-circle text-primary text-sm shrink-0"></i>
                                <span class="truncate">${name || '<span class="text-gray-400 font-normal italic">Guest Customer</span>'}</span>
                            </div>
                            ${cleanPhone ? `
                                <a href="${waLink}" target="_blank" class="mt-1 inline-flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400 hover:underline hover:text-emerald-700 transition" title="Click to chat with customer on WhatsApp">
                                    <i class="fab fa-whatsapp text-xs"></i> +91 ${cleanPhone.slice(-10)}
                                </a>
                            ` : `
                                <div class="mt-0.5 text-[10px] text-gray-400 font-mono italic">No phone saved</div>
                            `}
                            ${address ? `
                                <div class="text-[10px] text-gray-400 truncate mt-0.5" title="${address}">
                                    <i class="fas fa-map-marker-alt text-[9px] mr-0.5"></i> ${address}
                                </div>
                            ` : ''}
                        </div>
                        <button onclick="editOrderCustomer('${o.id}')" title="Edit Customer Details" class="text-gray-400 hover:text-primary text-xs p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition shrink-0 cursor-pointer">
                            <i class="fas fa-user-edit"></i>
                        </button>
                    </div>
                </td>
                <td class="p-3.5 font-semibold text-gray-800 dark:text-gray-100 text-sm max-w-[200px] truncate" title="${o.product}">${o.product}</td>
                <td class="p-3.5 font-black text-primary font-mono text-sm whitespace-nowrap">₹${o.price}</td>
                <td class="p-3.5 text-gray-500 dark:text-gray-400 text-xs max-w-[150px] truncate" title="${o.custom || ''}">${o.custom || '-'}</td>
                <td class="p-3.5 whitespace-nowrap">
                    <div class="flex items-center gap-2">
                        <select onchange="updateOrderStatus('${o.id}', this.value)" class="text-xs border border-gray-200 dark:border-gray-600 rounded-lg px-2.5 py-1.5 font-bold outline-none cursor-pointer ${o.status === 'Delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/60 dark:text-green-300' : o.status === 'Processing' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/60 dark:text-yellow-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300'}">
                            <option ${o.status === 'New' ? 'selected' : ''}>New</option>
                            <option ${o.status === 'Processing' ? 'selected' : ''}>Processing</option>
                            <option ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                        </select>
                        <button onclick="printOrderReceipt('${o.id}')" title="Print Official Bill / Invoice" class="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 p-1.5 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 rounded-lg transition cursor-pointer">
                            <i class="fas fa-file-invoice text-sm"></i>
                        </button>
                        <button onclick="notifyCustomerWA('${o.id}')" title="Send WhatsApp Update" class="text-emerald-500 hover:text-emerald-600 dark:text-emerald-400 p-1.5 hover:bg-emerald-50 dark:hover:bg-emerald-900/40 rounded-lg transition cursor-pointer">
                            <i class="fab fa-whatsapp text-base"></i>
                        </button>
                        <button onclick="deleteAdminOrder('${o.id}')" title="Delete Order" class="text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 dark:hover:bg-rose-900/40 rounded-lg transition cursor-pointer">
                            <i class="fas fa-trash-alt text-sm"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
}

function deleteAdminOrder(orderId) {
    if (!confirm(`Are you sure you want to permanently delete Order #${orderId}?`)) return;
    orders = orders.filter(o => o.id !== orderId);
    saveData();
    renderAdminOrders();
    alert(`Order #${orderId} deleted successfully.`);
}
function updateOrderStatus(orderId, status) {
    const order = orders.find(o => o.id === orderId);
    if (order) { order.status = status; saveData(); renderAdminOrders(); }
}

function notifyCustomerWA(orderId) {
    const o = orders.find(x => x.id === orderId);
    if (!o) return;

    const cust = o.customer || {};
    let name = (cust.name || o.customerName || o.buyerName || '').trim();
    let phone = (cust.phone || o.customerPhone || o.phone || o.whatsapp || '').trim();
    if (!phone && o.custom) {
        const mPhone = o.custom.match(/(?:Phone|WhatsApp|Mobile|Mob):\s*([0-9\+\s\-]{10,15})/i) || o.custom.match(/\b([6-9]\d{9})\b/);
        if (mPhone) phone = mPhone[1].trim();
    }

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    let text = `Hello${name ? ' ' + name : ''}! 👋\nHere is an update on your recent order from *${settings.name || 'Lamination Hub'}*:\n\n🛍️ *Item:* ${o.product}\n🧾 *Order ID:* ${o.id}\n🔄 *Current Status:* ${o.status}\n💰 *Amount:* ₹${o.price}\n\nThank you for shopping with us!`;

    const targetUrl = cleanPhone 
        ? `https://wa.me/91${cleanPhone.slice(-10)}?text=${encodeURIComponent(text)}`
        : `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(targetUrl, '_blank');
}

// 11. Bulk Delete Products
function bulkDeleteProducts() {
    const checkboxes = document.querySelectorAll('.product-checkbox:checked');
    if (checkboxes.length === 0) return alert('Select at least one product to delete.');
    if (!confirm(`Delete ${checkboxes.length} selected product(s)?`)) return;
    const ids = Array.from(checkboxes).map(cb => cb.value);
    products = products.filter(p => !ids.includes(p.id));
    saveData();
    renderAdminProducts();
    renderProducts();
}
function selectAllProducts(cb) {
    document.querySelectorAll('.product-checkbox').forEach(c => c.checked = cb.checked);
}

// 12. Product Reordering
function reorderProduct(idx, dir) {
    const newIdx = idx + dir;
    if (newIdx < 0 || newIdx >= products.length) return;
    [products[idx], products[newIdx]] = [products[newIdx], products[idx]];
    saveData();
    renderAdminProducts();
    renderProducts();
}

// 13. Bulk Edit Products
function openBulkEdit() {
    const checkboxes = document.querySelectorAll('.product-checkbox:checked');
    if (checkboxes.length === 0) return alert('Select at least one product to edit.');
    
    const ids = Array.from(checkboxes).map(cb => cb.value);
    const toEdit = products.filter(p => ids.includes(p.id));
    
    const tbody = document.getElementById('bulk-edit-tbody');
    tbody.innerHTML = '';
    
    toEdit.forEach(p => {
        const catOptions = categories.map(c => `<option value="${c}" ${c === p.category ? 'selected' : ''}>${c}</option>`).join('');
        const safeName = (p.name || '').replace(/"/g, '&quot;');
        tbody.innerHTML += `
            <tr class="hover:bg-gray-50 transition" data-id="${p.id}">
                <td class="p-2"><img src="${p.img || 'https://via.placeholder.com/50'}" class="w-10 h-10 object-cover rounded border"></td>
                <td class="p-2"><input type="text" class="be-name w-full border rounded px-2 py-1.5 text-sm outline-none focus:border-primary" value="${safeName}"></td>
                <td class="p-2"><select class="be-cat w-full border rounded px-2 py-1.5 text-sm outline-none focus:border-primary bg-white">${catOptions}</select></td>
                <td class="p-2"><input type="number" class="be-price w-full border rounded px-2 py-1.5 text-sm outline-none focus:border-primary" value="${p.price}"></td>
                <td class="p-2"><input type="number" class="be-sale w-full border rounded px-2 py-1.5 text-sm outline-none focus:border-primary" value="${p.salePrice || ''}"></td>
                <td class="p-2 text-center"><input type="checkbox" class="be-oos w-5 h-5 accent-red-500" ${p.outOfStock ? 'checked' : ''}></td>
            </tr>
        `;
    });
    
    document.getElementById('bulk-edit-modal').classList.remove('hidden');
}

function closeBulkEdit() {
    document.getElementById('bulk-edit-modal').classList.add('hidden');
}

function saveBulkEdit() {
    const rows = document.querySelectorAll('#bulk-edit-tbody tr');
    rows.forEach(row => {
        const id = row.getAttribute('data-id');
        const pIndex = products.findIndex(p => p.id === id);
        if (pIndex > -1) {
            products[pIndex].name = row.querySelector('.be-name').value.trim();
            products[pIndex].category = row.querySelector('.be-cat').value;
            products[pIndex].price = parseInt(row.querySelector('.be-price').value) || 0;
            products[pIndex].salePrice = parseInt(row.querySelector('.be-sale').value) || null;
            products[pIndex].outOfStock = row.querySelector('.be-oos').checked;
        }
    });
    
    saveData();
    closeBulkEdit();
    renderAdminProducts();
    renderProducts();
    alert('Bulk edit saved successfully!');
}



// ADMIN REVIEWS LOGIC
function renderAdminReviews() {
    const list = document.getElementById('admin-reviews-list');
    if (!list) return;
    list.innerHTML = '';
    if (reviews.length === 0) {
        list.innerHTML = '<p class="text-gray-500">No reviews submitted.</p>';
        return;
    }
    reviews.forEach((r, idx) => {
        const approved = r.approved !== false;
        list.innerHTML += `
            <div class="border rounded-lg p-4 ${approved ? 'bg-gray-50 dark:bg-gray-700' : 'bg-red-50 dark:bg-red-900/20'}">
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <h4 class="font-bold text-gray-800 dark:text-gray-200">${r.name}</h4>
                        <div class="text-xs text-yellow-500">${'⭐'.repeat(r.rating || 5)}</div>
                        <span class="text-xs text-gray-400">${r.date || ''}</span>
                    </div>
                    <div>
                        ${approved ? 
                            `<button onclick="toggleReviewApproval(${idx}, false)" class="text-xs bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200 transition">Hide</button>` : 
                            `<button onclick="toggleReviewApproval(${idx}, true)" class="text-xs bg-green-100 text-green-600 px-3 py-1 rounded hover:bg-green-200 transition">Approve</button>`
                        }
                        <button onclick="deleteReview(${idx})" class="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded ml-2 hover:bg-gray-300 transition">Delete</button>
                    </div>
                </div>
                <p class="text-sm italic text-gray-700 dark:text-gray-300">${r.text}</p>
                ${!approved ? '<p class="text-xs text-red-500 mt-2 font-bold">Pending Approval - Not visible to customers</p>' : ''}
            </div>
        `;
    });
}

function toggleReviewApproval(idx, isApproved) {
    reviews[idx].approved = isApproved;
    saveData();
    renderAdminReviews();
    renderReviews();
}

function deleteReview(idx) {
    if(confirm('Delete this review?')) {
        reviews.splice(idx, 1);
        saveData();
        renderAdminReviews();
        renderReviews();
    }
}

function compressImage(file, maxDimension = 1200, quality = 0.8) {
    return new Promise((resolve) => {
        if (!file || !file.type.startsWith('image/')) return resolve(null);
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                let { width, height } = img;
                if (width > maxDimension || height > maxDimension) {
                    if (width > height) {
                        height = Math.round((height * maxDimension) / width);
                        width = maxDimension;
                    } else {
                        width = Math.round((width * maxDimension) / height);
                        height = maxDimension;
                    }
                }
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.onerror = () => resolve(e.target.result);
            img.src = e.target.result;
        };
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
    });
}

async function handleLivePreview(event) {
    const file = event.target.files[0];
    const overlay = document.getElementById('preview-overlay');
    if (file) {
        const compressed = await compressImage(file);
        if (compressed) {
            overlay.src = compressed;
            overlay.classList.remove('hidden');
            const photoControls = document.getElementById('photo-edit-controls');
            if (photoControls) photoControls.classList.remove('hidden');
            applyPhotoFilter('none', 'Original');
            setPhotoFit('cover');
        }
    } else {
        overlay.classList.add('hidden');
        overlay.src = '';
    }
}
function handleLiveTextPreview(val) {
    const textLayer = document.getElementById('preview-text');
    if (val.trim()) {
        textLayer.textContent = val;
        textLayer.classList.remove('hidden');
    } else {
        textLayer.classList.add('hidden');
    }
}




function toggleWishlist() {
    const drawer = document.getElementById('wishlist-drawer');
    const overlay = document.getElementById('overlay');
    if (drawer.classList.contains('hidden')) {
        drawer.classList.remove('hidden');
        overlay.classList.remove('hidden');
        setTimeout(() => drawer.classList.remove('translate-x-full'), 10);
        renderWishlistItems();
    } else {
        drawer.classList.add('translate-x-full');
        setTimeout(() => {
            drawer.classList.add('hidden');
            if (document.getElementById('cart-drawer').classList.contains('hidden')) overlay.classList.add('hidden');
        }, 300);
    }
}
function renderWishlistItems() {
    const container = document.getElementById('wishlist-items');
    container.innerHTML = '';
    const items = products.filter(p => wishlist.includes(p.id));
    if (items.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center">Your wishlist is empty.</p>';
        return;
    }
    items.forEach(c => {
        const fallbackImg = 'https://placehold.co/80x80/e44c89/white?text=Wish';
        container.innerHTML += `
            <div class="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-100 dark:border-gray-600 cursor-pointer hover:shadow" onclick="openProductModal('${c.id}'); toggleWishlist();">
                <img src="${c.img || fallbackImg}" class="w-16 h-16 object-cover rounded-lg flex-shrink-0">
                <div class="flex-grow">
                    <h4 class="font-bold text-gray-800 dark:text-gray-200 text-sm">${c.name}</h4>
                    <p class="text-primary font-bold text-sm">₹${c.salePrice || c.price}</p>
                </div>
                <button class="text-red-400 hover:text-red-600" onclick="event.stopPropagation(); toggleWishlistProduct('${c.id}'); renderWishlistItems();"><i class="fas fa-trash"></i></button>
            </div>
        `;
    });
}





function addExternalReview() {
    const name = document.getElementById('ext-rev-name').value.trim();
    const rating = parseInt(document.getElementById('ext-rev-rating').value);
    const source = document.getElementById('ext-rev-source').value;
    const text = document.getElementById('ext-rev-text').value.trim();
    
    if (!name || !text) return alert('Enter name and text');
    
    reviews.unshift({ name, text, rating, source, date: new Date().toLocaleDateString(), approved: true });
    saveData();
    
    document.getElementById('ext-rev-name').value = '';
    document.getElementById('ext-rev-text').value = '';
    
    renderAdminReviews();
    renderReviews();
}



// ── AUTO-GENERATE & OPEN BILL VIA URL PARAM (?bill=ORDER_ID) ──
window.addEventListener('DOMContentLoaded', () => {
    try {
        const params = new URLSearchParams(window.location.search);
        const billId = params.get('bill');
        if (billId) {
            setTimeout(() => {
                openCustomerBill(billId);
            }, 600);
        }
        // Auto-open product modal if URL has ?p=PRODUCT_ID or ?product=PRODUCT_ID
        checkUrlForProduct();
    } catch(e) {}
});

// ═════════════════════════════════════════════════════════════════════════════
// ── 🇮🇳 1-TAP HINDI / ENGLISH LANGUAGE SWITCHER SYSTEM ─────────────────────────
// ═════════════════════════════════════════════════════════════════════════════

const I18N = {
    en: {
        langName: 'हिन्दी',
        langFlag: '🇮🇳',
        home: 'Home',
        collections: 'Collections',
        contact: 'Contact',
        trackOrder: 'Track Order',
        wishlist: 'Wishlist',
        cart: 'Cart',
        profile: 'My Profile & Orders',
        startCustomizing: 'Start Customizing',
        freeShipping: 'Free Shipping',
        qualityGuarantee: 'Quality Guarantee',
        fastDelivery: 'Fast Delivery',
        exploreCatalogue: 'Explore Full Catalogue',
        buildWhatsAppOrder: 'Build WhatsApp Order',
        newLaunch: 'NEW LAUNCH',
        releaseNow: 'RELEASE NOW',
        shopNow: 'SHOP NOW',
        colour: 'COLOUR',
        allCategories: 'All Categories',
        searchPlaceholder: 'Search products...',
        aiSuggestions: 'AI Suggestions',
        giftFinder: 'Gift Finder Wizard',
        pdfCatalogue: 'PDF Catalogue',
        sortLatest: '⚡ Latest / Newest First',
        sortNewLaunch: '✨ New Launches First',
        sortPriceLow: '💰 Price: Low to High',
        sortPriceHigh: '💎 Price: High to Low',
        sortNameAZ: '🔤 Name: A to Z',
        addToCart: 'Add to Cart',
        orderNow: 'Order Now',
        customizable: 'Customizable',
        saveText: 'Save',
        unavailable: 'Unavailable',
        popularCategories: 'Popular Gift Categories',
        popularSub: 'Discover our most loved personalized gifts perfect for any occasion',
        comboDeals: 'COMBO DEALS',
        comboSub: 'One combo or total-price offer applies per order — the biggest saving is used.',
        viewCombo: 'VIEW COMBO',
        addComboToOrder: 'Add this combo to order',
        reviewsTitle: 'What Our Customers Say',
        reviewsSub: 'Real reviews from happy customers across Sultanpur and Uttar Pradesh',
        hamperTitle: 'Create a Magical Gift Hamper',
        hamperBtn: 'Build Hamper Now',
        orderViaWhatsApp: 'Order via WhatsApp',
        close: 'Close',
        copyLink: 'Copy Link',
        shareWhatsApp: 'WhatsApp Share',
        shareMore: 'More Options',
        linkCopied: 'Product link copied to clipboard! 📋'
    },
    hi: {
        langName: 'English',
        langFlag: '🇬🇧',
        home: 'होम',
        collections: 'कलेक्शन',
        contact: 'संपर्क करें',
        trackOrder: 'ऑर्डर ट्रैक करें',
        wishlist: 'विशलिस्ट',
        cart: 'कार्ट',
        profile: 'मेरी प्रोफाइल और ऑर्डर्स',
        startCustomizing: 'कस्टमाइज़ करना शुरू करें',
        freeShipping: 'मुफ्त शिपिंग',
        qualityGuarantee: '100% क्वालिटी गारंटी',
        fastDelivery: 'सुलतानपुर फास्ट डिलीवरी',
        exploreCatalogue: 'पूरा कैटलॉग देखें',
        buildWhatsAppOrder: 'व्हाट्सएप ऑर्डर बनाएं',
        newLaunch: '✦ नया लॉन्च ✦',
        releaseNow: 'नया कलेक्शन उपलब्ध',
        shopNow: 'अभी खरीदें',
        colour: 'कलर / रंग',
        allCategories: 'सभी कैटेगरी',
        searchPlaceholder: 'गिफ्ट्स या प्रोडक्ट्स खोजें...',
        aiSuggestions: 'एआई सुझाव',
        giftFinder: 'गिफ्ट खोजें',
        pdfCatalogue: 'पीडीएफ कैटलॉग',
        sortLatest: '⚡ नए प्रोडक्ट्स पहले',
        sortNewLaunch: '✨ नए लॉन्च पहले',
        sortPriceLow: '💰 कम से ज्यादा कीमत',
        sortPriceHigh: '💎 ज्यादा से कम कीमत',
        sortNameAZ: '🔤 नाम: A से Z',
        addToCart: 'कार्ट में जोड़ें',
        orderNow: 'अभी ऑर्डर करें',
        customizable: 'कस्टमाइज़ेबल',
        saveText: 'बचत',
        unavailable: 'स्टॉक में नहीं',
        popularCategories: 'लोकप्रिय गिफ्ट्स और फोटो प्रोडक्ट्स',
        popularSub: 'सुलतानपुर में आपके अपनों के लिए खूबसूरत और यादगार पर्सनलाइज्ड गिफ्ट्स',
        comboDeals: 'कॉम्बो ऑफर्स',
        comboSub: 'किफायती कॉम्बो सेट — एक ऑर्डर पर सबसे बड़ी छूट स्वतः लागू होती है।',
        viewCombo: 'कॉम्बो देखें',
        addComboToOrder: 'यह कॉम्बो ऑर्डर में जोड़ें',
        reviewsTitle: 'ग्राहकों की सच्ची राय',
        reviewsSub: 'सुलतानपुर और उत्तर प्रदेश के संतुष्ट ग्राहकों के अनुभव',
        hamperTitle: 'जादुई गिफ्ट हैंपर तैयार करें',
        hamperBtn: 'हैम्पर अभी बनाएं',
        orderViaWhatsApp: 'व्हाट्सएप पर ऑर्डर करें',
        close: 'बंद करें',
        copyLink: 'लिंक कॉपी करें',
        shareWhatsApp: 'व्हाट्सएप पर शेयर करें',
        shareMore: 'अन्य शेयर विकल्प',
        linkCopied: 'प्रोडक्ट लिंक कॉपी हो गया! 📋'
    }
};

let currentLang = 'en';
try { currentLang = localStorage.getItem('lh_lang') || 'en'; } catch(e){}

function t(key, fallback = '') {
    if (I18N[currentLang] && I18N[currentLang][key]) return I18N[currentLang][key];
    if (I18N.en && I18N.en[key]) return I18N.en[key];
    return fallback || key;
}

function setLanguage(lang) {
    currentLang = (lang === 'hi') ? 'hi' : 'en';
    try { localStorage.setItem('lh_lang', currentLang); } catch(e){}
    applyLanguage();
}

function toggleLanguage() {
    setLanguage(currentLang === 'en' ? 'hi' : 'en');
}

function applyLanguage() {
    const isHi = currentLang === 'hi';

    const btnTextDesk = document.getElementById('lang-btn-text');
    const btnFlagDesk = document.getElementById('lang-btn-flag');
    const btnTextMob = document.getElementById('lang-btn-text-mob');
    const btnFlagMob = document.getElementById('lang-btn-flag-mob');

    if (btnTextDesk) btnTextDesk.textContent = isHi ? 'English' : 'हिन्दी';
    if (btnFlagDesk) btnFlagDesk.textContent = isHi ? '🇬🇧' : '🇮🇳';
    if (btnTextMob) btnTextMob.textContent = isHi ? 'EN' : 'हिन्दी';
    if (btnFlagMob) btnFlagMob.textContent = isHi ? '🇬🇧' : '🇮🇳';

    if (typeof document !== 'undefined' && document.querySelectorAll) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const k = el.getAttribute('data-i18n');
            if (k && I18N[currentLang] && I18N[currentLang][k]) {
                el.textContent = I18N[currentLang][k];
            }
        });
        const searchInput = document.getElementById('search-input');
        if (searchInput) searchInput.placeholder = t('searchPlaceholder');

        if (document.body) {
            if (isHi) document.body.classList.add('font-hindi');
            else document.body.classList.remove('font-hindi');
        }
    }
}


// ═════════════════════════════════════════════════════════════════════════════
// ── 🎆 FESTIVAL & SEASONAL ATMOSPHERE ENGINE (Admin Toggle) ─────────────────
// ═════════════════════════════════════════════════════════════════════════════

const FESTIVAL_CONFIGS = {
    none: { name: 'Normal', icon: '', bannerBg: '', defaultMsg: '' },
    diwali: {
        name: 'Diwali',
        icon: '🪔',
        bannerBg: 'bg-gradient-to-r from-amber-600 via-orange-500 to-yellow-600',
        defaultMsg: '🪔 शुभ दीपावली! Festive Special: Flat 15% OFF on Custom Photo Frames & 24h Express Sultanpur Delivery!'
    },
    valentines: {
        name: 'Valentines',
        icon: '💖',
        bannerBg: 'bg-gradient-to-r from-pink-600 via-rose-500 to-red-600',
        defaultMsg: '💖 Valentine’s Week Special: Express Delivery on Personalized Couple Pillows, Mugs & Photo Frames!'
    },
    newyear: {
        name: 'New Year',
        icon: '❄️',
        bannerBg: 'bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700',
        defaultMsg: '🎉 Happy New Year & Winter Festival! Flat Discounts on All Personalized Gifting & Sublimation Items!'
    },
    holi: {
        name: 'Holi',
        icon: '🎨',
        bannerBg: 'bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500',
        defaultMsg: '🎨 Happy Holi! Vibrant Custom Printed T-Shirts, Magic Mugs & Frames at Festive Discount Prices!'
    }
};

let festivalAnimationId = null;
let festivalParticles = [];

function applyFestivalAtmosphere() {
    const theme = (settings && settings.festivalTheme) ? settings.festivalTheme : 'none';
    const bannerEl = document.getElementById('festival-top-banner');
    const bannerText = document.getElementById('festival-banner-text');
    const bannerIcon = document.getElementById('festival-banner-icon');
    const pill = document.getElementById('festival-active-pill');

    if (pill) {
        if (theme && theme !== 'none') {
            pill.textContent = (FESTIVAL_CONFIGS[theme] ? FESTIVAL_CONFIGS[theme].icon + ' ' + FESTIVAL_CONFIGS[theme].name : 'ACTIVE');
            pill.className = 'text-[10px] font-black px-2.5 py-0.5 rounded-full bg-amber-500 text-white uppercase shadow-sm';
        } else {
            pill.textContent = 'OFF';
            pill.className = 'text-[10px] font-black px-2.5 py-0.5 rounded-full bg-gray-200 text-gray-700 uppercase';
        }
    }

    if (!theme || theme === 'none') {
        if (bannerEl) bannerEl.classList.add('hidden');
        stopFestivalParticles();
        return;
    }

    const cfg = FESTIVAL_CONFIGS[theme] || FESTIVAL_CONFIGS.none;
    if (bannerEl) {
        bannerEl.className = `${cfg.bannerBg} py-2 px-4 text-center text-xs sm:text-sm font-extrabold text-white shadow-md relative z-50 flex items-center justify-center gap-2 tracking-wide`;
        if (bannerIcon) bannerIcon.textContent = cfg.icon;
        if (bannerText) bannerText.textContent = (settings && settings.festivalBanner && settings.festivalBanner.trim()) ? settings.festivalBanner.trim() : cfg.defaultMsg;
        bannerEl.classList.remove('hidden');
    }

    startFestivalParticles(theme);
}

function previewFestivalAtmosphere(theme) {
    if (!settings) settings = {};
    settings.festivalTheme = theme;
    applyFestivalAtmosphere();
}

function stopFestivalParticles() {
    if (festivalAnimationId) {
        if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(festivalAnimationId);
        festivalAnimationId = null;
    }
    const canvas = document.getElementById('festival-canvas');
    if (canvas) {
        canvas.classList.add('hidden');
        const ctx = canvas.getContext ? canvas.getContext('2d') : null;
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    festivalParticles = [];
}

function startFestivalParticles(theme) {
    stopFestivalParticles();
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const canvas = document.getElementById('festival-canvas');
    if (!canvas || !canvas.getContext) return;

    canvas.classList.remove('hidden');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth || 1200;
    let height = canvas.height = window.innerHeight || 800;

    const onResize = () => {
        if (canvas) {
            width = canvas.width = window.innerWidth || 1200;
            height = canvas.height = window.innerHeight || 800;
        }
    };
    window.addEventListener('resize', onResize);

    const count = 36;
    festivalParticles = [];
    for (let i = 0; i < count; i++) {
        festivalParticles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 14 + 10,
            speedY: theme === 'diwali' ? -(Math.random() * 0.8 + 0.4) : (Math.random() * 1.2 + 0.6),
            speedX: (Math.random() - 0.5) * 0.8,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.04,
            opacity: Math.random() * 0.6 + 0.35,
            hue: Math.floor(Math.random() * 360)
        });
    }

    function renderLoop() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < festivalParticles.length; i++) {
            const p = festivalParticles[i];
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotSpeed;

            // Boundaries
            if (theme === 'diwali') {
                if (p.y < -30) { p.y = height + 30; p.x = Math.random() * width; }
            } else {
                if (p.y > height + 30) { p.y = -30; p.x = Math.random() * width; }
            }
            if (p.x < -30) p.x = width + 30;
            if (p.x > width + 30) p.x = -30;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.globalAlpha = p.opacity;

            if (theme === 'diwali') {
                // Golden Diya / Sparkler
                ctx.font = `${p.size}px sans-serif`;
                ctx.fillText(i % 3 === 0 ? '🪔' : (i % 3 === 1 ? '✨' : '⭐'), 0, 0);
            } else if (theme === 'valentines') {
                // Floating Heart / Petal
                ctx.font = `${p.size}px sans-serif`;
                ctx.fillText(i % 2 === 0 ? '💖' : '🌸', 0, 0);
            } else if (theme === 'newyear') {
                // White Snowflake / Star
                ctx.font = `${p.size}px sans-serif`;
                ctx.fillText(i % 2 === 0 ? '❄️' : '✨', 0, 0);
            } else if (theme === 'holi') {
                // Colored Holi dust particle
                ctx.fillStyle = `hsl(${p.hue}, 90%, 55%)`;
                ctx.beginPath();
                ctx.arc(0, 0, p.size / 3, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }

        festivalAnimationId = requestAnimationFrame(renderLoop);
    }

    festivalAnimationId = requestAnimationFrame(renderLoop);
}


// ═════════════════════════════════════════════════════════════════════════════
// ── 📄 1-CLICK PDF PRODUCT CATALOGUE & EXCEL/CSV EXPORT ──────────────────────
// ═════════════════════════════════════════════════════════════════════════════

function openCatalogueExportModal() {
    const modal = document.getElementById('catalogue-export-modal');
    if (!modal) return;
    const countEl = document.getElementById('export-modal-count');
    let prodsList = (typeof products !== 'undefined' && Array.isArray(products) && products.length > 0)
        ? products
        : safeJSONParse('lh_products', typeof DEFAULT_PRODUCTS !== 'undefined' ? DEFAULT_PRODUCTS : []);
    const liveProds = prodsList.filter(p => !p.hidden);
    if (countEl) countEl.textContent = `${liveProds.length} live products`;
    const phoneEl = document.getElementById('export-modal-phone');
    if (phoneEl) phoneEl.textContent = getStoreFormattedPhone();
    modal.classList.remove('hidden');
}

function closeCatalogueExportModal() {
    const modal = document.getElementById('catalogue-export-modal');
    if (modal) modal.classList.add('hidden');
}

function downloadStoreCataloguePDF() {
    closeCatalogueExportModal();
    let prodsList = (typeof products !== 'undefined' && Array.isArray(products) && products.length > 0)
        ? products
        : safeJSONParse('lh_products', typeof DEFAULT_PRODUCTS !== 'undefined' ? DEFAULT_PRODUCTS : []);
    const liveProds = prodsList.filter(p => !p.hidden);
    if (liveProds.length === 0) return alert('No products available in catalogue.');

    const waNum = (settings && settings.wa) ? settings.wa : '918726195000';
    const storeName = (settings && settings.name) ? settings.name : 'Lamination Hub';
    const storePhone = getStoreFormattedPhone();
    const logoUrl = (settings && settings.logo) ? settings.logo : 'logo.jpg';
    const currentDate = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

    // Build printable document
    let html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>${storeName} - Product Catalogue & Price List</title>
    <style>
        @page { size: A4 portrait; margin: 10mm; }
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #1f2937; margin: 0; padding: 10px; background: #fff; }
        .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #e44c89; padding-bottom: 12px; margin-bottom: 16px; }
        .brand-title { font-size: 26px; font-weight: 900; color: #e44c89; margin: 0; text-transform: uppercase; letter-spacing: 1px; }
        .brand-subtitle { font-size: 11px; color: #6b7280; margin-top: 3px; font-weight: 600; }
        .contact-info { text-align: right; font-size: 11px; color: #374151; line-height: 1.4; }
        .catalog-meta { background: #fdf2f8; border-left: 4px solid #e44c89; padding: 8px 12px; margin-bottom: 20px; font-size: 12px; color: #831843; font-weight: 600; display: flex; justify-content: space-between; }
        .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        .card { border: 1px solid #e5e7eb; border-radius: 12px; padding: 10px; page-break-inside: avoid; display: flex; flex-col; justify-content: space-between; background: #fafafa; }
        .card-img-wrap { width: 100%; height: 140px; overflow: hidden; border-radius: 8px; background: #fff; display: flex; align-items: center; justify-content: center; margin-bottom: 8px; }
        .card-img { max-width: 100%; max-height: 100%; object-fit: contain; }
        .card-cat { font-size: 9px; text-transform: uppercase; font-weight: 700; color: #9ca3af; letter-spacing: 0.5px; }
        .card-name { font-size: 13px; font-weight: 800; color: #111827; margin: 3px 0 6px 0; line-height: 1.25; min-height: 32px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .price-row { display: flex; align-items: baseline; justify-content: space-between; margin-top: auto; padding-top: 6px; border-top: 1px dashed #e5e7eb; }
        .price { font-size: 16px; font-weight: 900; color: #e44c89; }
        .orig-price { font-size: 11px; text-decoration: line-through; color: #9ca3af; margin-left: 4px; }
        .badge { font-size: 9px; font-weight: 800; padding: 2px 6px; border-radius: 10px; text-transform: uppercase; }
        .badge-launch { background: #fef3c7; color: #b45309; border: 1px solid #fde68a; }
        .footer { margin-top: 24px; padding-top: 12px; border-top: 2px solid #e5e7eb; text-align: center; font-size: 11px; color: #6b7280; page-break-inside: avoid; }
        @media print {
            .no-print { display: none !important; }
        }
    </style>
</head>
<body>
    <div class="header">
        <div>
            <h1 class="brand-title">${storeName}</h1>
            <div class="brand-subtitle">PREMIER CUSTOMIZED GIFTS & SUBLIMATION PRINTING STUDIO</div>
        </div>
        <div class="contact-info">
            <div><strong>WhatsApp:</strong> +${waNum}</div>
            <div><strong>Phone:</strong> ${storePhone}</div>
            <div><strong>Location:</strong> Sultanpur, Uttar Pradesh</div>
        </div>
    </div>

    <div class="catalog-meta">
        <span>📄 Complete Product Catalogue & Price List (${liveProds.length} Products)</span>
        <span>Date: ${currentDate}</span>
    </div>

    <div class="grid">`;

    liveProds.forEach(p => {
        const origPrice = Number(p.price) || 0;
        const salePrice = p.salePrice ? Number(p.salePrice) : 0;
        const finalPrice = salePrice > 0 ? salePrice : origPrice;
        const img = p.img || 'https://placehold.co/200x200/e44c89/white?text=Product';

        html += `
        <div class="card">
            <div>
                <div class="card-img-wrap">
                    <img class="card-img" src="${img}" alt="${p.name}">
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="card-cat">${p.category || 'GIFT'}</span>
                    ${p.newLaunch ? '<span class="badge badge-launch">NEW LAUNCH</span>' : ''}
                </div>
                <div class="card-name">${p.name}</div>
            </div>
            <div class="price-row">
                <div>
                    <span class="price">₹${finalPrice}</span>
                    ${salePrice > 0 ? `<span class="orig-price">₹${origPrice}</span>` : ''}
                </div>
                <span style="font-size: 10px; color: #059669; font-weight: 700;">Code: ${p.code || p.id}</span>
            </div>
        </div>`;
    });

    html += `
    </div>
    <div class="footer">
        <p><strong>LAMINATION HUB</strong> &bull; Custom Sublimation Mugs, LED Photo Frames, Pillows & Gifts &bull; Fast Sultanpur Delivery</p>
        <p style="font-size: 10px; margin-top: 4px;">To place orders, message us on WhatsApp: <strong>+${waNum}</strong> or visit our online store.</p>
    </div>
</body>
</html>`;

    const printWin = window.open('', '_blank');
    if (!printWin) {
        return alert('Please allow popups to open and print the PDF Catalogue.');
    }
    printWin.document.open();
    printWin.document.write(html);
    printWin.document.close();
    printWin.focus();
    setTimeout(() => {
        try { printWin.print(); } catch(e){}
    }, 600);
}

function downloadStoreCatalogueCSV() {
    closeCatalogueExportModal();
    let prodsList = (typeof products !== 'undefined' && Array.isArray(products) && products.length > 0)
        ? products
        : safeJSONParse('lh_products', typeof DEFAULT_PRODUCTS !== 'undefined' ? DEFAULT_PRODUCTS : []);
    const liveProds = prodsList.filter(p => !p.hidden);
    if (liveProds.length === 0) return alert('No products available to export.');

    let csv = "Product ID,Product Code,Product Name,Category,Original Price (INR),Sale Price (INR),Discount Amount,Customizable,New Launch,Image URL,Share Link\n";

    liveProds.forEach(p => {
        const origPrice = Number(p.price) || 0;
        const salePrice = p.salePrice ? Number(p.salePrice) : 0;
        const finalPrice = salePrice > 0 ? salePrice : origPrice;
        const discount = (salePrice > 0 && origPrice > salePrice) ? (origPrice - salePrice) : 0;
        const name = `"${(p.name || '').replace(/"/g, '""')}"`;
        const cat = `"${(p.category || '').replace(/"/g, '""')}"`;
        const code = `"${(p.code || p.id || '').replace(/"/g, '""')}"`;
        const link = (typeof getProductShareUrl === 'function') ? getProductShareUrl(p.id) : `http://localhost:3000/?p=${p.id}`;

        csv += `${p.id},${code},${name},${cat},${origPrice},${finalPrice},${discount},${p.custom ? 'Yes' : 'No'},${p.newLaunch ? 'Yes' : 'No'},"${p.img || ''}","${link}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Lamination_Hub_Catalogue_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}


// ═════════════════════════════════════════════════════════════════════════════
// ── 🔄 360° INTERACTIVE 3D PRODUCT PREVIEW ──────────────────────────────────
// ═════════════════════════════════════════════════════════════════════════════

let rot360X = -5;
let rot360Y = 15;
let zoom360Scale = 1;
let isDragging360 = false;
let start360X = 0;
let start360Y = 0;
let is360AutoSpinning = false;
let autoSpin360ReqId = null;
let active360Product = null;
let active360FrameStyle = 'wood';

// Drive URL & texture helpers for 360 / AR modules
if (typeof driveMetaCache === 'undefined') {
    var driveMetaCache = {};
}

if (typeof extractDriveId !== 'function') {
    var extractDriveId = function(url) {
        if (!url || typeof url !== 'string') return null;
        url = url.trim();
        if (!url.includes('google') && !url.includes('drive-proxy')) return null;
        const m = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
                  url.match(/\/d\/([a-zA-Z0-9_-]+)/) ||
                  url.match(/[?&]id=([a-zA-Z0-9_-]+)/) ||
                  url.match(/google\.com\/uc\?.*id=([a-zA-Z0-9_-]+)/) ||
                  url.match(/drive\.google\.com\/.*\/([a-zA-Z0-9_-]{20,})/);
        return m ? m[1] : null;
    };
}
if (typeof formatDriveUrl !== 'function') {
    var formatDriveUrl = function(url) {
        if (!url || typeof url !== 'string') return '';
        url = url.trim();
        if (url.includes('/api/drive-proxy')) return url;
        const driveId = extractDriveId(url);
        if (driveId) {
            return 'https://lh3.googleusercontent.com/d/' + driveId;
        }
        return url;
    };
}

function handleProductImgFallback(imgEl, fallbackUrl) {
    if (!imgEl) return;
    const raw = (imgEl.dataset && imgEl.dataset.origSrc) ? imgEl.dataset.origSrc : (imgEl.src || '');
    const dId = typeof extractDriveId === 'function' ? extractDriveId(raw) : null;
    const step = imgEl.dataset ? (imgEl.dataset.fbStep || '') : '2';

    if (dId && step === '') {
        if (imgEl.dataset) imgEl.dataset.fbStep = '1';
        imgEl.src = 'https://drive.google.com/thumbnail?id=' + dId + '&sz=w1000';
        return;
    }
    if (dId && step === '1' && typeof window !== 'undefined' && window.location && window.location.protocol.startsWith('http')) {
        if (imgEl.dataset) imgEl.dataset.fbStep = '2';
        imgEl.src = '/api/drive-proxy?id=' + dId;
        return;
    }
    imgEl.onerror = null;
    if (fallbackUrl) imgEl.src = fallbackUrl;
}

if (typeof driveMetaInFlight === 'undefined') {
    var driveMetaInFlight = {};
}
if (typeof driveBlobUrlCache === 'undefined') {
    var driveBlobUrlCache = {};
}
if (typeof driveBlobInFlight === 'undefined') {
    var driveBlobInFlight = {};
}

function isLocalProxyAvailable() {
    if (typeof window === 'undefined' || !window.location) return false;
    const h = window.location.hostname || '';
    const p = window.location.port || '';
    const proto = window.location.protocol || '';
    return proto.startsWith('http') && (h === 'localhost' || h === '127.0.0.1') && (!p || p === '3000');
}

function getGlbDriveModelUrl(driveId) {
    if (!driveId) return '';
    if (driveBlobUrlCache[driveId]) return driveBlobUrlCache[driveId];
    if (isLocalProxyAvailable()) {
        return '/api/drive-proxy?id=' + driveId + '&type=glb';
    }
    return 'uploads/models/drive_' + driveId + '.glb';
}

const FIREBASE_GLB_BASE_URL = 'https://lamination-hub-22f6f-default-rtdb.asia-southeast1.firebasedatabase.app';

function decodeBase64ToGlbBlobUrl(base64Str, mime = 'model/gltf-binary') {
    const clean = String(base64Str || '').replace(/^data:[^;]*;base64,/i, '').trim();
    const binStr = atob(clean);
    const bytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
    return URL.createObjectURL(new Blob([bytes], { type: mime }));
}

async function fetchFirebaseGlbAsBlobUrl(modelKey, driveIdForCache = null) {
    if (!modelKey) return null;
    if (driveBlobUrlCache[modelKey]) return driveBlobUrlCache[modelKey];
    if (driveIdForCache && driveBlobUrlCache[driveIdForCache]) return driveBlobUrlCache[driveIdForCache];
    if (driveBlobInFlight[modelKey]) return driveBlobInFlight[modelKey];
    if (typeof fetch !== 'function' || typeof Blob === 'undefined' || typeof atob !== 'function') return null;

    const req = (async () => {
        try {
            const res = await fetch(FIREBASE_GLB_BASE_URL + '/glbModels/' + encodeURIComponent(modelKey) + '.json');
            if (!res.ok) return null;
            const b64 = await res.json();
            if (!b64 || typeof b64 !== 'string' || b64.length < 16) return null;
            const blobUrl = decodeBase64ToGlbBlobUrl(b64, 'model/gltf-binary');
            driveBlobUrlCache[modelKey] = blobUrl;
            if (driveIdForCache) {
                driveBlobUrlCache[driveIdForCache] = blobUrl;
                driveMetaCache[driveIdForCache] = { id: driveIdForCache, ok: true, isGlb: true, blobUrl };
            }
            return blobUrl;
        } catch (e) {}
        return null;
    })().finally(() => {
        delete driveBlobInFlight[modelKey];
    });
    driveBlobInFlight[modelKey] = req;
    return req;
}

async function fetchDriveGlbAsBlobUrl(driveId, forceGlb = false) {
    if (!driveId) return null;
    if (driveBlobUrlCache[driveId]) return driveBlobUrlCache[driveId];
    if (driveBlobInFlight[driveId]) return driveBlobInFlight[driveId];
    if (typeof fetch !== 'function' || typeof Blob === 'undefined' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') return null;

    const req = (async () => {
        // 1) Fast CORS-safe fetch from Firebase glbModels cloud cache (works everywhere on mobile/GitHub Pages)
        const fbBlob = await fetchFirebaseGlbAsBlobUrl('drive_' + driveId, driveId);
        if (fbBlob) return fbBlob;

        // 2) Fallback: static hosted file or direct Google Drive CORS
        const candidates = [];
        if (!isLocalProxyAvailable()) {
            candidates.push('uploads/models/drive_' + encodeURIComponent(driveId) + '.glb');
        }
        candidates.push('https://drive.usercontent.google.com/download?id=' + encodeURIComponent(driveId) + '&export=download&confirm=t');
        for (const url of candidates) {
            try {
                const res = await fetch(url, { mode: 'cors' });
                if (!res.ok) continue;
                const ct = (res.headers.get('content-type') || '').toLowerCase();
                if (ct.includes('text/html')) continue;
                const buf = await res.arrayBuffer();
                const u8 = new Uint8Array(buf);
                if (u8.length < 16) continue;
                const isGlbMagic = u8[0] === 0x67 && u8[1] === 0x6C && u8[2] === 0x54 && u8[3] === 0x46;
                let headText = '';
                if (!isGlbMagic && typeof TextDecoder === 'function') {
                    headText = new TextDecoder().decode(u8.slice(0, 128)).trim();
                }
                const isGltfJson = headText.startsWith('{') && headText.includes('"asset"');
                const isHtml = headText.startsWith('<');
                if (isHtml) continue;
                if (isGlbMagic || isGltfJson || forceGlb) {
                    const mime = isGltfJson ? 'model/gltf+json' : 'model/gltf-binary';
                    const blobUrl = URL.createObjectURL(new Blob([buf], { type: mime }));
                    driveBlobUrlCache[driveId] = blobUrl;
                    driveMetaCache[driveId] = { id: driveId, ok: true, isGlb: true, blobUrl };
                    return blobUrl;
                }
                driveMetaCache[driveId] = { id: driveId, ok: true, isGlb: false, isImage: true };
                return null;
            } catch (e) {}
        }
        return null;
    })().finally(() => {
        delete driveBlobInFlight[driveId];
    });
    driveBlobInFlight[driveId] = req;
    return req;
}

async function fetchDriveMeta(driveId) {
    if (!driveId) return null;
    if (driveMetaCache[driveId]) return driveMetaCache[driveId];
    if (driveMetaInFlight[driveId]) return driveMetaInFlight[driveId];
    if (typeof window === 'undefined' || !window.location || typeof fetch !== 'function') return null;

    const reqPromise = (async () => {
        if (!isLocalProxyAvailable()) {
            const blobUrl = await fetchDriveGlbAsBlobUrl(driveId, false);
            if (blobUrl) return driveMetaCache[driveId];
            return driveMetaCache[driveId] || null;
        }
        const urls = window.location.protocol === 'file:'
            ? ['http://localhost:3000/api/drive-meta?id=' + encodeURIComponent(driveId)]
            : ['/api/drive-meta?id=' + encodeURIComponent(driveId), 'http://localhost:3000/api/drive-meta?id=' + encodeURIComponent(driveId)];
        for (const u of urls) {
            try {
                const res = await fetch(u);
                if (!res.ok) continue;
                const data = await res.json();
                if (data && data.ok) {
                    driveMetaCache[driveId] = data;
                    return data;
                }
            } catch (e) {}
        }
        return null;
    })().finally(() => {
        delete driveMetaInFlight[driveId];
    });
    driveMetaInFlight[driveId] = reqPromise;
    return reqPromise;
}

function getSyncResolved360Source(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return '';
    const trimmed = normalizeGlbDataUrl(rawUrl.trim());
    const driveId = extractDriveId(trimmed);
    if (isGlbModel(trimmed)) {
        if (driveId) return getGlbDriveModelUrl(driveId);
        return trimmed;
    }
    if (driveId) {
        if (driveMetaCache[driveId] && driveMetaCache[driveId].isGlb) {
            return getGlbDriveModelUrl(driveId);
        }
        return 'https://lh3.googleusercontent.com/d/' + driveId;
    }
    return trimmed;
}

function getCorsSafeTextureUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return '';
    const trimmed = rawUrl.trim();
    if (trimmed.startsWith('data:') || trimmed.startsWith('blob:') || trimmed.startsWith('/')) return trimmed;
    const driveId = extractDriveId(trimmed);
    if (driveId) return '/api/drive-proxy?id=' + driveId;
    return trimmed;
}

function applyImageWithDriveFallback(imgEl, rawSrc, fallbackImgUrl) {
    if (!imgEl) return;
    if (imgEl.dataset) delete imgEl.dataset.fallbackTried;
    imgEl.src = formatDriveUrl(rawSrc);
    imgEl.onerror = function() {
        const dId = extractDriveId(rawSrc);
        if (dId && (!this.dataset || !this.dataset.fallbackTried)) {
            if (this.dataset) this.dataset.fallbackTried = '1';
            this.src = 'https://drive.google.com/thumbnail?id=' + dId + '&sz=w1600';
        } else if (dId && this.dataset && this.dataset.fallbackTried === '1') {
            this.dataset.fallbackTried = '2';
            this.src = '/api/drive-proxy?id=' + dId;
        } else if (fallbackImgUrl && formatDriveUrl(fallbackImgUrl) !== this.src) {
            this.onerror = null;
            this.src = formatDriveUrl(fallbackImgUrl);
        }
    };
}

function getPrintableMugMaterial(modelViewer) {
    if (!modelViewer || !modelViewer.model || !modelViewer.model.materials) return null;
    return modelViewer.model.materials.find(m => m.name === 'Print_Area') ||
           modelViewer.model.materials.find(m => m.pbrMetallicRoughness && m.pbrMetallicRoughness.baseColorTexture);
}

function applyTextureToMugModel(modelViewer, rawImgSrc, onFallback, waitForLoad = false) {
    if (!modelViewer || !rawImgSrc) {
        if (typeof onFallback === 'function') onFallback();
        return;
    }
    const reqId = String(Date.now()) + '_' + Math.random();
    if (modelViewer.dataset) modelViewer.dataset.texReqId = reqId;
    const texUrl = getCorsSafeTextureUrl(rawImgSrc);

    const applyTex = async () => {
        if (modelViewer.dataset && modelViewer.dataset.texReqId !== reqId) return;
        try {
            const mat = getPrintableMugMaterial(modelViewer);
            if (!mat || !mat.pbrMetallicRoughness || !mat.pbrMetallicRoughness.baseColorTexture) {
                if (typeof onFallback === 'function') onFallback();
                return;
            }
            const texture = await modelViewer.createTexture(texUrl);
            if (modelViewer.dataset && modelViewer.dataset.texReqId !== reqId) return;
            mat.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
        } catch (e) {
            console.warn('Could not apply texture to 3D mug:', e);
            if (typeof onFallback === 'function') onFallback();
        }
    };

    if (!waitForLoad && modelViewer.loaded && modelViewer.model) {
        applyTex();
    } else if (typeof modelViewer.addEventListener === 'function') {
        modelViewer.addEventListener('load', applyTex, { once: true });
    }
}

function open360Spotlight() {
    let p = null;
    if (typeof spotlightProducts !== 'undefined' && spotlightProducts[currentSpotlightIndex]) {
        p = spotlightProducts[currentSpotlightIndex];
    } else if (typeof activeProduct !== 'undefined') {
        p = activeProduct;
    }
    if (p && !isProduct360Available(p)) {
        return alert('360° View is only available for products with an uploaded 360° photo or .glb model.');
    }
    if (p) open360Modal(p.id);
    else open360Modal();
}

function normalizeGlbDataUrl(src, forceGlb = false) {
    if (!src || typeof src !== 'string') return '';
    const trimmed = src.trim();
    if (/^data:[^;]*;base64,Z2xURg/.test(trimmed)) {
        return trimmed.replace(/^data:[^;]*;base64,/i, 'data:model/gltf-binary;base64,');
    }
    if (forceGlb && /^data:application\/octet-stream;base64,/i.test(trimmed)) {
        return trimmed.replace(/^data:application\/octet-stream;base64,/i, 'data:model/gltf-binary;base64,');
    }
    return trimmed;
}

function isGlbModel(src) {
    if (!src) return false;
    const raw = String(src).trim();
    if (/;base64,Z2xURg/.test(raw) || raw.startsWith('firebase-glb:')) return true;
    if (typeof driveBlobUrlCache !== 'undefined' && raw.startsWith('blob:') && Object.values(driveBlobUrlCache).includes(raw)) {
        return true;
    }
    const s = raw.toLowerCase();
    if (s.endsWith('.glb') || s.endsWith('.gltf') || s.includes('.glb?') || s.includes('.gltf?') ||
        s.startsWith('data:model/gltf-binary') || s.startsWith('data:model/gltf+json') ||
        s.includes('model/gltf') || s.includes('.glb') ||
        (s.includes('drive-proxy') && s.includes('type=glb'))) {
        return true;
    }
    if (typeof extractDriveId === 'function' && typeof driveMetaCache !== 'undefined') {
        const dId = extractDriveId(raw);
        if (dId && driveMetaCache[dId] && driveMetaCache[dId].isGlb) return true;
    }
    return false;
}

function open360Modal(productId) {
    let p = null;
    if (productId) {
        p = products.find(x => String(x.id) === String(productId));
    }
    if (!p) p = activeProduct;
    if (!p && typeof active360Product !== 'undefined' && active360Product) p = active360Product;
    if (!p && products.length > 0) p = products[0];
    if (!p) return alert('No product selected for 360° preview.');

    // Only allow 360 view if a 360 photo is uploaded for this product (or admin)
    const has360Img = Boolean((p.photo360 && p.photo360.trim() !== '') || p.liveUploaded360);
    if (!has360Img && !(typeof isAdminLoggedIn === 'function' && isAdminLoggedIn())) {
        return alert('360° 3D Preview is only available for products with an uploaded 360° photo.');
    }

    active360Product = p;

    // Set modal titles
    const titleEl = document.getElementById('modal-360-title');
    const subEl = document.getElementById('modal-360-subtitle');
    if (titleEl) titleEl.textContent = `${p.name} - 360° 3D Preview`;
    if (subEl) subEl.innerHTML = `Interactive 3D Preview &bull; ${p.category || 'Customized Gift'} &bull; Drag to Rotate`;

    // Determine preview image / model (prefer live uploaded, product's photo360, or live custom preview if active)
    const previewOverlay = document.getElementById('preview-overlay');
    const customOverlaySrc = (previewOverlay && !previewOverlay.classList.contains('hidden') && previewOverlay.src) ? previewOverlay.src : '';
    let rawSrc = p.liveUploaded360 || p.photo360 || customOverlaySrc || p.img || 'https://placehold.co/400x400/e44c89/white?text=Preview';
    let previewImgSrc = getSyncResolved360Source(rawSrc);

    const cat = (p.category || '').toLowerCase();
    const name = (p.name || '').toLowerCase();
    const isMug = cat.includes('mug') || name.includes('mug');
    const isPillow = cat.includes('pillow') || cat.includes('cushion') || name.includes('pillow') || name.includes('cushion');

    const modelViewer = document.getElementById('model-viewer-360');
    const perspStage = document.getElementById('perspective-stage-360');
    const css3DWrapper = document.getElementById('object-360-wrapper');
    const frameContainer = document.getElementById('render-360-frame');
    const mugContainer = document.getElementById('render-360-mug');
    const pillowContainer = document.getElementById('render-360-pillow');

    const glbLoader = document.getElementById('loader-360-glb');
    const glbErrorBox = document.getElementById('error-360-glb');
    const modal = document.getElementById('product-360-modal');
    if (modal) modal.classList.remove('hidden');

    const show2DCssFallback = () => {
        if (glbLoader) glbLoader.classList.add('hidden');
        if (glbErrorBox) glbErrorBox.classList.add('hidden');
        if (modelViewer) {
            modelViewer.classList.add('hidden');
            modelViewer.autoRotate = false;
            if (typeof modelViewer.removeAttribute === 'function') modelViewer.removeAttribute('src');
            else modelViewer.src = '';
        }
        if (perspStage) perspStage.classList.remove('hidden');
        if (css3DWrapper) css3DWrapper.classList.remove('hidden');
        if (isMug) {
            if (frameContainer) frameContainer.classList.add('hidden');
            if (pillowContainer) pillowContainer.classList.add('hidden');
            if (mugContainer) mugContainer.classList.remove('hidden');
            applyImageWithDriveFallback(document.getElementById('img-360-mug-photo'), previewImgSrc, p.img);
        } else if (isPillow) {
            if (frameContainer) frameContainer.classList.add('hidden');
            if (mugContainer) mugContainer.classList.add('hidden');
            if (pillowContainer) pillowContainer.classList.remove('hidden');
            applyImageWithDriveFallback(document.getElementById('img-360-pillow-photo'), previewImgSrc, p.img);
        } else {
            if (mugContainer) mugContainer.classList.add('hidden');
            if (pillowContainer) pillowContainer.classList.add('hidden');
            if (frameContainer) frameContainer.classList.remove('hidden');
            applyImageWithDriveFallback(document.getElementById('img-360-photo'), previewImgSrc, p.img);
        }
    };

    const render360Content = (resolvedSrc) => {
        resolvedSrc = normalizeGlbDataUrl(resolvedSrc);
        previewImgSrc = resolvedSrc;
        const srcIsGlb = isGlbModel(resolvedSrc);
        const needsCustomPrint = Boolean(isMug && ((!srcIsGlb && resolvedSrc) || (customOverlaySrc && customOverlaySrc !== resolvedSrc)));

        if ((srcIsGlb || isMug) && modelViewer) {
            if (glbErrorBox) glbErrorBox.classList.add('hidden');
            if (perspStage) perspStage.classList.add('hidden');
            if (css3DWrapper) css3DWrapper.classList.add('hidden');
            modelViewer.classList.remove('hidden');

            if (modelViewer.dataset && !modelViewer.dataset.listenerAttached) {
                modelViewer.dataset.listenerAttached = '1';
                const hideGlbLoader = () => {
                    const loader = document.getElementById('loader-360-glb');
                    if (loader) loader.classList.add('hidden');
                    const errEl = document.getElementById('error-360-glb');
                    if (errEl) errEl.classList.add('hidden');
                    try {
                        if (typeof window !== 'undefined' && typeof Event === 'function') window.dispatchEvent(new Event('resize'));
                        if (typeof modelViewer.jumpCameraToGoal === 'function') modelViewer.jumpCameraToGoal();
                    } catch (e) {}
                };
                modelViewer.addEventListener('load', hideGlbLoader);
                modelViewer.addEventListener('model-visibility', (ev) => {
                    if (!ev || !ev.detail || ev.detail.visible !== false) hideGlbLoader();
                });
                modelViewer.addEventListener('camera-change', () => {
                    try {
                        const orbit = modelViewer.getCameraOrbit();
                        if (orbit) {
                            const deg = Math.round(((orbit.theta * 180 / Math.PI) % 360 + 360) % 360);
                            const angleEl = document.getElementById('val-360-rotation');
                            if (angleEl) angleEl.textContent = `${deg}°`;
                        }
                    } catch (e) {}
                });
                modelViewer.addEventListener('error', async () => {
                    const curSrc = (typeof modelViewer.getAttribute === 'function' ? modelViewer.getAttribute('src') : modelViewer.src) || '';
                    const curDriveId = extractDriveId(curSrc) || (active360Product && extractDriveId(active360Product.photo360));
                    if (curDriveId && modelViewer.dataset && modelViewer.dataset.triedDirectCors !== '1') {
                        modelViewer.dataset.triedDirectCors = '1';
                        const blobFallback = await fetchDriveGlbAsBlobUrl(curDriveId, true);
                        if (blobFallback) {
                            if (typeof modelViewer.setAttribute === 'function') modelViewer.setAttribute('src', blobFallback);
                            modelViewer.src = blobFallback;
                            return;
                        }
                    }
                    if ((curSrc === 'coffee_mug.glb' || curSrc === 'print_mug.glb' || curSrc.endsWith('/coffee_mug.glb') || curSrc.endsWith('/print_mug.glb')) &&
                        modelViewer.dataset && modelViewer.dataset.triedMugDriveFallback !== '1') {
                        modelViewer.dataset.triedMugDriveFallback = '1';
                        const fallbackKey = curSrc.includes('print_mug') ? 'print_mug' : 'coffee_mug';
                        const mugBlob = await fetchFirebaseGlbAsBlobUrl(fallbackKey) || await fetchDriveGlbAsBlobUrl('1Z0j4zbPHw-5EptQUom3UwvUkIP2wb-Bo', true);
                        if (mugBlob) {
                            if (typeof modelViewer.setAttribute === 'function') modelViewer.setAttribute('src', mugBlob);
                            modelViewer.src = mugBlob;
                            return;
                        }
                    }
                    const uploadMatch = curSrc.match(/uploads\/models\/([^/?#]+)\.(glb|gltf)$/i);
                    if (uploadMatch && modelViewer.dataset && modelViewer.dataset.triedUploadFbFallback !== '1') {
                        modelViewer.dataset.triedUploadFbFallback = '1';
                        const fbBlob = await fetchFirebaseGlbAsBlobUrl(uploadMatch[1]);
                        if (fbBlob) {
                            if (typeof modelViewer.setAttribute === 'function') modelViewer.setAttribute('src', fbBlob);
                            modelViewer.src = fbBlob;
                            return;
                        }
                    }
                    if (curSrc.startsWith('/api/drive-proxy') && modelViewer.dataset && modelViewer.dataset.triedLocalhost !== '1' &&
                        typeof window !== 'undefined' && window.location && window.location.origin !== 'http://localhost:3000') {
                        modelViewer.dataset.triedLocalhost = '1';
                        const fallbackLocal = 'http://localhost:3000' + curSrc;
                        if (typeof modelViewer.setAttribute === 'function') modelViewer.setAttribute('src', fallbackLocal);
                        modelViewer.src = fallbackLocal;
                        return;
                    }
                    const loader = document.getElementById('loader-360-glb');
                    if (loader) loader.classList.add('hidden');
                    if (active360Product && !isGlbModel(active360Product.photo360)) {
                        show2DCssFallback();
                    } else {
                        const errEl = document.getElementById('error-360-glb');
                        if (errEl) errEl.classList.remove('hidden');
                        showToast('Could not load 3D .GLB model. Verify Google Drive sharing is Anyone with link.');
                    }
                });
            }

            const glbSource = (srcIsGlb && !needsCustomPrint) ? resolvedSrc : (srcIsGlb ? resolvedSrc : 'print_mug.glb');
            let targetModel = normalizeGlbDataUrl(!srcIsGlb ? 'print_mug.glb' : glbSource);
            if (targetModel.startsWith('/api/drive-proxy') && !isLocalProxyAvailable()) {
                const dIdFallback = extractDriveId(targetModel);
                if (dIdFallback) targetModel = driveBlobUrlCache[dIdFallback] || ('uploads/models/drive_' + dIdFallback + '.glb');
            }
            const currentAttr = typeof modelViewer.getAttribute === 'function' ? modelViewer.getAttribute('src') : modelViewer.src;
            const srcChanged = !currentAttr || (currentAttr !== targetModel && !(targetModel && String(currentAttr).endsWith(targetModel)));
            if (srcChanged) {
                if (modelViewer.dataset) {
                    delete modelViewer.dataset.triedLocalhost;
                    delete modelViewer.dataset.triedDirectCors;
                    delete modelViewer.dataset.triedMugDriveFallback;
                    delete modelViewer.dataset.triedUploadFbFallback;
                }
                try {
                    modelViewer.cameraTarget = 'auto auto auto';
                    modelViewer.cameraOrbit = '25deg 75deg auto';
                    modelViewer.fieldOfView = '56deg';
                } catch (e) {}
                if (glbLoader) glbLoader.classList.remove('hidden');
                if (typeof modelViewer.setAttribute === 'function') modelViewer.setAttribute('src', targetModel);
                modelViewer.src = targetModel;
                if (glbLoader && modelViewer.loaded && modelViewer.model) {
                    glbLoader.classList.add('hidden');
                }
            } else if (glbLoader && modelViewer.loaded) {
                glbLoader.classList.add('hidden');
            }

            const texToApply = !srcIsGlb ? resolvedSrc : (customOverlaySrc && customOverlaySrc !== resolvedSrc ? customOverlaySrc : '');
            if (texToApply) {
                applyTextureToMugModel(modelViewer, texToApply, () => {
                    if (!srcIsGlb) show2DCssFallback();
                }, srcChanged);
            }
            if (subEl) {
                subEl.innerHTML = isMug 
                    ? `🧊 True 3D Ceramic Mug &bull; ${p.category || 'Mugs'} &bull; Drag to Orbit in 360° &bull; Zoom & Inspect`
                    : `🧊 Interactive 3D Model (.GLB) &bull; ${p.category || 'Custom Gift'} &bull; Drag to Orbit & Zoom`;
            }

            const labelStyle = document.getElementById('label-360-style');
            const btnWood = document.getElementById('btn-360-style-wood');
            const btnGold = document.getElementById('btn-360-style-gold');
            const btnBlack = document.getElementById('btn-360-style-black');
            const btnWhite = document.getElementById('btn-360-style-white');
            if (isMug) {
                if (labelStyle) labelStyle.textContent = 'Ceramic Finish:';
                if (btnWood) btnWood.innerHTML = '<span class="w-3.5 h-3.5 rounded-full bg-[#5c3317] inline-block"></span> Caramel Brown';
                if (btnGold) btnGold.innerHTML = '<span class="w-3.5 h-3.5 rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 inline-block"></span> Royal Gold';
                if (btnBlack) btnBlack.innerHTML = '<span class="w-3.5 h-3.5 rounded-full bg-black inline-block"></span> Glossy Black';
                if (btnWhite) btnWhite.innerHTML = '<span class="w-3.5 h-3.5 rounded-full bg-white border border-gray-300 inline-block"></span> Studio White';
            } else {
                if (labelStyle) labelStyle.textContent = 'Finish / Frame:';
                if (btnWood) btnWood.innerHTML = '<span class="w-3.5 h-3.5 rounded-full bg-[#5c3317] inline-block"></span> Teak Wood';
                if (btnGold) btnGold.innerHTML = '<span class="w-3.5 h-3.5 rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 inline-block"></span> Royal Gold';
                if (btnBlack) btnBlack.innerHTML = '<span class="w-3.5 h-3.5 rounded-full bg-black inline-block"></span> Matte Black';
                if (btnWhite) btnWhite.innerHTML = '<span class="w-3.5 h-3.5 rounded-full bg-white border border-gray-300 inline-block"></span> Studio White';
            }
        } else {
            show2DCssFallback();
        }
    };

    const dId = extractDriveId(rawSrc);
    if (typeof rawSrc === 'string' && rawSrc.startsWith('firebase-glb:')) {
        const fbKey = rawSrc.slice('firebase-glb:'.length).trim();
        if (glbLoader) glbLoader.classList.remove('hidden');
        if (perspStage) perspStage.classList.add('hidden');
        if (modelViewer) modelViewer.classList.add('hidden');
        fetchFirebaseGlbAsBlobUrl(fbKey).then(blobUrl => {
            if (!active360Product || String(active360Product.id) !== String(p.id)) return;
            if (blobUrl) {
                render360Content(blobUrl);
            } else {
                const loader = document.getElementById('loader-360-glb');
                if (loader) loader.classList.add('hidden');
                const errEl = document.getElementById('error-360-glb');
                if (errEl) errEl.classList.remove('hidden');
            }
        });
    } else if (dId && !isLocalProxyAvailable() && !driveBlobUrlCache[dId] && (!driveMetaCache[dId] || driveMetaCache[dId].isGlb !== false)) {
        if (glbLoader) glbLoader.classList.remove('hidden');
        if (perspStage) perspStage.classList.add('hidden');
        if (modelViewer) modelViewer.classList.add('hidden');
        fetchDriveGlbAsBlobUrl(dId, isGlbModel(rawSrc)).then(blobUrl => {
            if (!active360Product || String(active360Product.id) !== String(p.id)) return;
            if (blobUrl) {
                render360Content(blobUrl);
            } else {
                render360Content(previewImgSrc);
            }
        });
    } else if (!isLocalProxyAvailable() && (rawSrc === 'coffee_mug.glb' || rawSrc === 'print_mug.glb') && !driveBlobUrlCache[rawSrc.replace('.glb', '')]) {
        // On static hosts without coffee_mug.glb deployed, seamlessly load from Firebase glbModels cloud cache
        const mugKey = rawSrc.replace('.glb', '');
        if (glbLoader) glbLoader.classList.remove('hidden');
        if (perspStage) perspStage.classList.add('hidden');
        if (modelViewer) modelViewer.classList.add('hidden');
        fetchFirebaseGlbAsBlobUrl(mugKey).then(blobUrl => {
            if (!active360Product || String(active360Product.id) !== String(p.id)) return;
            render360Content(blobUrl || previewImgSrc);
        });
    } else if (dId && !isGlbModel(rawSrc) && !driveMetaCache[dId] && typeof fetchDriveMeta === 'function') {
        if (glbLoader) glbLoader.classList.remove('hidden');
        if (perspStage) perspStage.classList.add('hidden');
        if (modelViewer) modelViewer.classList.add('hidden');
        fetchDriveMeta(dId).then(meta => {
            if (!active360Product || String(active360Product.id) !== String(p.id)) return;
            if (meta && meta.isGlb) {
                render360Content(getGlbDriveModelUrl(dId));
            } else {
                render360Content(previewImgSrc);
            }
        });
    } else {
        render360Content(previewImgSrc);
    }

    // Reset rotation & scale (default slightly zoomed out so full 3D models fit with margin)
    rot360X = -5;
    rot360Y = 15;
    zoom360Scale = 0.8;
    const slider = document.getElementById('slider-360-zoom');
    if (slider) slider.value = 0.8;
    update360Transform();

    // Attach drag & touch events
    init360DragListeners();

    // Start auto-spin initially for WOW effect
    if (!is360AutoSpinning) {
        toggle360AutoSpin();
    } else if (modelViewer && !modelViewer.classList.contains('hidden')) {
        modelViewer.autoRotate = true;
    }
}

function close360Modal() {
    stop360AutoSpin();
    const modal = document.getElementById('product-360-modal');
    if (modal) modal.classList.add('hidden');
    const glbLoader = document.getElementById('loader-360-glb');
    if (glbLoader) glbLoader.classList.add('hidden');
    const modelViewer = document.getElementById('model-viewer-360');
    if (modelViewer) {
        modelViewer.autoRotate = false;
        if (typeof modelViewer.removeAttribute === 'function') modelViewer.removeAttribute('src');
        else modelViewer.src = '';
    }
}

function update360Transform(syncModelOrbit = false) {
    const wrapper = document.getElementById('object-360-wrapper');
    if (!wrapper) return;
    wrapper.style.transform = `rotateX(${rot360X}deg) rotateY(${rot360Y}deg) scale(${zoom360Scale})`;
    
    // Update angle display
    const angleEl = document.getElementById('val-360-rotation');
    if (angleEl) {
        const normalized = Math.round(((rot360Y % 360) + 360) % 360);
        angleEl.textContent = `${normalized}°`;
    }

    // Dynamic gloss specular reflection angle
    const shine = document.getElementById('shine-360-layer');
    if (shine) {
        shine.style.background = `linear-gradient(${45 + rot360Y * 0.5}deg, transparent 30%, rgba(255,255,255,0.3) ${50 + Math.sin(rot360Y * Math.PI / 180) * 20}%, transparent 70%)`;
    }

    // Synchronize 3D model-viewer camera orbit/zoom without fighting native camera-controls
    const mv = document.getElementById('model-viewer-360');
    if (mv && !mv.classList.contains('hidden')) {
        const fov = Math.max(18, Math.min(85, 45 / (zoom360Scale || 1)));
        mv.fieldOfView = `${Math.round(fov)}deg`;
        if (syncModelOrbit) {
            const pitch = Math.max(15, Math.min(165, 75 - rot360X));
            mv.cameraOrbit = `${rot360Y}deg ${pitch}deg auto`;
        }
    }
}

function init360DragListeners() {
    const stage = document.getElementById('stage-360-container');
    if (!stage || stage._dragInitialized) return;
    stage._dragInitialized = true;

    const onPointerDown = (clientX, clientY) => {
        const mv = document.getElementById('model-viewer-360');
        if (mv && !mv.classList.contains('hidden')) return;
        isDragging360 = true;
        start360X = clientX;
        start360Y = clientY;
        stop360AutoSpin();
    };

    const onPointerMove = (clientX, clientY) => {
        if (!isDragging360) return;
        const dx = clientX - start360X;
        const dy = clientY - start360Y;
        start360X = clientX;
        start360Y = clientY;

        rot360Y += dx * 0.6;
        rot360X -= dy * 0.4;
        if (rot360X > 50) rot360X = 50;
        if (rot360X < -50) rot360X = -50;

        update360Transform(false);
    };

    const onPointerUp = () => {
        isDragging360 = false;
    };

    stage.addEventListener('mousedown', (e) => onPointerDown(e.clientX, e.clientY));
    window.addEventListener('mousemove', (e) => onPointerMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onPointerUp);

    stage.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length === 1) {
            onPointerDown(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
        if (isDragging360 && e.touches && e.touches.length === 1) {
            onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    window.addEventListener('touchend', onPointerUp);
}

function toggle360AutoSpin() {
    if (is360AutoSpinning) {
        stop360AutoSpin();
    } else {
        start360AutoSpin();
    }
}

function start360AutoSpin() {
    is360AutoSpinning = true;
    const btn = document.getElementById('btn-360-autospin');
    const icon = document.getElementById('icon-360-autospin');
    const text = document.getElementById('text-360-autospin');
    if (btn) btn.classList.add('bg-cyan-950', 'border-cyan-500');
    if (icon) { icon.classList.remove('fa-play'); icon.classList.add('fa-pause'); }
    if (text) text.textContent = 'Pause';

    const mv = document.getElementById('model-viewer-360');
    if (mv && !mv.classList.contains('hidden')) {
        mv.autoRotate = true;
        return;
    }

    function spinStep() {
        if (!is360AutoSpinning) return;
        const activeMv = document.getElementById('model-viewer-360');
        if (activeMv && !activeMv.classList.contains('hidden')) return;
        rot360Y += 0.8;
        update360Transform(false);
        autoSpin360ReqId = requestAnimationFrame(spinStep);
    }
    autoSpin360ReqId = requestAnimationFrame(spinStep);
}

function stop360AutoSpin() {
    is360AutoSpinning = false;
    const mv = document.getElementById('model-viewer-360');
    if (mv) mv.autoRotate = false;
    if (autoSpin360ReqId) {
        cancelAnimationFrame(autoSpin360ReqId);
        autoSpin360ReqId = null;
    }
    const btn = document.getElementById('btn-360-autospin');
    const icon = document.getElementById('icon-360-autospin');
    const text = document.getElementById('text-360-autospin');
    if (btn) btn.classList.remove('bg-cyan-950', 'border-cyan-500');
    if (icon) { icon.classList.remove('fa-pause'); icon.classList.add('fa-play'); }
    if (text) text.textContent = 'Auto-Spin';
}

function set360Angle(y, x) {
    stop360AutoSpin();
    rot360Y = y;
    rot360X = x;
    update360Transform(true);
}

function set360FrameStyle(style) {
    active360FrameStyle = style;
    const border = document.getElementById('frame-360-border');

    // Dynamic ceramic material coloring for 3D mug model
    const mv = document.getElementById('model-viewer-360');
    if (mv && !mv.classList.contains('hidden') && mv.model && mv.model.materials) {
        const isMugModel = active360Product && ((active360Product.category || '').toLowerCase().includes('mug') || (active360Product.name || '').toLowerCase().includes('mug'));
        const mat = mv.model.materials.find(m => m.name === 'White_Ceramic') || (isMugModel ? (mv.model.materials.find(m => m.name === 'material') || mv.model.materials[0]) : null);
        if (mat && mat.pbrMetallicRoughness) {
            if (style === 'white') {
                mat.pbrMetallicRoughness.setBaseColorFactor([0.95, 0.95, 0.95, 1]);
                if (mat.pbrMetallicRoughness.setRoughnessFactor) mat.pbrMetallicRoughness.setRoughnessFactor(0.04);
                if (mat.pbrMetallicRoughness.setMetallicFactor) mat.pbrMetallicRoughness.setMetallicFactor(0);
            } else if (style === 'black') {
                mat.pbrMetallicRoughness.setBaseColorFactor([0.15, 0.15, 0.15, 1]);
                if (mat.pbrMetallicRoughness.setRoughnessFactor) mat.pbrMetallicRoughness.setRoughnessFactor(0.06);
                if (mat.pbrMetallicRoughness.setMetallicFactor) mat.pbrMetallicRoughness.setMetallicFactor(0);
            } else if (style === 'gold') {
                mat.pbrMetallicRoughness.setBaseColorFactor([0.85, 0.65, 0.15, 1]);
                if (mat.pbrMetallicRoughness.setRoughnessFactor) mat.pbrMetallicRoughness.setRoughnessFactor(0.18);
                if (mat.pbrMetallicRoughness.setMetallicFactor) mat.pbrMetallicRoughness.setMetallicFactor(0.75);
            } else if (style === 'wood') {
                mat.pbrMetallicRoughness.setBaseColorFactor([0.45, 0.25, 0.12, 1]);
                if (mat.pbrMetallicRoughness.setRoughnessFactor) mat.pbrMetallicRoughness.setRoughnessFactor(0.12);
                if (mat.pbrMetallicRoughness.setMetallicFactor) mat.pbrMetallicRoughness.setMetallicFactor(0);
            }
        }
    }

    if (!border) return;

    ['wood', 'gold', 'black', 'white'].forEach(s => {
        const btn = document.getElementById(`btn-360-style-${s}`);
        if (btn) {
            btn.classList.remove('border-2', 'border-amber-500', 'border-yellow-400', 'border-cyan-400');
            btn.classList.add('border-gray-700');
        }
    });

    const activeBtn = document.getElementById(`btn-360-style-${style}`);
    if (activeBtn) {
        activeBtn.classList.remove('border-gray-700');
        activeBtn.classList.add('border-2', 'border-amber-500');
    }

    if (style === 'wood') {
        border.style.background = 'linear-gradient(to bottom, #3a2010, #5c3317, #2b170a)';
        border.style.borderColor = '#2b170a';
    } else if (style === 'gold') {
        border.style.background = 'linear-gradient(135deg, #d4af37, #ffd700, #aa771c)';
        border.style.borderColor = '#996515';
    } else if (style === 'black') {
        border.style.background = 'linear-gradient(to bottom, #2b2b2b, #111111, #000000)';
        border.style.borderColor = '#111111';
    } else if (style === 'white') {
        border.style.background = 'linear-gradient(to bottom, #ffffff, #ececec, #dadada)';
        border.style.borderColor = '#cccccc';
    }
}

function set360Zoom(val) {
    zoom360Scale = Math.min(Math.max(parseFloat(val) || 0.8, 0.35), 1.6);
    update360Transform();
}

function adjust360Zoom(delta) {
    let newScale = Math.round(Math.min(Math.max(zoom360Scale + delta, 0.35), 1.6) * 100) / 100;
    const slider = document.getElementById('slider-360-zoom');
    if (slider) slider.value = newScale;
    set360Zoom(newScale);
}

function openARRoomFrom360() {
    close360Modal();
    openARRoomModal(active360Product ? active360Product.id : null);
}


// ═════════════════════════════════════════════════════════════════════════════
// ── 🛋️ AR "VIEW IN YOUR ROOM" (AUGMENTED REALITY VISUALIZER) ────────────────
// ═════════════════════════════════════════════════════════════════════════════

let activeARProduct = null;
let currentARSize = '12 x 18 Inch (30x45cm)';
let activeARBorder = 'wood';
let liveCameraStream = null;
let isDraggingAR = false;
let arDragStartX = 0;
let arDragStartY = 0;

const AR_ROOM_PRESETS = {
    living: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1600&auto=format&fit=crop',
    bedroom: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1600&auto=format&fit=crop',
    desk: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=1600&auto=format&fit=crop',
    table: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1600&auto=format&fit=crop'
};

function openARRoomModal(productId) {
    let p = null;
    if (productId) {
        p = products.find(x => String(x.id) === String(productId));
    }
    if (!p) p = activeProduct;
    if (!p && products.length > 0) p = products[0];
    if (!p) return alert('No product selected for AR Room View.');

    // Only allow AR view if a 360 photo is uploaded for this product (or admin)
    const has360Img = Boolean((p.photo360 && p.photo360.trim() !== '') || p.liveUploaded360);
    if (!has360Img && !(typeof isAdminLoggedIn === 'function' && isAdminLoggedIn())) {
        return alert('AR Room View is only available for products with an uploaded 360° photo.');
    }

    activeARProduct = p;

    // Set modal title
    const title = document.getElementById('modal-ar-title');
    if (title) title.innerHTML = `<i class="fas fa-camera text-pink-400"></i> ${p.name} &bull; AR Room View`;

    // Preview image / 3D model (prefer live uploaded 360 image/model, product's photo360, or live custom preview)
    const previewOverlay = document.getElementById('preview-overlay');
    const customOverlaySrc = (previewOverlay && !previewOverlay.classList.contains('hidden') && previewOverlay.src) ? previewOverlay.src : '';
    let rawSrc = p.liveUploaded360 || p.photo360 || customOverlaySrc || p.img || 'https://placehold.co/400x400/e44c89/white?text=Preview';
    let previewImgSrc = getSyncResolved360Source(rawSrc);

    const arImg = document.getElementById('ar-product-img');
    const arModel = document.getElementById('ar-product-model');
    const arBox = document.getElementById('ar-product-box');
    const arMat = document.getElementById('ar-inner-mat');
    const glare = document.getElementById('ar-glare-overlay');
    const guidanceEl = document.getElementById('ar-guidance-text');
    const putPhotoLabel = document.getElementById('ar-put-photo-label');
    const frameSizeGroup = document.getElementById('ar-frame-size-group');
    const frameBorderGroup = document.getElementById('ar-frame-border-group');
    const cat = (p.category || '').toLowerCase();
    const name = (p.name || '').toLowerCase();
    const isMugAR = cat.includes('mug') || name.includes('mug');

    const render2DARProduct = (imgSrcToShow) => {
        if (arModel) {
            arModel.classList.add('hidden');
            arModel.autoRotate = false;
            arModel.src = '';
        }
        if (arImg) {
            arImg.classList.remove('hidden');
            applyImageWithDriveFallback(arImg, imgSrcToShow, p.img);
        }
        if (glare) glare.classList.remove('hidden');
        if (arBox) {
            arBox.style.background = '';
            arBox.style.backgroundImage = '';
            arBox.style.backgroundColor = '';
            arBox.style.border = '';
            arBox.style.boxShadow = '';
            arBox.style.padding = '';
            arBox.className = 'relative rounded-lg p-2 bg-[#3a2010] shadow-[0_20px_45px_rgba(0,0,0,0.65),0_5px_15px_rgba(0,0,0,0.4)] border border-[#2b170a] transition-transform duration-100 ease-out origin-center';
        }
        if (arMat) {
            arMat.className = 'w-full h-full bg-stone-100 p-1.5 rounded-xs flex items-center justify-center overflow-hidden shadow-inner relative';
        }
        if (guidanceEl) guidanceEl.textContent = isMugAR ? 'Drag 360° mug anywhere on your table' : 'Drag frame anywhere on your wall';
        if (putPhotoLabel) putPhotoLabel.textContent = isMugAR ? 'Put Photo on Mug' : 'Put Photo in Frame';
        if (frameSizeGroup) frameSizeGroup.classList.remove('hidden');
        if (frameBorderGroup) frameBorderGroup.classList.remove('hidden');

        if (isMugAR) {
            setARRoomPreset('desk');
            setARProductSize('small', 150, 175, '11oz Ceramic Mug');
            setARFrameBorder('white');
        } else if (cat.includes('pillow') || name.includes('pillow') || cat.includes('cushion') || name.includes('cushion')) {
            setARRoomPreset('living');
            setARProductSize('medium', 170, 170, '16 x 16 Inch Pillow');
            setARFrameBorder('white');
        } else {
            setARRoomPreset('living');
            setARProductSize('medium', 170, 230, '12 x 18 Inch (30x45cm)');
            setARFrameBorder('wood');
        }
    };

    const renderARContent = (resolvedSrc) => {
        resolvedSrc = normalizeGlbDataUrl(resolvedSrc);
        previewImgSrc = resolvedSrc;
        const srcIsGlb = isGlbModel(resolvedSrc);
        if ((srcIsGlb || isMugAR) && arModel) {
            const glbSrc = normalizeGlbDataUrl(srcIsGlb ? resolvedSrc : 'print_mug.glb');
            if (arImg) arImg.classList.add('hidden');
            if (glare) glare.classList.add('hidden');
            {
                const srcChanged = !arModel.src || (arModel.src !== glbSrc && !(glbSrc && arModel.src.endsWith(glbSrc)));
                if (srcChanged) {
                    try {
                        arModel.cameraTarget = 'auto auto auto';
                        arModel.cameraOrbit = '25deg 75deg 165%';
                        arModel.fieldOfView = '45deg';
                    } catch (e) {}
                    arModel.src = glbSrc;
                }
                arModel.autoRotate = true;
                arModel.classList.remove('hidden');

                const texToApply = !srcIsGlb ? resolvedSrc : (customOverlaySrc && customOverlaySrc !== resolvedSrc ? customOverlaySrc : '');
                if (texToApply) {
                    applyTextureToMugModel(arModel, texToApply, () => {
                        if (!srcIsGlb) render2DARProduct(resolvedSrc);
                    }, srcChanged);
                }
            }
            if (arBox) {
                arBox.className = 'relative transition-transform duration-100 ease-out origin-center';
                arBox.style.background = 'transparent';
                arBox.style.backgroundImage = 'none';
                arBox.style.backgroundColor = 'transparent';
                arBox.style.border = 'none';
                arBox.style.boxShadow = 'none';
                arBox.style.padding = '0';
            }
            if (arMat) {
                arMat.className = 'w-full h-full flex items-center justify-center overflow-visible relative bg-transparent p-0';
            }
            if (guidanceEl) guidanceEl.textContent = isMugAR ? 'Drag 3D mug anywhere in your room' : 'Drag 3D product anywhere in your room';
            if (putPhotoLabel) putPhotoLabel.textContent = isMugAR ? 'Put Photo on Mug' : 'Put Photo in Frame';
            if (frameSizeGroup) frameSizeGroup.classList.add('hidden');
            if (frameBorderGroup) frameBorderGroup.classList.add('hidden');

            if (isMugAR) {
                setARRoomPreset('desk');
                setARProductSize('small', 150, 175, '11oz Ceramic Mug');
            } else {
                setARRoomPreset('desk');
                setARProductSize('medium', 200, 220, '3D Scale Model');
            }
        } else {
            render2DARProduct(resolvedSrc);
        }
    };

    renderARContent(previewImgSrc);

    const dId = extractDriveId(rawSrc);
    if (dId && !isGlbModel(rawSrc) && !driveMetaCache[dId] && typeof fetchDriveMeta === 'function') {
        fetchDriveMeta(dId).then(meta => {
            if (!meta || !activeARProduct || String(activeARProduct.id) !== String(p.id)) return;
            if (meta.isGlb) {
                renderARContent('/api/drive-proxy?id=' + dId + '&type=glb');
            }
        });
    }

    // Open modal
    const modal = document.getElementById('ar-room-modal');
    if (modal) modal.classList.remove('hidden');

    // Center draggable item in viewport
    const stage = document.getElementById('ar-stage');
    const dragItem = document.getElementById('ar-draggable-product');
    if (stage && dragItem) {
        dragItem.style.top = '28%';
        dragItem.style.left = '38%';
    }

    // Attach dragging
    initARDragListeners();
}

function closeARRoomModal() {
    stopLiveCameraAR();
    const modal = document.getElementById('ar-room-modal');
    if (modal) modal.classList.add('hidden');
}

function setARRoomPreset(type) {
    stopLiveCameraAR();
    const roomImg = document.getElementById('ar-room-bg');
    if (roomImg && AR_ROOM_PRESETS[type]) {
        roomImg.src = AR_ROOM_PRESETS[type];
        roomImg.classList.remove('hidden');
    }

    // Update active button state
    ['living', 'bedroom', 'desk', 'table'].forEach(t => {
        const btn = document.getElementById(`ar-btn-${t}`);
        if (btn) {
            btn.classList.remove('border-pink-500', 'text-pink-300', 'bg-pink-900/30');
            btn.classList.add('border-gray-700', 'text-gray-300');
        }
    });
    const activeBtn = document.getElementById(`ar-btn-${type}`);
    if (activeBtn) {
        activeBtn.classList.remove('border-gray-700', 'text-gray-300');
        activeBtn.classList.add('border-pink-500', 'text-pink-300', 'bg-pink-900/30');
    }
}

function startLiveCameraAR() {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return alert('Live Camera AR is not supported by this browser. You can still use our Realistic Room Mockups or upload a photo of your wall!');
    }

    navigator.mediaDevices.getUserMedia({
        video: {
            facingMode: { ideal: 'environment' },
            width: { ideal: 1280 },
            height: { ideal: 720 }
        }
    }).then(stream => {
        liveCameraStream = stream;
        const video = document.getElementById('ar-video-feed');
        const roomImg = document.getElementById('ar-room-bg');
        const camIndicator = document.getElementById('ar-cam-indicator');
        if (video) {
            video.srcObject = stream;
            video.classList.remove('hidden');
            video.play();
        }
        if (roomImg) roomImg.classList.add('hidden');
        if (camIndicator) camIndicator.classList.remove('hidden');
    }).catch(err => {
        console.warn('Live Camera access denied or unavailable:', err);
        alert('Could not access your camera (permission denied or camera in use). Using high-resolution room wall presets instead.');
        setARRoomPreset('living');
    });
}

function stopLiveCameraAR() {
    if (liveCameraStream) {
        liveCameraStream.getTracks().forEach(track => track.stop());
        liveCameraStream = null;
    }
    const video = document.getElementById('ar-video-feed');
    const roomImg = document.getElementById('ar-room-bg');
    const camIndicator = document.getElementById('ar-cam-indicator');
    if (video) {
        if (typeof video.pause === 'function') video.pause();
        video.srcObject = null;
        video.classList.add('hidden');
    }
    if (roomImg) roomImg.classList.remove('hidden');
    if (camIndicator) camIndicator.classList.add('hidden');
}

function uploadCustomARRoom(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        stopLiveCameraAR();
        const roomImg = document.getElementById('ar-room-bg');
        if (roomImg) {
            roomImg.src = e.target.result;
            roomImg.classList.remove('hidden');
        }
    };
    reader.readAsDataURL(file);
}

function uploadLive360Photo(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const isGlb = file.name.toLowerCase().endsWith('.glb') || file.name.toLowerCase().endsWith('.gltf');
    if (isGlb) {
        const objectUrl = URL.createObjectURL(file);
        const modelViewer = document.getElementById('model-viewer-360');
        const css3DWrapper = document.getElementById('object-360-wrapper');
        if (modelViewer) {
            modelViewer.src = objectUrl;
            modelViewer.classList.remove('hidden');
        }
        if (css3DWrapper) css3DWrapper.classList.add('hidden');
        if (active360Product) active360Product.liveUploaded360 = objectUrl;
        if (activeARProduct) activeARProduct.liveUploaded360 = objectUrl;
        if (typeof showToast === 'function') {
            showToast('🧊 3D GLB Model Loaded! Drag to rotate, pinch to zoom.');
        }
        return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
        const dataUrl = e.target.result;
        const modelViewer = document.getElementById('model-viewer-360');
        const css3DWrapper = document.getElementById('object-360-wrapper');
        if (modelViewer) {
            modelViewer.classList.add('hidden');
            modelViewer.src = '';
        }
        if (css3DWrapper) css3DWrapper.classList.remove('hidden');

        const frameImg = document.getElementById('img-360-photo');
        const mugImg = document.getElementById('img-360-mug-photo');
        const pillowImg = document.getElementById('img-360-pillow-photo');
        const arImg = document.getElementById('ar-product-img');
        if (frameImg) frameImg.src = dataUrl;
        if (mugImg) mugImg.src = dataUrl;
        if (pillowImg) pillowImg.src = dataUrl;
        if (arImg) arImg.src = dataUrl;
        if (active360Product) active360Product.liveUploaded360 = dataUrl;
        if (activeARProduct) activeARProduct.liveUploaded360 = dataUrl;
        
        // Spin briefly to highlight updated texture
        rot360Y += 15;
        update360Transform();
        if (typeof showToast === 'function') {
            showToast('📸 360° Photo Loaded! Drag or swipe to rotate.');
        }
    };
    reader.readAsDataURL(file);
}

function uploadCustomARProductPhoto(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        const dataUrl = e.target.result;
        const arImg = document.getElementById('ar-product-img');
        const arModel = document.getElementById('ar-product-model');
        const frameImg = document.getElementById('img-360-photo');
        const mugImg = document.getElementById('img-360-mug-photo');
        const pillowImg = document.getElementById('img-360-pillow-photo');
        if (arImg) arImg.src = dataUrl;
        if (frameImg) frameImg.src = dataUrl;
        if (mugImg) mugImg.src = dataUrl;
        if (pillowImg) pillowImg.src = dataUrl;
        if (activeARProduct) activeARProduct.liveUploaded360 = dataUrl;
        if (active360Product) active360Product.liveUploaded360 = dataUrl;

        // If 3D model is active in Room View, apply photo to printable area on mugs or show 2D frame preview for non-mugs
        if (arModel && !arModel.classList.contains('hidden')) {
            const cat = (activeARProduct?.category || '').toLowerCase();
            const name = (activeARProduct?.name || '').toLowerCase();
            const isMugAR = cat.includes('mug') || name.includes('mug');
            const printableMat = getPrintableMugMaterial(arModel);
            if (isMugAR) {
                const needsPrintModel = !printableMat && (!arModel.src || !arModel.src.includes('print_mug.glb'));
                if (needsPrintModel) {
                    arModel.src = 'print_mug.glb';
                }
                applyTextureToMugModel(arModel, dataUrl, null, needsPrintModel);
            } else if (printableMat) {
                applyTextureToMugModel(arModel, dataUrl, null, false);
            } else {
                arModel.classList.add('hidden');
                arModel.autoRotate = false;
                if (arImg) arImg.classList.remove('hidden');
            }
        }

        if (typeof showToast === 'function') {
            showToast('🖼️ Custom photo loaded into your Room View!');
        }
    };
    reader.readAsDataURL(file);
}

function setARProductSize(sizeKey, w, h, label) {
    currentARSize = label;
    const box = document.getElementById('ar-product-box');
    const dimText = document.getElementById('ar-dim-text');
    if (box) {
        box.style.width = `${w}px`;
        box.style.height = `${h}px`;
    }
    if (dimText) dimText.textContent = label;

    ['small', 'medium', 'large'].forEach(s => {
        const btn = document.getElementById(`ar-btn-sz-${s}`);
        if (btn) {
            btn.classList.remove('border-pink-500', 'text-pink-300', 'bg-pink-900/60');
            btn.classList.add('border-gray-700', 'text-gray-300');
        }
    });
    const activeBtn = document.getElementById(`ar-btn-sz-${sizeKey}`);
    if (activeBtn) {
        activeBtn.classList.remove('border-gray-700', 'text-gray-300');
        activeBtn.classList.add('border-pink-500', 'text-pink-300', 'bg-pink-900/60');
    }
}

function setARFrameBorder(style) {
    activeARBorder = style;
    const box = document.getElementById('ar-product-box');
    if (!box) return;

    ['wood', 'gold', 'black', 'white'].forEach(s => {
        const btn = document.getElementById(`ar-border-${s}`);
        if (btn) {
            btn.classList.remove('border-amber-500', 'border-yellow-400', 'border-pink-500');
            btn.classList.add('border-gray-700');
        }
    });
    const activeBtn = document.getElementById(`ar-border-${style}`);
    if (activeBtn) {
        activeBtn.classList.remove('border-gray-700');
        activeBtn.classList.add('border-amber-500');
    }

    if (style === 'wood') {
        box.style.background = 'linear-gradient(to bottom, #3a2010, #5c3317, #2b170a)';
        box.style.borderColor = '#2b170a';
    } else if (style === 'gold') {
        box.style.background = 'linear-gradient(135deg, #d4af37, #ffd700, #aa771c)';
        box.style.borderColor = '#996515';
    } else if (style === 'black') {
        box.style.background = 'linear-gradient(to bottom, #2b2b2b, #111111, #000000)';
        box.style.borderColor = '#111111';
    } else if (style === 'white') {
        box.style.background = 'linear-gradient(to bottom, #ffffff, #ececec, #dadada)';
        box.style.borderColor = '#cccccc';
    }
}

function initARDragListeners() {
    const item = document.getElementById('ar-draggable-product');
    const stage = document.getElementById('ar-stage');
    if (!item || !stage || item._dragInitialized) return;
    item._dragInitialized = true;

    const onPointerDown = (clientX, clientY) => {
        isDraggingAR = true;
        const rect = item.getBoundingClientRect();
        arDragStartX = clientX - rect.left;
        arDragStartY = clientY - rect.top;
    };

    const onPointerMove = (clientX, clientY) => {
        if (!isDraggingAR) return;
        const stageRect = stage.getBoundingClientRect();
        let newX = clientX - stageRect.left - arDragStartX;
        let newY = clientY - stageRect.top - arDragStartY;

        // Clamp inside stage
        const maxW = stageRect.width - item.offsetWidth;
        const maxH = stageRect.height - item.offsetHeight;
        newX = Math.max(0, Math.min(newX, maxW));
        newY = Math.max(0, Math.min(newY, maxH));

        item.style.left = `${newX}px`;
        item.style.top = `${newY}px`;
    };

    const onPointerUp = () => {
        isDraggingAR = false;
    };

    item.addEventListener('mousedown', (e) => {
        onPointerDown(e.clientX, e.clientY);
        e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => onPointerMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onPointerUp);

    item.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length === 1) {
            onPointerDown(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: false });

    window.addEventListener('touchmove', (e) => {
        if (isDraggingAR && e.touches && e.touches.length === 1) {
            onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
            e.preventDefault();
        }
    }, { passive: false });

    window.addEventListener('touchend', onPointerUp);
}

function takeARSnapshot() {
    const stage = document.getElementById('ar-stage');
    const item = document.getElementById('ar-draggable-product');
    const prodImg = document.getElementById('ar-product-img');
    const prodModel = document.getElementById('ar-product-model');
    const roomImg = document.getElementById('ar-room-bg');
    const video = document.getElementById('ar-video-feed');
    if (!stage || !item) return;

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');

    try {
        // 1. Draw room background
        if (video && !video.classList.contains('hidden') && video.readyState >= 2) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        } else if (roomImg && roomImg.complete) {
            ctx.drawImage(roomImg, 0, 0, canvas.width, canvas.height);
        } else {
            ctx.fillStyle = '#1e1e24';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
    } catch (e) {
        ctx.fillStyle = '#1e1e24';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    const stageRect = stage.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const scaleX = canvas.width / (stageRect.width || 1200);
    const scaleY = canvas.height / (stageRect.height || 800);
    const drawX = (itemRect.left - stageRect.left) * scaleX;
    const drawY = (itemRect.top - stageRect.top) * scaleY;
    const drawW = itemRect.width * scaleX;
    const drawH = itemRect.height * scaleY;

    const finalizeAndDownload = () => {
        // Watermark & Store branding
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, canvas.height - 44, canvas.width, 44);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('LAMINATION HUB • PREMIER CUSTOM STUDIO (SULTANPUR)', 24, canvas.height - 16);
        ctx.font = '14px sans-serif';
        ctx.fillStyle = '#f472b6';
        ctx.fillText(`Size Preview: ${currentARSize} • WhatsApp: ${typeof getStoreFormattedPhone === 'function' ? getStoreFormattedPhone() : '+91 87261 95000'}`, canvas.width - 460, canvas.height - 16);

        try {
            const link = document.createElement('a');
            link.download = `Lamination_Hub_AR_Room_Look_${Date.now()}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } catch (err) {
            if (typeof showToast === 'function') showToast('📸 Snapshot preview ready (browser blocked cross-origin export).');
        }
    };

    if (prodModel && !prodModel.classList.contains('hidden') && typeof prodModel.toDataURL === 'function') {
        try {
            const modelDataUrl = prodModel.toDataURL('image/png');
            const mImg = new Image();
            mImg.onload = () => {
                ctx.drawImage(mImg, drawX, drawY, drawW, drawH);
                finalizeAndDownload();
            };
            mImg.onerror = finalizeAndDownload;
            mImg.src = modelDataUrl;
            return;
        } catch (e) {}
    }

    // 2D Frame / Product Box drawing
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 25;
    ctx.shadowOffsetX = 10;
    ctx.shadowOffsetY = 15;
    ctx.fillStyle = activeARBorder === 'wood' ? '#3a2010' : (activeARBorder === 'gold' ? '#d4af37' : (activeARBorder === 'white' ? '#f0f0f0' : '#111111'));
    ctx.fillRect(drawX, drawY, drawW, drawH);
    ctx.shadowColor = 'transparent';

    if (prodImg && prodImg.complete && !prodImg.classList.contains('hidden')) {
        try {
            const pad = 10 * scaleX;
            ctx.drawImage(prodImg, drawX + pad, drawY + pad, drawW - (pad * 2), drawH - (pad * 2));
        } catch (e) {}
    }

    finalizeAndDownload();
}

function shareARRoomWhatsApp() {
    const pName = activeARProduct ? activeARProduct.name : 'Personalized Photo Frame';
    const waNum = (settings && settings.wa) ? settings.wa : '918726195000';
    const msg = `Hello Lamination Hub! 🖼️ I am previewing "${pName}" in size "${currentARSize}" (${activeARBorder} border) on my room wall using your 360/AR Visualizer. I would like to place an order! Please share design details and pricing.`;
    const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');
}
