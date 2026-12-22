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
                return response;
            });
        };
        wrappedFetch.__aizburuaAuthWrapped = true;
        window.fetch = wrappedFetch;
    }
})();
