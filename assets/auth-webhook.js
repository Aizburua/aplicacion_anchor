(function () {
    const N8N_WEBHOOK_ORIGIN = 'https://aizburua.duckdns.org';
    const N8N_WEBHOOK_PATH_PREFIX = '/webhook/';
    const N8N_LOGIN_PATH = '/webhook/login';
    const TOKEN_KEY = 'token';
    const EXPIRED_MSG_KEY = 'aizburua_session_expired_msg';
    const EXPIRED_MESSAGE = 'Tu sesión ha caducado. Vuelve a entrar.';
    const SESSION_IDENTITY_KEYS = [
        'rol',
        'email',
        'remero_record_id',
        'usuario_id',
        'nombre',
        'foto_url',
        'is_impersonating',
        'admin_impersonator_backup'
    ];

    let isRedirectingForExpiredSession = false;

    function getAuthToken() {
        try {
            return sessionStorage.getItem(TOKEN_KEY) || '';
        } catch (e) {
            return '';
        }
    }

    function clearAuthSession() {
        try {
            sessionStorage.removeItem(TOKEN_KEY);
            sessionStorage.clear();
        } catch (e) {}
    }

    function hasStoredSession() {
        try {
            for (let i = 0; i < SESSION_IDENTITY_KEYS.length; i++) {
                const val = sessionStorage.getItem(SESSION_IDENTITY_KEYS[i]);
                if (val !== null && val !== '') {
                    return true;
                }
            }
        } catch (e) {}
        return false;
    }

    function hasStoredSessionWithoutToken() {
        return hasStoredSession() && !getAuthToken();
    }

    function parseUrlSafe(rawUrl) {
        if (!rawUrl || typeof rawUrl !== 'string') return null;
        try {
            return new URL(rawUrl, window.location.href);
        } catch (e) {
            return null;
        }
    }

    function isN8nWebhookUrl(rawUrl) {
        const parsed = parseUrlSafe(rawUrl);
        if (!parsed) return false;
        return (
            parsed.origin === N8N_WEBHOOK_ORIGIN &&
            parsed.pathname.indexOf(N8N_WEBHOOK_PATH_PREFIX) === 0
        );
    }

    function isLoginWebhookUrl(rawUrl) {
        const parsed = parseUrlSafe(rawUrl);
        if (!parsed) return false;
        const normalizedPath = parsed.pathname.replace(/\/+$/, '');
        return (
            parsed.origin === N8N_WEBHOOK_ORIGIN &&
            normalizedPath === N8N_LOGIN_PATH
        );
    }

    function isProtectedWebhookUrl(rawUrl) {
        return isN8nWebhookUrl(rawUrl) && !isLoginWebhookUrl(rawUrl);
    }

    function buildWebhookAuthHeaders(existingHeaders) {
        const headers = new Headers(existingHeaders || undefined);
        const token = getAuthToken();
        if (token) {
            headers.set('Authorization', 'Bearer ' + token);
        }
        return headers;
    }

    function triggerSessionExpiredRedirect() {
        clearAuthSession();
        try {
            sessionStorage.setItem(EXPIRED_MSG_KEY, EXPIRED_MESSAGE);
        } catch (e) {}
        if (!isRedirectingForExpiredSession) {
            isRedirectingForExpiredSession = true;
            window.location.href = 'login.html';
        }
    }

    function consumeExpiredSessionMessage() {
        try {
            const msg = sessionStorage.getItem(EXPIRED_MSG_KEY);
            if (msg) {
                sessionStorage.removeItem(EXPIRED_MSG_KEY);
                return msg;
            }
        } catch (e) {}
        return null;
    }

    function handleLegacySessionOnStartup(options) {
        const isLoginPage = !!(options && options.isLoginPage);
        if (hasStoredSessionWithoutToken()) {
            clearAuthSession();
            if (isLoginPage) {
                return EXPIRED_MESSAGE;
            }
            triggerSessionExpiredRedirect();
            return false;
        }
        if (isLoginPage) {
            return consumeExpiredSessionMessage();
        }
        return true;
    }

    // =========================================================================
    // DEMO MODE LAYER (ROLE: "Admin_Demo")
    // =========================================================================
    const DEMO_ROLE = 'Admin_Demo';
    const DEMO_USER_DISPLAY_NAME = 'Demo Admin';
    const DEMO_USER_EMAIL = 'demo.admin@example.com';
    const DEMO_LOGO_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSi50NI1mTDOYqghUjUynhnUIOMohg05sSdj6iKgK9vif4EZQ5kFRIGnbLDVzAhP4xW3u8dt9qegs2g-at1joGm41VuFgOu0bPO0bfQOaBW6MbO6qOAXYjka_Hcn0-NfoeN95Ud5iRyOOvQjXXlKbllqALrwBtBBTG2PbMvBwjWyA2W54bSwoUuHRodPMJ6k_hzkLpQHpgnnlQLcHQS6-dQQXC1iJ1OAvexxp72WhxPfKTmFDFmBcH3zjFBIzirYIcidBdOuR9Wpxd=s0';
    const DEMO_NAME_MAP_KEY = 'aizburua_demo_name_map_v1';
    const DEMO_EMAIL_MAP_KEY = 'aizburua_demo_email_map_v1';
    const DEMO_USED_COMBOS_KEY = 'aizburua_demo_used_combos_v1';

    // Single constant list of READ JSON paths holding person PII (names, emails, usernames, photos).
    // Never include event names (regatas[].nombre, regatas[].nombre_corto, calendario[].nombre_corto, entrenamientos[].nombre, avisos[].titulo).
    const DEMO_MASK_PATHS = [
        'equipo[].nombre',
        'equipo[].remero',
        'equipo[].remero_nombre',
        'equipo[].email',
        'equipo[].Email',
        'equipo[].correo',
        'equipo[].Correo',
        'equipo[].mail',
        'equipo[].Mail',
        'equipo[].email_usuario',
        'equipo[].correo_electronico',
        'equipo[].usuario_email',
        'equipo[].usuario',
        'equipo[].Usuario',
        'equipo[].foto_url',
        'equipo[].avatar_url',
        'remero.nombre',
        'remero.email',
        'remero.Email',
        'remero.correo',
        'remero.Correo',
        'remero.mail',
        'remero.email_usuario',
        'remero.correo_electronico',
        'remero.usuario_email',
        'remero.usuario',
        'remero.foto_url',
        'remero.avatar_url',
        'companeros[].nombre',
        'entrenamientos[].asistencias[].nombre',
        'entrenamientos[].asistencias[].remero',
        'entrenamientos[].asistencias[].remero_nombre',
        'entrenamientos[].asistencias[].usuario',
        'entrenamientos[].asistencias[].name',
        'entrenamientos[].asistencias[].email',
        'entrenamientos[].asistencias[].foto_url',
        'entrenamientos[].remeros_confirmados[].nombre',
        'entrenamientos[].remeros_confirmados[].remero',
        'entrenamientos[].remeros_confirmados[].remero_nombre',
        'entrenamientos[].remeros_confirmados[].usuario',
        'entrenamientos[].remeros_confirmados[].name',
        'entrenamientos[].remeros_confirmados[].email',
        'entrenamientos[].remeros_confirmados[].foto_url',
        'entrenamientos[].confirmaciones[].nombre',
        'entrenamientos[].confirmaciones[].remero',
        'entrenamientos[].confirmaciones[].email',
        'entrenamientos[].confirmaciones[].foto_url',
        'entrenamientos[].respuestas[].nombre',
        'entrenamientos[].respuestas[].remero',
        'entrenamientos[].respuestas[].email',
        'entrenamientos[].respuestas[].foto_url',
        'entrenamientos[].asistencia_remeros[].nombre',
        'entrenamientos[].asistencia_remeros[].remero',
        'entrenamientos[].asistencia_remeros[].email',
        'entrenamientos[].asistencia_remeros[].foto_url',
        'entrenamientos[].remeros[].nombre',
        'entrenamientos[].remeros[].remero',
        'entrenamientos[].remeros[].email',
        'entrenamientos[].remeros[].foto_url',
        'entrenamientos[].si_lista[]',
        'entrenamientos[].otro_horario_lista[]',
        'entrenamientos[].no_lista[]',
        'entrenamientos[].autor_nombre',
        'entrenamientos[].autor',
        'entrenamientos[].author',
        'entrenamientos[].creado_por',
        'entrenamientos[].publicado_por',
        'avisos[].autor_nombre',
        'avisos[].autor',
        'avisos[].author',
        'avisos[].creado_por',
        'avisos[].publicado_por',
        'regatas[].alineacion[].nombre',
        'regatas[].alineacion[].remero',
        'regatas[].alineacion[].remero_nombre',
        'regatas[].alineacion[].email',
        'regatas[].alineacion[].foto_url',
        'calendario[].asistencias[].nombre',
        'calendario[].autor_nombre',
        'calendario[].autor',
        'calendario[].author',
        'calendario[].creado_por',
        'calendario[].publicado_por',
        'sesiones[].remero_nombre',
        'sesiones[].nombre',
        'sesiones[].email',
        'sesiones[].foto_url',
        'historial_ergometro[].remero_nombre',
        'historial_ergometro[].email',
        'historial_ergometro[].foto_url',
        'remero_nombre',
        'autor_nombre',
        'foto_url'
    ];

    const DEMO_READ_ENDPOINTS = new Set([
        'dashboard-entrenador',
        'dashboard-remero',
        'ranking-ergometro',
        'consulta-pesos-remero',
        'consulta-ergometro-remero'
    ]);

    const DEMO_WRITE_ENDPOINTS = new Set([
        'publicar-aviso',
        'borrar-aviso',
        'publicar-entrenamiento',
        'editar-entrenamiento',
        'borrar-entrenamiento',
        'publicar-calendario-regata',
        'editar-calendario-regata',
        'borrar-calendario-regata',
        'confirmar-asistencia',
        'confirmar-asistencia-entrenamiento',
        'cambio-password',
        'registrar-ergometro',
        'asistencia',
        'registrar-peso',
        'entrenamiento',
        'actualizar-nivel-tecnico',
        'actualizar-estado-ficha',
        'bancada',
        'desbloquear-usuario',
        'bloquear-usuario',
        'alta-remero'
    ]);

    // 45 Basque & Spanish first names + 45 surnames => 2,025 unique combinations
    const DEMO_FIRST_NAMES = [
        'Aitor', 'Iker', 'Unai', 'Mikel', 'Jon', 'Gorka', 'Ander', 'Asier', 'Xabier',
        'Julen', 'Iñigo', 'Eneko', 'Beñat', 'Oier', 'Koldo', 'Andoni', 'Patxi', 'Imanol',
        'Maite', 'Nerea', 'Ane', 'Leire', 'Amaia', 'Irati', 'Miren', 'Idoia', 'Ainhoa',
        'Garazi', 'Izaro', 'Uxue', 'Nahia', 'Lide', 'Oihane', 'Edurne', 'Itziar', 'Nekane',
        'Carlos', 'Pablo', 'Lucía', 'Sofía', 'Diego', 'Elena', 'Marcos', 'Clara', 'Sergio'
    ];

    const DEMO_SURNAMES = [
        'Etxebarria', 'Agirre', 'Mendizabal', 'Salazar', 'Aranburu', 'Zubizarreta', 'Ibarra',
        'Etxeberria', 'Urrutia', 'Bengoetxea', 'Larrañaga', 'Garmendia', 'Goikoetxea', 'Otamendi',
        'Aldama', 'Arrieta', 'Berasategi', 'Urkizu', 'Zabaleta', 'Lizeaga', 'Arozena', 'Olazabal',
        'Bilbao', 'Iglesias', 'Serrano', 'Mendoza', 'Vargas', 'Navarro', 'Ríos', 'Cortés',
        'Herrera', 'Domínguez', 'Cano', 'Ortiz', 'Molina', 'Prieto', 'Ramos', 'Castillo',
        'Suárez', 'Paredes', 'Blanco', 'Vega', 'Crespo', 'Lozano', 'Cabrera'
    ];

    function isDemo() {
        try {
            return (sessionStorage.getItem('rol') || '').trim() === DEMO_ROLE;
        } catch (e) {
            return false;
        }
    }

    function normalizeAsciiLower(str) {
        return String(str || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '');
    }

    function hashStringFNV1a(str) {
        let h = 2166136261;
        for (let i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return h >>> 0;
    }

    let demoNameMapCache = null;
    let demoEmailMapCache = null;
    let demoUsedCombosCache = null;

    function loadDemoMaps() {
        if (demoNameMapCache && demoEmailMapCache && demoUsedCombosCache) return;
        try {
            demoNameMapCache = JSON.parse(sessionStorage.getItem(DEMO_NAME_MAP_KEY) || '{}') || {};
        } catch (e) {
            demoNameMapCache = {};
        }
        try {
            demoEmailMapCache = JSON.parse(sessionStorage.getItem(DEMO_EMAIL_MAP_KEY) || '{}') || {};
        } catch (e) {
            demoEmailMapCache = {};
        }
        try {
            const arr = JSON.parse(sessionStorage.getItem(DEMO_USED_COMBOS_KEY) || '[]');
            demoUsedCombosCache = new Set(Array.isArray(arr) ? arr : []);
        } catch (e) {
            demoUsedCombosCache = new Set();
        }
    }

    function persistDemoMaps() {
        try {
            sessionStorage.setItem(DEMO_NAME_MAP_KEY, JSON.stringify(demoNameMapCache));
            sessionStorage.setItem(DEMO_EMAIL_MAP_KEY, JSON.stringify(demoEmailMapCache));
            sessionStorage.setItem(DEMO_USED_COMBOS_KEY, JSON.stringify(Array.from(demoUsedCombosCache)));
        } catch (e) {}
    }

    function buildFakeIdentityForKey(key) {
        loadDemoMaps();
        const total = DEMO_FIRST_NAMES.length * DEMO_SURNAMES.length;
        const startIdx = hashStringFNV1a(key) % total;
        let idx = startIdx;
        let comboKey = '';
        for (let step = 0; step < total; step++) {
            const firstIdx = Math.floor(idx / DEMO_SURNAMES.length) % DEMO_FIRST_NAMES.length;
            const lastIdx = idx % DEMO_SURNAMES.length;
            const candidateKey = firstIdx + '_' + lastIdx;
            if (!demoUsedCombosCache.has(candidateKey)) {
                comboKey = candidateKey;
                break;
            }
            idx = (idx + 1) % total;
        }
        if (!comboKey) {
            const firstIdx = Math.floor(startIdx / DEMO_SURNAMES.length) % DEMO_FIRST_NAMES.length;
            const lastIdx = startIdx % DEMO_SURNAMES.length;
            comboKey = firstIdx + '_' + lastIdx;
        }
        demoUsedCombosCache.add(comboKey);
        const parts = comboKey.split('_');
        const first = DEMO_FIRST_NAMES[Number(parts[0])];
        const last = DEMO_SURNAMES[Number(parts[1])];
        const fullName = first + ' ' + last;
        const email = normalizeAsciiLower(first) + '.' + normalizeAsciiLower(last) + '@example.com';
        return { fullName: fullName, email: email };
    }

    function demoGetFakeName(realName) {
        if (realName === null || realName === undefined) return realName;
        const raw = String(realName).trim();
        if (!raw) return raw;
        const lower = raw.toLowerCase();
        if (lower === 'admin' || lower === 'administrador' || lower === 'demo admin') {
            return DEMO_USER_DISPLAY_NAME;
        }
        if (lower === 'entrenador' || lower === 'supervisor' || lower === 'club' || lower === 'sistema' || lower === 'remero') {
            return raw;
        }
        loadDemoMaps();
        const mapKey = raw.toUpperCase();
        if (demoNameMapCache[mapKey]) {
            return demoNameMapCache[mapKey];
        }
        const identity = buildFakeIdentityForKey('NAME:' + mapKey);
        demoNameMapCache[mapKey] = identity.fullName;
        if (!demoEmailMapCache['FOR_NAME:' + mapKey]) {
            demoEmailMapCache['FOR_NAME:' + mapKey] = identity.email;
        }
        persistDemoMaps();
        return identity.fullName;
    }

    function demoGetFakeEmail(realEmail, associatedRealName) {
        if (realEmail === null || realEmail === undefined) return realEmail;
        const rawEmail = String(realEmail).trim();
        if (!rawEmail) return rawEmail;
        loadDemoMaps();
        const emailKey = rawEmail.toLowerCase();
        if (demoEmailMapCache[emailKey]) {
            return demoEmailMapCache[emailKey];
        }
        let fakeEmail = '';
        if (associatedRealName && String(associatedRealName).trim()) {
            const nameKey = String(associatedRealName).trim().toUpperCase();
            if (!demoNameMapCache[nameKey]) {
                demoGetFakeName(associatedRealName);
            }
            fakeEmail = demoEmailMapCache['FOR_NAME:' + nameKey] || '';
        }
        if (!fakeEmail) {
            const identity = buildFakeIdentityForKey('EMAIL:' + emailKey);
            fakeEmail = identity.email;
        }
        demoEmailMapCache[emailKey] = fakeEmail;
        persistDemoMaps();
        return fakeEmail;
    }

    function isPhotoField(key) {
        return key === 'foto_url' || key === 'avatar_url';
    }

    function isEmailField(key) {
        return (
            key === 'email' ||
            key === 'Email' ||
            key === 'correo' ||
            key === 'Correo' ||
            key === 'mail' ||
            key === 'Mail' ||
            key === 'email_usuario' ||
            key === 'correo_electronico' ||
            key === 'usuario_email'
        );
    }

    function maskLeafValue(key, val, ownerObj) {
        if (val === null || val === undefined) return val;
        if (isPhotoField(key)) {
            return DEMO_LOGO_URL;
        }
        if (isEmailField(key)) {
            if (Array.isArray(val)) {
                return val.map(function (v) { return typeof v === 'string' ? demoGetFakeEmail(v, ownerObj && (ownerObj.nombre || ownerObj.remero || ownerObj.remero_nombre)) : v; });
            }
            if (val && typeof val === 'object') {
                const cloned = Object.assign({}, val);
                if (typeof cloned.email === 'string') cloned.email = demoGetFakeEmail(cloned.email, ownerObj && ownerObj.nombre);
                if (typeof cloned.Email === 'string') cloned.Email = demoGetFakeEmail(cloned.Email, ownerObj && ownerObj.nombre);
                if (typeof cloned.correo === 'string') cloned.correo = demoGetFakeEmail(cloned.correo, ownerObj && ownerObj.nombre);
                return cloned;
            }
            if (typeof val === 'string') {
                const rawTrim = val.trim();
                return rawTrim ? demoGetFakeEmail(rawTrim, ownerObj && (ownerObj.nombre || ownerObj.remero || ownerObj.remero_nombre)) : val;
            }
            return val;
        }
        if (key === 'usuario' || key === 'Usuario') {
            if (typeof val === 'string' && val.trim()) {
                return val.includes('@')
                    ? demoGetFakeEmail(val, ownerObj && (ownerObj.nombre || ownerObj.remero))
                    : demoGetFakeName(val);
            }
            return val;
        }
        if (typeof val === 'string') {
            return val.trim() ? demoGetFakeName(val) : val;
        }
        return val;
    }

    function applyMaskPath(node, segments, idx) {
        if (node === null || node === undefined || idx >= segments.length) return;
        const seg = segments[idx];
        const isLast = idx === segments.length - 1;
        const isArraySeg = seg.endsWith('[]');
        const key = isArraySeg ? seg.slice(0, -2) : seg;

        if (typeof node !== 'object') return;
        const val = node[key];
        if (val === undefined || val === null) return;

        if (isArraySeg) {
            if (!Array.isArray(val)) return;
            for (let i = 0; i < val.length; i++) {
                if (isLast) {
                    if (typeof val[i] === 'string' && val[i].trim()) {
                        val[i] = demoGetFakeName(val[i]);
                    }
                } else {
                    applyMaskPath(val[i], segments, idx + 1);
                }
            }
        } else if (isLast) {
            // Keep original object reference for paired name/email lookup via snapshot
            node[key] = maskLeafValue(key, val, node);
        } else {
            applyMaskPath(val, segments, idx + 1);
        }
    }

    function demoMask(input) {
        if (input === null || input === undefined || typeof input !== 'object') return input;
        let clone;
        try {
            clone = JSON.parse(JSON.stringify(input));
        } catch (e) {
            return input;
        }

        // Handle top-level array responses safely if any READ endpoint ever returns one
        if (Array.isArray(clone)) {
            return clone.map(function (item) {
                return demoMask(item);
            });
        }

        // First pre-register all real names in equipo/remero/sesiones so paired emails use the exact same fake identity
        if (Array.isArray(clone.equipo)) {
            clone.equipo.forEach(function (r) {
                if (r && typeof r.nombre === 'string' && r.nombre.trim()) {
                    demoGetFakeName(r.nombre);
                }
            });
        }
        if (clone.remero && typeof clone.remero.nombre === 'string' && clone.remero.nombre.trim()) {
            demoGetFakeName(clone.remero.nombre);
        }

        // Snapshot real names before masking emails so email pairing always resolves cleanly
        const maskEmailsWithRealName = function (obj) {
            if (!obj || typeof obj !== 'object') return;
            const realName = obj.nombre || obj.remero || obj.remero_nombre || '';
            Object.keys(obj).forEach(function (k) {
                if (isEmailField(k) && obj[k]) {
                    obj[k] = maskLeafValue(k, obj[k], { nombre: realName });
                }
            });
        };
        if (Array.isArray(clone.equipo)) clone.equipo.forEach(maskEmailsWithRealName);
        if (clone.remero) maskEmailsWithRealName(clone.remero);

        // Apply every path from the single DEMO_MASK_PATHS constant list
        for (let i = 0; i < DEMO_MASK_PATHS.length; i++) {
            const segments = DEMO_MASK_PATHS[i].split('.');
            const lastSeg = segments[segments.length - 1];
            // Skip email fields already paired above to avoid double-hashing
            if (isEmailField(lastSeg) && (segments[0] === 'equipo[]' || segments[0] === 'remero') && segments.length === 2) {
                continue;
            }
            applyMaskPath(clone, segments, 0);
        }

        // Ensure real foto_url never slips through on nested user arrays even if empty
        if (Array.isArray(clone.equipo)) {
            clone.equipo.forEach(function (r) {
                if (r && typeof r === 'object') r.foto_url = DEMO_LOGO_URL;
            });
        }
        if (clone.remero && typeof clone.remero === 'object') {
            clone.remero.foto_url = DEMO_LOGO_URL;
        }
        if (Array.isArray(clone.sesiones)) {
            clone.sesiones.forEach(function (s) {
                if (s && typeof s === 'object' && 'foto_url' in s) s.foto_url = DEMO_LOGO_URL;
            });
        }

        return clone;
    }

    function getWebhookEndpointName(rawUrl) {
        const parsed = parseUrlSafe(rawUrl);
        if (!parsed || parsed.origin !== N8N_WEBHOOK_ORIGIN) return '';
        if (parsed.pathname.indexOf(N8N_WEBHOOK_PATH_PREFIX) !== 0) return '';
        return parsed.pathname.slice(N8N_WEBHOOK_PATH_PREFIX.length).replace(/\/+$/, '');
    }

    function enforceDemoSessionIdentity() {
        if (!isDemo()) return;
        try {
            sessionStorage.setItem('nombre', DEMO_USER_DISPLAY_NAME);
            sessionStorage.setItem('email', DEMO_USER_EMAIL);
            sessionStorage.setItem('foto_url', DEMO_LOGO_URL);
        } catch (e) {}
    }

    function renderDemoModeBanner() {
        if (!isDemo()) return;
        if (document.getElementById('demo-mode-banner')) return;
        const badge = document.createElement('div');
        badge.id = 'demo-mode-banner';
        badge.setAttribute('role', 'status');
        badge.className = 'fixed bottom-3 left-3 z-[200] pointer-events-none select-none inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-950/90 text-amber-300 border border-amber-500/50 shadow-lg font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm';
        const dot = document.createElement('span');
        dot.className = 'w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0';
        const label = document.createElement('span');
        label.textContent = 'DEMO MODE - fictitious data';
        badge.appendChild(dot);
        badge.appendChild(label);
        document.body.appendChild(badge);
    }

    function buildSimulatedWriteResponse(endpointName, init) {
        let payload = {
            status: 'ok',
            ok: true,
            code: 'OK',
            demo: true,
            message: 'OK (modo demo)'
        };
        if (endpointName === 'actualizar-estado-ficha') {
            let parsedBody = {};
            try {
                if (init && typeof init.body === 'string') {
                    parsedBody = JSON.parse(init.body) || {};
                }
            } catch (e) {}
            payload = {
                status: 'ok',
                ok: true,
                code: 'ESTADO_ACTUALIZADO',
                plantilla_id: parsedBody.plantilla_id || '',
                estado_ficha: parsedBody.estado_ficha || 'Activo',
                demo: true
            };
        }
        return new Response(JSON.stringify(payload), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    enforceDemoSessionIdentity();
    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', renderDemoModeBanner);
        } else {
            renderDemoModeBanner();
        }
    }

    window.DEMO_ROLE = DEMO_ROLE;
    window.DEMO_USER_DISPLAY_NAME = DEMO_USER_DISPLAY_NAME;
    window.DEMO_USER_EMAIL = DEMO_USER_EMAIL;
    window.DEMO_LOGO_URL = DEMO_LOGO_URL;
    window.DEMO_MASK_PATHS = DEMO_MASK_PATHS;
    window.DEMO_READ_ENDPOINTS = DEMO_READ_ENDPOINTS;
    window.DEMO_WRITE_ENDPOINTS = DEMO_WRITE_ENDPOINTS;
    window.isDemo = isDemo;
    window.demoMask = demoMask;
    window.demoGetFakeName = demoGetFakeName;
    window.demoGetFakeEmail = demoGetFakeEmail;
    window.enforceDemoSessionIdentity = enforceDemoSessionIdentity;

    window.N8N_WEBHOOK_ORIGIN = N8N_WEBHOOK_ORIGIN;
    window.N8N_WEBHOOK_BASE_URL = N8N_WEBHOOK_ORIGIN + N8N_WEBHOOK_PATH_PREFIX;
    window.SESSION_EXPIRED_MESSAGE = EXPIRED_MESSAGE;
    window.getAuthToken = getAuthToken;
    window.clearAuthSession = clearAuthSession;
    window.hasStoredSession = hasStoredSession;
    window.hasStoredSessionWithoutToken = hasStoredSessionWithoutToken;
    window.isN8nWebhookUrl = isN8nWebhookUrl;
    window.isLoginWebhookUrl = isLoginWebhookUrl;
    window.isProtectedWebhookUrl = isProtectedWebhookUrl;
    window.buildWebhookAuthHeaders = buildWebhookAuthHeaders;
    window.triggerSessionExpiredRedirect = triggerSessionExpiredRedirect;
    window.consumeExpiredSessionMessage = consumeExpiredSessionMessage;
    window.handleLegacySessionOnStartup = handleLegacySessionOnStartup;

    if (typeof window.fetch === 'function' && !window.fetch.__aizburuaAuthWrapped) {
        const nativeFetch = window.fetch.bind(window);
        const wrappedFetch = function (input, init) {
            const requestUrl =
                typeof input === 'string'
                    ? input
                    : typeof URL !== 'undefined' && input instanceof URL
                    ? input.href
                    : input && typeof input.url === 'string'
                    ? input.url
                    : '';

            if (!isProtectedWebhookUrl(requestUrl)) {
                return nativeFetch(input, init);
            }

            const endpointName = getWebhookEndpointName(requestUrl);
            if (isDemo() && DEMO_WRITE_ENDPOINTS.has(endpointName)) {
                return new Promise(function (resolve) {
                    setTimeout(function () {
                        resolve(buildSimulatedWriteResponse(endpointName, init));
                    }, 400);
                });
            }

            let targetInput = input;
            let nextInit = init;

            if (typeof Request !== 'undefined' && input instanceof Request) {
                const mergedHeaders = buildWebhookAuthHeaders(
                    (init && init.headers) || input.headers
                );
                targetInput = new Request(
                    input,
                    Object.assign({}, init || {}, { headers: mergedHeaders })
                );
                nextInit = undefined;
            } else {
                const mergedHeaders = buildWebhookAuthHeaders(init && init.headers);
                nextInit = Object.assign({}, init || {}, { headers: mergedHeaders });
            }

            return nativeFetch(targetInput, nextInit).then(function (response) {
                if (response && response.status === 401) {
                    triggerSessionExpiredRedirect();
                    return new Promise(function () {});
                }
                if (response && response.status === 403) {
                    if (endpointName === 'actualizar-estado-ficha') {
                        return response;
                    }
                    let currentRol = '';
                    try {
                        currentRol = (sessionStorage.getItem('rol') || '').trim();
                    } catch (e) {}
                    if (currentRol === 'Supervisor' || currentRol === 'Supervisor y Remero') {
                        return response;
                    }
                    triggerSessionExpiredRedirect();
                    return new Promise(function () {});
                }
                if (isDemo() && DEMO_READ_ENDPOINTS.has(endpointName) && response && response.ok) {
                    return response.clone().json().then(function (json) {
                        const masked = demoMask(json);
                        return new Response(JSON.stringify(masked), {
                            status: response.status,
                            statusText: response.statusText,
                            headers: { 'Content-Type': 'application/json' }
                        });
                    }).catch(function () {
                        return response;
                    });
                }
                return response;
            });
        };
        wrappedFetch.__aizburuaAuthWrapped = true;
        window.fetch = wrappedFetch;
    }
})();
