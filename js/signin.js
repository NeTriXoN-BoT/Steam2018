// The window while Steam starts and the login window: as small as in 2018, each step as high as what is in it,
// with the old client's words. Without this script both keep Steam's size and today's words.
(() => {
    if (window.__s18Signin) return;
    const steam = window.opener?.LocalizationManager ? window.opener : window;

    // ---- the old client's own words (written by preview/gen-words.py) ----
    // <words>
    const LABELS = ["connecting", "configuring", "exiting", "title", "account", "password", "remember", "login", "cancel", "forgot", "retrieve", "noaccount", "create"];
    const WORDS = {
        "en": ["Connecting Steam account: %AccountName%...", "Updating User Configuration...", "Exiting...", "Steam Login", "Account name", "Password", "Remember my password", "Login", "Cancel", "Need help with sign in?", "I can't sign in...", "Don't have a Steam account?", "Create a new account..."],
        "de": ["Verbindung mit Steam-Account %AccountName% wird hergestellt …", "Benutzerkonfiguration wird aktualisiert …", "Beenden …", "Steam-Anmeldung", "Accountname", "Passwort", "Mein Passwort speichern", "Anmelden", "Abbrechen", "Probleme beim Anmelden?", "Ich kann mich nicht anmelden …", "Noch keinen Steam-Account?", "Neuen Account erstellen …"],
        "fr": ["Connexion au compte Steam : %AccountName%...", "Mise à jour de la configuration utilisatrice…", "Sortie…", "Connexion à Steam", "Compte", "Mot de passe", "Mémoriser mon mot de passe", "Connexion", "Annuler", "Besoin d'aide pour vous connecter ?", "Je ne peux pas me connecter...", "Pas de compte Steam ?", "Créer un compte..."],
        "it": ["Connessione all'account di Steam: %AccountName%...", "Aggiornamento della configurazione dell'utente...", "Uscita in corso...", "Accesso a Steam", "Nome dell'account", "Password", "Ricorda la mia password", "Accedi", "Annulla", "Hai bisogno di aiuto?", "Non riesco ad accedere...", "Non hai un account di Steam?", "Crea un nuovo account..."],
        "ko": ["Steam 계정 연결: %AccountName%...", "사용자 설정을 갱신하고 있습니다...", "Steam을 종료합니다...", "Steam 로그인", "계정 이름", "비밀번호", "비밀번호 저장", "로그인", "취소", "도움이 필요하신가요?", "로그인할 수 없습니다...", "Steam 계정이 없으신가요?", "새 계정 만들기..."],
        "es": ["Conectando a la cuenta de Steam: %AccountName%...", "Actualizando la configuración del usuario...", "Saliendo...", "Inicio de sesión en Steam", "Nombre de cuenta", "Contraseña", "Recordar mi contraseña", "Iniciar sesión", "Cancelar", "¿No puedes iniciar sesión?", "Necesito ayuda para iniciar sesión", "¿No tienes una cuenta de Steam?", "Crear una cuenta nueva"],
        "es-419": ["Conectando a la cuenta de Steam: %AccountName%...", "Actualizando la configuración del usuario...", "Saliendo...", "Inicio de sesión en Steam", "Nombre de cuenta", "Contraseña", "Recordar mi contraseña", "Iniciar sesión", "Cancelar", "¿No puedes iniciar sesión?", "Necesito ayuda para iniciar sesión", "¿No tienes una cuenta de Steam?", "Crear una cuenta nueva"],
        "zh-cn": ["正在连接 Steam 帐户：%AccountName%…", "正在更新用户配置…", "退出中...", "Steam 登录", "帐户名称", "密码", "记住我的密码", "登录", "取消", "登录时需要帮助吗？", "我无法登录…", "还没有 Steam 帐户？", "创建一个新的帐户…"],
        "zh-tw": ["正在連線到 Steam 帳戶：%AccountName%…", "上傳使用者設定中…", "正在結束…", "Steam 登入狀態", "帳戶名稱", "密碼", "記住我的密碼", "登入", "取消", "需要登入協助嗎？", "我無法登入…", "沒有 Steam 帳戶？", "建立新帳戶…"],
        "ru": ["Подключение к аккаунту Steam: %AccountName%…", "Обновление настроек пользователя…", "Выход…", "Вход в Steam", "Имя аккаунта", "Пароль", "Запомнить мой пароль", "Войти", "Отмена", "Не можете войти?", "Не могу войти в аккаунт…", "Нет аккаунта Steam?", "Создать новый аккаунт..."],
        "th": ["กำลังเชื่อมต่อบัญชี Steam:  %AccountName%...", "กำลังอัปเดตการตั้งค่าของผู้ใช้...", "กำลังออก ...", "การเข้าสู่ระบบ Steam", "ชื่อบัญชี", "รหัสผ่าน", "จำรหัสผ่านไว้", "เข้าสู่ระบบ", "ยกเลิก", "ต้องการความช่วยเหลือ?", "ฉันไม่สามารถเข้าสู่ระบบได้...", "ยังไม่มีบัญชี Steam?", "สร้างบัญชีใหม่..."],
        "ja": ["Steam アカウント：%AccountName% に接続中...", "ユーザー設定を更新中...", "終了中...", "Steamサインイン", "アカウント名", "パスワード", "パスワードを保存する", "ログイン", "取り消し", "サインインでヘルプが必要ですか？", "サインインできません...", "アカウントを未登録ですか?", "新しいアカウントの作成..."],
        "pt": ["A ligar à conta Steam: %AccountName%...", "A atualizar configuração do utilizador...", "A sair...", "Iniciar sessão no Steam", "Nome da conta", "Palavra-passe", "Memorizar palavra-passe", "Iniciar sessão", "Cancelar", "Precisas de ajuda?", "Não consigo iniciar sessão...", "Não tens uma conta Steam?", "Criar uma nova conta..."],
        "pt-br": ["Conectando-se ao Steam: %AccountName%...", "Atualizando configurações do usuário...", "Saindo ...", "Iniciar a sessão no Steam", "Nome de usuário", "Senha", "Lembrar senha", "Iniciar sessão", "Cancelar", "Precisa de ajuda?", "Não consigo iniciar a sessão...", "Não possui uma conta Steam?", "Criar uma nova conta..."],
        "pl": ["Łączenie z kontem Steam: %AccountName%…", "Aktualizowanie konfiguracji użytkownika…", "Zamykanie…", "Logowanie do Steam", "Nazwa konta", "Hasło", "Zapamiętaj moje hasło", "Zaloguj", "Anuluj", "Potrzebna pomoc z logowaniem?", "Nie mogę się zalogować…", "Nie masz konta na Steam?", "Utwórz nowe konto…"],
        "da": ["Tilslutter Steam-konto: %AccountName%...", "Opdaterer brugerkonfiguration...", "Afslutter...", "Steam-login", "Kontonavn", "Adgangskode", "Husk min adgangskode", "Log på", "Annuller", "Brug for hjælp med at logge ind?", "Jeg kan ikke logge på...", "Har du ikke en Steam-konto?", "Opret en ny konto..."],
        "nl": ["Verbinden met Steam-account %AccountName%...", "Gebruikersconfiguratie bijwerken ...", "Afsluiten ...", "Aanmelden bij Steam", "Accountnaam", "Wachtwoord", "Wachtwoord onthouden", "Inloggen", "Annuleren", "Hulp nodig met inloggen?", "Ik kan niet inloggen ...", "Heb je nog geen Steam-account?", "Nieuw account maken ..."],
        "fi": ["Muodostetaan yhteyttä Steam-tiliin: %AccountName%...", "Päivitetään käyttäjän asetuksia...", "Lopetetaan...", "Kirjautuminen Steamiin", "Tilin nimi", "Salasana", "Muista salasana", "Kirjaudu sisään", "Peruuta", "Ongelmia sisäänkirjautumisessa?", "En pääse tilille sisään...", "Eikö sinulla ole vielä Steam-tiliä?", "Luo uusi tili..."],
        "no": ["Kobler til Steam-konto: %AccountName% …", "Oppdaterer brukerkonfigurasjon …", "Avslutter …", "Innlogging på Steam", "Kontonavn", "Passord", "Husk passordet", "Logg inn", "Avbryt", "Trenger du hjelp med å logge inn?", "Jeg kan ikke logge inn …", "Har du ikke en Steam-konto?", "Opprett en ny konto …"],
        "sv": ["Ansluter till Steam-konto: %AccountName% ...", "Uppdaterar användarkonfiguration ...", "Avslutar ...", "Inloggning på Steam", "Kontonamn", "Lösenord", "Kom ihåg mitt lösenord", "Logga in", "Avbryt", "Behöver du hjälp med att logga in?", "Jag kan inte logga in ...", "Har du inget Steam-konto?", "Skapa nytt konto ..."],
        "hu": ["Kapcsolódás %AccountName% Steam fiókjához...", "Felhasználói beállítások frissítése...", "Kilépés ...", "Steam bejelentkezés", "Fióknév", "Jelszó", "Jelszó megjegyzése", "Bejelentkezés", "Mégse", "Segítség kell a bejelentkezéshez?", "Nem tudok bejelentkezni...", "Nincs Steam fiókod?", "Új fiók létrehozása..."],
        "cs": ["Připojování k účtu služby Steam: %AccountName%...", "Aktualizování uživatelské konfigurace…", "Ukončování...", "Přihlášení do služby Steam", "Název účtu", "Heslo", "Zapamatovat heslo", "Přihlásit se", "Zrušit", "Potřebujete pomoc s přihlášením?", "Nemohu se přihlásit...", "Ještě nemáte účet služby Steam?", "Vytvořit nový účet..."],
        "ro": ["Se conectează la contul Steam: %AccountName%...", "Se actualizează configurația utilizatorului...", "Ieșire...", "Conectarea la Steam", "Nume cont", "Parolă", "Memorează-mi parola", "Conectare", "Anulare", "Ai nevoie de ajutor la conectare?", "Nu mă pot autentifica...", "Nu ai un cont Steam?", "Creează un cont nou..."],
        "tr": ["Bağlanılan Steam hesabı: %AccountName%...", "Kullanıcı yapılandırması güncelleniyor...", "Kapatılıyor ...", "Steam'e Giriş", "Hesap adı", "Parola", "Parolamı hatırla", "GİRİŞ YAP", "İptal Et", "Giriş yaparken yardım mı lazım?", "GİRİŞ YAPAMIYORUM...", "Steam hesabınız yok mu?", "YENİ HESAP OLUŞTUR..."],
        "bg": ["Свързване със Steam акаунт: %AccountName%…", "Обновяване на потребителската конфигурация…", "Излизане…", "Steam вписване", "Име на акаунта", "Парола", "Запомняне на паролата", "Вход", "Отказ", "Нужна Ви е помощ с вписването?", "Не мога да се впиша…", "Нямате Steam акаунт?", "Създаване на нов акаунт…"],
        "el": ["Σύνδεση λογαριασμού Steam: %AccountName%...", "Γίνεται ενημέρωση των ρυθμίσεων χρήστη…", "Έξοδος ...", "Σύνδεση στο Steam", "Όνομα λογαριασμού", "Συνθηματικό", "Απομνημόνευση συνθηματικού", "ΣΥΝΔΕΣΗ", "ΑΚΥΡΩΣΗ", "Χρειάζεστε βοήθεια με τη σύνδεση;", "ΔΕΝ ΜΠΟΡΩ ΝΑ ΣΥΝΔΕΘΩ…", "Δεν έχετε λογαριασμό Steam;", "ΔΗΜΙΟΥΡΓΙΑ ΝΕΟΥ ΛΟΓΑΡΙΑΣΜΟΥ..."],
        "uk": ["Підключення до акаунта Steam: %AccountName%…", "Оновлення налаштувань користувача…", "Йде завершення роботи…", "Вхід у Steam", "Логін", "Пароль", "Запам’ятати мій пароль", "Увійти", "Скасувати", "Потрібна допомога щодо авторизації?", "Я не можу авторизуватися…", "Не маєте акаунта Steam?", "Зареєструвати новий акаунт…"],
        "vi": ["Đang kết nối tài khoản Steam: %AccountName%...", "Đang cập nhật thông tin cấu hình người dùng...", "Đang thoát ...", "Đăng nhập Steam", "Tên tài khoản", "Mật khẩu", "Nhớ mật khẩu của tôi", "Đăng nhập", "Hủy", "Cần hỗ trợ đăng nhập?", "Không thể đăng nhập...", "Không có tài khoản Steam?", "Tạo một tài khoản mới..."],
        "id": ["Menghubungkan ke akun Steam: %AccountName%...", "Memperbarui Konfigurasi Pengguna...", "Keluar...", "Login Steam", "Nama Akun", "Kata Sandi", "Simpan kata sandiku", "Login", "Batal", "Butuh bantuan untuk masuk?", "Tidak bisa login...", "Tidak punya akun Steam?", "Buat akun baru..."],
        "ms": ["Sedang menyambung ke akaun Steam: %AccountName%...", "Sedang Mengemas kini Konfigurasi Pengguna...", "Sedang keluar...", "Daftar Masuk Steam", "Nama akaun", "Kata laluan", "Ingat kata laluan saya", "Log masuk", "Batalkan", "Perlukan bantuan untuk daftar masuk?", "Saya tidak boleh daftar masuk...", "Tidak ada akaun Steam?", "Cipta akaun baharu..."],
        "ar": ["جارٍ الاتصال بحساب Steam: %accountname%...", "جارٍ تحديث إعدادات المستخدم...", "جارٍ الخروج...", "تسجيل الدخول إلى Steam", "اسم الحساب", "كلمة المرور", "تذكر كلمة المرور", "تسجيل الدخول", "إلغاء", "هل تحتاج إلى مساعدة؟", "لا يمكنني تسجيل الدخول...", "ليس لديك حساب Steam؟", "إنشاء حساب جديد..."]
    };
    // </words>

    const code = (() => {
        let wanted = "";
        try { wanted = steam.LocalizationManager.GetPreferredLocales()[0]; } catch { /* ask the browser */ }
        const c = (wanted || navigator.language || "en").toLowerCase().replace("_", "-");
        if (WORDS[c]) return c;
        if (/^zh-(hant|hk|mo)/.test(c)) return "zh-tw";
        const base = { zh: "zh-cn", nb: "no", nn: "no" }[c.slice(0, 2)] || c.split("-")[0];
        return WORDS[base] ? base : "";
    })();
    const word = label => WORDS[code]?.[LABELS.indexOf(label)] || "";
    const today = key => {
        try {
            const t = steam.LocalizationManager.LocalizeString(key);
            return t && !t.startsWith("#") ? t : "";
        } catch { return ""; }
    };
    const root = document.documentElement;
    const find = (selector, from = document) => from.querySelector(selector);
    // The word stands in an attribute and the style file shows it, so Steam's own text stays as it is
    const say = (e, text) => {
        if (!e || e.dataset.s18Say === text) return;
        if (text) e.dataset.s18Say = text;
        else delete e.dataset.s18Say;
    };

    const START = ".ALIKoeQQuBs-", FORM = ".u95III-ojfU-.Kv7QdVcb2UI-", ACCOUNTS = "._2kR6F-RzxEw-", PIN = ".KUQRRDck5ss-", STEP = "._3M1tVbU6uAM-";

    function start(view) {
        const line = find("._66wxc2vLW9A-", view);
        const text = line?.textContent.trim() || "";
        let name = "";
        try { name = steam.loginStore?.accountName || steam.loginStore?.currentUser?.accountName || ""; } catch { /* without a name */ }
        const old = {
            [today("#Login_WaitingForServer")]: name && word("connecting").replace(/%accountname%/i, name),
            [today("#Login_LoadingLibrary")]: word("configuring"),
            [today("#Login_ShuttingDown")]: word("exiting")
        }[text];
        say(line, text && old || "");
    }

    function form(view) {
        const [name, password] = view.querySelectorAll(".WNU0cJCzPqA- .F2-23fRyFdg-");
        say(name, word("account"));
        say(password, word("password"));
        say(find("._9ehBJOSNpjY- .H2e67uoFTZo-", view), word("remember"));
        const buttons = find("._5HbDhenxKKA-, .SJJMt5-Nlqc-", view);
        say(buttons && find("button", buttons), word("login"));
        if (buttons && buttons.children.length < 2) {
            const cancel = document.createElement("button");
            cancel.type = "button";
            cancel.className = "s18-cancel";
            cancel.textContent = word("cancel") || today("#Button_Cancel") || "Cancel";
            cancel.onclick = () => find(".closeButton")?.click();
            if (find(".closeButton")) buttons.append(cancel);
        }
        const error = find(".A44IVG2oXaA-", view);
        if (error) error.classList.toggle("s18-error", !!error.textContent.trim());
        const more = find(".-iy7zxvavFA-", view);
        if (more) more.dataset.s18Help = word("forgot");
        say(find(".-iy7zxvavFA- > .aDxXoSR2-2M-", view), word("retrieve"));
        say(find("._0wUoYmLYupw- .V6VD9IECTcA-", view), word("noaccount"));
        say(find("._0wUoYmLYupw- .aDxXoSR2-2M-", view), word("create"));
    }

    // width of the window for each view. Its height follows from the last thing in it
    function look() {
        let e, kind = "", width = 480, least = 0;
        if ((e = find(START))) { kind = "start"; width = 356; least = 97; start(e); }
        else if ((e = find(FORM))) { kind = "form"; if (find(".Lw5H9Bgq0ww-", e)) width = 700; form(e); }
        else if ((e = find(ACCOUNTS))) kind = "accounts";
        else if ((e = find(PIN))) kind = "pin";
        else if ((e = find(STEP))) kind = "step";
        if (!kind) return;
        root.dataset.s18Signin = kind;
        const bar = find(".whfPHUzUIzY-");
        if (bar) bar.dataset.s18Title = kind === "start" ? "Steam" : word("title") || "Steam";
        fit(width, Math.max(least, Math.ceil(e.getBoundingClientRect().bottom) + 1));
    }

    let size = "", busy = Promise.resolve(), stays = false;
    const until = async (right, longest) => {
        for (const end = Date.now() + longest; !right() && Date.now() < end;) await new Promise(r => setTimeout(r, 20));
        return right();
    };
    function fit(width, height) {
        if (stays || size === width + "x" + height) return;
        size = width + "x" + height;
        const own = window.SteamClient?.Window;
        if (!own?.ResizeTo || !own.GetWindowDimensions) return;
        // one after the other: the window keeps its middle where it was
        busy = busy.then(async () => {
            if (stays || size !== width + "x" + height) return;
            const was = await own.GetWindowDimensions(), from = innerWidth, tall = innerHeight;
            const there = () => Math.abs(innerWidth - width) < 3 && Math.abs(innerHeight - height) < 3;
            own.ResizeTo(width, height, true);
            // A screen with its own scale may count in other units: once more with the difference. If that is not it either,
            // the window gets its first size back and keeps it; everything fits in there too
            if (!await until(there, 600)) {
                const scale = innerWidth === from && innerHeight === tall ? 0 : width / innerWidth;
                if (scale > 0.3 && scale < 4) own.ResizeTo(Math.round(width * scale), Math.round(height * scale), true);
                if (!scale || !await until(there, 600)) {
                    stays = true;
                    if (scale) own.ResizeTo(was.width, was.height, false);
                    return;
                }
            }
            const now = await own.GetWindowDimensions();
            if (was.width !== now.width || was.height !== now.height)
                own.MoveTo(Math.round(was.x + (was.width - now.width) / 2), Math.round(was.y + (was.height - now.height) / 2), false);
        }).catch(() => { stays = true; });
    }

    // only in the window that holds these views; it is empty when Steam opens it
    let timer = 0;
    const soon = () => { if (!timer) timer = requestAnimationFrame(() => { timer = 0; look(); }); };
    const watch = () => {
        window.__s18Signin = { look };
        new MutationObserver(soon).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class", "disabled"] });
        window.addEventListener("resize", soon);
        document.fonts?.ready.then(soon);
        for (const link of document.querySelectorAll('link[rel="stylesheet"]')) link.addEventListener("load", soon, { once: true });
        look();
    };
    if (/^SP DesktopLoginWindow/.test(window.name)) watch();
    else if (find(".vFrnDKZM1hQ-")) watch();
    else if (/^PopupWindow_|SignIn|Login/.test(window.name)) {
        // "sign in again" opens in an ordinary window of Steam
        let tries = 0;
        const wait = setInterval(() => {
            if (find(".vFrnDKZM1hQ-")) { clearInterval(wait); watch(); }
            else if (++tries > 20) clearInterval(wait);
        }, 100);
    }
})();
