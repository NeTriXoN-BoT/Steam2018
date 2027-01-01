/* Library layout that styles alone cannot bring back:
   - 18px rows in the game list, no header when there is only one group
   - VIEW buttons: details, list (a table with the groups, columns to choose) and grid (wide banners with a size slider)
   - LIBRARY opens on a game
   - news entries with the date below the headline
   - DLC as a table, the game's categories below the links
   - labels in the wording of the old client and in Steam's language */
(() => {
    if (window.__s18Layout) return;
    const ROW = 18;
    const HEAD = 20;        // a group's heading, 19px of it are filled
    const TOP = 2;          // air above the first line
    const GROUP_GAP = 10;   // air above every group but the first
    const steam = window.opener || window;
    const root = document.documentElement;
    const state = { panel: null, view: "", picked: "", sort: "name", down: true, refresh: null, borrowed: "" };
    window.__s18Layout = state;

    const text = (token, fallback) => {
        try { return steam.LocalizationManager.LocalizeString(token) || fallback; } catch { return fallback; }
    };
    const history = () => steam.MainWindowBrowserManager && steam.MainWindowBrowserManager.m_history;
    const go = path => { const h = history(); if (h) h.push(path); };
    const place = () => { const h = history(); return h ? h.location.pathname : ""; };
    const gamePath = /^\/library\/(?:app|collection\/[^/]+)\/(\d+)(?:\/|$)/;
    const openGame = () => Number(gamePath.exec(place())?.[1] || 0);
    const make = (tag, name, parent) => {
        const e = document.createElement(tag);
        if (name) e.className = name;
        if (parent) parent.appendChild(e);
        return e;
    };

    // ---- the old client's own words (written by preview/gen-words.py) ----

    // <words>
    const LABELS = ["view", "zoom", "details", "list", "grid", "links", "news", "friends", "recent", "categories", "set", "change", "status", "played", "size", "item", "install", "acquired", "added", "newest"];
    const WORDS = {
        "en": ["View", "Zoom", "Detail View", "List View", "Grid View", "Links", "Recent News", "FRIENDS\n& CHAT", "Most Recent", "Categories", "Set Categories...", "Change categories...", "Status", "Last played", "Size on disk", "Item", "Install", "Acquired", "Added %purchasedate%", "DLC %latestadded%"],
        "de": ["Ansicht", "Größe", "Detailansicht", "Listenansicht", "Rasteransicht", "Links", "Aktuelle News", "FREUNDE\n& CHAT", "Letzte", "Kategorien", "Kategorien bearbeiten …", "Kategorien ändern …", "Status", "Zuletzt gespielt", "Größe auf Festplatte", "Artikel", "Installieren", "Erworben", "Hinzugefügt: %purchasedate%", "%latestadded%"],
        "fr": ["Voir", "Zoom", "Vue détaillée", "Vue en liste", "Vue en grille", "Liens", "Actualités récentes", "CONTACTS\nET CHAT", "Plus récent", "Catégories", "Définir des catégories...", "Changer les catégories...", "État", "Dernière utilisation", "Taille sur le disque", "Article", "Installer", "Date d'acquisition", "Ajouté le : %purchasedate%", "Contenu téléchargeable (%latestadded%)"],
        "it": ["Visualizza", "Zoom", "Modalità dettagliata", "Modalità ad elenco", "Griglia", "Collegamenti", "Notizie recenti", "AMICI\nE CHAT", "Più recente", "Categorie", "Imposta categorie...", "Modifica le categorie...", "Stato", "Ultimo avvio", "Dimensioni sul disco", "Oggetto", "Installato", "Ottenuto in data", "Aggiunto: %purchasedate%", "Contenuto scaricabile - %latestadded%"],
        "ko": ["보기", "확대", "자세히", "목록 보기", "격자형 보기", "링크", "최근 뉴스", "친구 및\n채팅", "최근 도전 과제", "종류", "범주 설정...", "범주 변경...", "상태", "최근 플레이", "디스크 할당 크기", "아이템", "설치", "획득 시각", "%purchasedate%에 추가", "%latestadded%최근 추가된 DLC"],
        "es": ["Vistas", "Zoom", "Detalles", "Lista", "Cuadrícula", "Enlaces", "Últimas noticias", "AMIGOS\nY CHAT", "Más reciente", "Categorías", "Asignar categorías...", "Cambiar categorías...", "Estado", "Iniciado por última vez", "Tamaño en disco", "Artículo", "Instalar", "Adquirido", "Añadido: %purchasedate%", "DLC - %latestadded%"],
        "es-419": ["Vistas", "Zoom", "Vista detallada", "Ver lista", "Vista en cuadrícula", "Enlaces", "Últimas noticias", "AMIGOS\nY CHAT", "Más reciente", "Categorías", "Asignar categorías...", "Cambiar categorías...", "Estado", "Iniciado por última vez", "Tamaño en disco", "Artículo", "Instalar", "Adquirido", "Añadido: %purchasedate%", "DLC - %latestadded%"],
        "zh-cn": ["查看", "缩放", "详情视图", "列表视图", "网格视图", "链接", "最新新闻", "好友与\n聊天", "最近解开的成就", "类别", "设置分类…", "更改类型...", "状态", "最后运行日期", "磁盘空间大小", "物品", "安装", "获得时间", "添加于 %purchasedate%", "DLC %latestadded%"],
        "zh-tw": ["檢視", "縮放", "詳細資料", "清單", "方格", "連結", "最近新聞", "好友\n與聊天", "最近項目", "分類", "設定分類…", "變更分類…", "狀態", "最後執行時間", "磁碟大小", "項目", "安裝", "取得日期", "新增於 %purchasedate%", "DLC %latestadded%"],
        "ru": ["Вид", "Увеличить", "Подробно", "Список", "Сетка", "Ссылки", "Последние новости", "ДРУЗЬЯ\nИ ЧАТ", "Последнее", "Категории", "Изменить…", "Сменить категории...", "Состояние", "Последний запуск", "Размер на диске", "Название", "Установлено", "Добавлено", "%purchasedate%", "%latestadded%"],
        "th": ["มุมมอง", "ซูม", "มุมมองแบบรายละเอียด", "มุมมองแบบรายการ", "มุมมองแบบตาราง", "ลิงก์", "ข่าวสารล่าสุด", "เพื่อน\nและแช็ต", "ล่าสุด", "ประเภท", "แก้ไขประเภท...", "เปลี่ยนประเภท...", "สถานะ", "เล่นล่าสุด", "ขนาดบนดิสก์", "รายการ", "การติดตั้ง", "วันที่ได้รับ", "เพิ่มเมื่อ %purchasedate%", "เนื้อหาดาวน์โหลด %latestadded%"],
        "ja": ["表示モード", "ズーム", "詳細表示", "リスト表示", "グリッドビュー", "リンク", "最近のニュース", "フレンド\n& チャット", "最近獲得した実績", "カテゴリー", "カテゴリーを設定...", "カテゴリーを変更...", "ステータス", "最後にプレイ", "ディスク上のサイズ", "アイテム", "インストール", "購入日時", "%purchasedate% 登録", "DLC %latestadded%"],
        "pt": ["Exibir", "Zoom", "Vista detalhada", "Vista em lista", "Vista em grelha", "Links", "Notícias recentes", "AMIGOS\nE CHAT", "Mais recente", "Categorias", "Definir categorias...", "Mudar categorias...", "Estado", "Última sessão", "Espaço no disco", "Item", "Instalar", "Adquirido", "Adquirido: %purchasedate%", "DLC %latestadded%"],
        "pt-br": ["Modo de exibição", "Zoom", "Detalhes", "Lista", "Grade", "Links", "Últimas notícias", "AMIGOS E\nCONVERSAS", "Mais recente", "Categorias", "Definir categorias...", "Alterar categorias...", "Status", "Última sessão", "Espaço em disco", "Item", "Instalar", "Adquirido em", "Adicionado em %purchasedate%", "%latestadded%"],
        "pl": ["Widok", "Rozmiar", "Widok szczegółów", "Widok listy", "Widok siatki", "Odnośniki", "Najnowsze wiadomości", "ZNAJOMI\nI CZAT", "Ostatnio zdobyte", "Kategorie", "Edytuj kategorie…", "Zmień kategorie…", "Status", "Ostatnie uruchomienie", "Rozmiar na dysku", "Produkt", "Stan instalacji", "Data zakupu", "%purchasedate%", "%latestadded%"],
        "da": ["Vis", "Zoom", "Detaljevisning", "Listevisning", "Gittervisning", "Links", "Seneste nyheder", "VENNER\nOG CHAT", "Seneste", "Kategorier", "Angiv kategorier...", "Skift kategorier...", "Status", "Sidst spillet", "Størrelse på disk", "Emne", "Installeret", "Anskaffet", "Tilføjet %purchasedate%", "%latestadded%"],
        "nl": ["Weergave", "Zoomen", "Gegevensoverzicht", "Lijstoverzicht", "Rasterweergave", "Links", "Recent nieuws", "VRIENDEN\nEN CHAT", "Meest recent", "Categorieën", "Categorieën instellen ...", "Categorieën wijzigen ...", "Status", "Laatst gespeeld", "Grootte op schijf", "Item", "Installeren", "Gekocht", "Toegevoegd: %purchasedate%", "DLC %latestadded%"],
        "fi": ["näytä", "Kuvien koko", "Tietonäkymä", "Luettelonäkymä", "Ruudukkonäkymä", "Linkit", "Uusimmat uutiset", "KAVERIT\nJA CHAT", "Viimeisin", "Luokat", "Muokkaa luokkia...", "Vaihda luokkia...", "Tila", "Viimeksi pelattu", "Koko levyllä", "Tuote", "Asenna", "Hankittu", "Lisätty: %purchasedate%", "%latestadded%"],
        "no": ["Vis", "Zoom", "Detaljvisning", "Listevisning", "Rutenettvisning", "Koblinger", "Siste nyheter", "VENNER OG\nSAMTALER", "Seneste", "Kategorier", "Angi kategorier …", "Endre kategorier...", "Status", "Sist spilt", "Størrelse på disk", "Gjenstand", "Installer", "Anskaffet", "Lagt til %purchasedate%", "%latestadded%"],
        "sv": ["Vy", "Zooma", "Detaljvy", "Listvy", "Ikonvy", "Länkar", "Senaste nyheter", "VÄNNER\n& CHATT", "Senaste", "Kategorier", "Ange kategorier...", "Ändra kategorier...", "Status", "Spelades senast", "Storlek på disk", "Föremål", "Installera", "Införskaffat", "Tillagd %purchasedate%", "%latestadded%"],
        "hu": ["Nézet", "Nagyítás", "Részletes nézet", "Listanézet", "Rácsnézet", "Hivatkozások", "Legfrissebb hírek", "BARÁTOK\nÉS CSEVEGÉS", "Legutóbbi:", "Kategóriák", "Kategóriák beállítása...", "Kategóriák módosítása...", "Állapot", "Legutóbb használva", "Méret a lemezen", "Tétel", "Telepítés", "Beszerezve", "Hozzáadva: %purchasedate%", "DLC %latestadded%"],
        "cs": ["Zobrazit", "Velikost", "Zobrazit podrobnosti", "Zobrazit seznam", "Zobrazit mřížku", "Odkazy", "Čerstvé novinky", "SEZNAM PŘÁTEL", "Nejnovější", "Kategorie", "Zvolit kategorie...", "Změnit kategorie...", "Stav", "Naposledy hráno", "Velikost na disku", "Položka", "Nainstalováno", "Získání", "Přidáno %purchasedate%", "DLC %latestadded%"],
        "ro": ["Afișează", "Zoom", "Afișare - Detaliată", "Afișare - Listă", "Afișare - Grilă", "Resurse", "Știri Recente", "PRIETENI\nȘI CHAT", "Cea mai recentă", "Categorii", "Setează categorii...", "Schimbă categorii...", "Stare", "Jucate recent", "Dimensiune pe disc", "Obiect", "Instalează", "Achiziționat", "Adăugat în %purchasedate%", "DLC %latestadded%"],
        "tr": ["Görünüm", "YAKINLAŞTIR", "Detaylı Görünüm", "Liste Görünümü", "Tablo Görünümü", "BAĞLANTILAR", "Son Haberler", "ARKADAŞLAR\nve SOHBET", "Son Kazanılan", "Kategoriler", "Kategorileri Ayarla...", "Kategorileri değiştir...", "Durum", "Son Oynama", "Diskteki boyutu", "Öğe", "Durum", "Alınma Tarihi", "%purchasedate%", "DLC %latestadded%"],
        "bg": ["Изглед", "Приближаване", "Преглед с подробности", "Изглед списък", "Изглед решетка", "Връзки", "Последни новини", "ПРИЯТЕЛИ\nИ ЧАТ", "Най-скорошно", "Категории", "Задаване на категории…", "Промяна на категориите…", "Статус", "Последно пускане", "Размер на диска", "Артикул", "Инсталиране", "Придобито", "добавено: %purchasedate%", "сваляемо съдържание %latestadded%"],
        "el": ["ΠΡΟΒΟΛΗ", "ΜΕΓΕΘΥΝΣΗ", "Προβολή λεπτομερειών", "Προβολή λίστας", "Προβολή πλέγματος", "ΣΥΝΔΕΣΜΟΙ", "ΠΡΟΣΦΑΤΑ ΝΕΑ", "ΦΙΛΟΙ ΚΑΙ\nΣΥΝΟΜΙΛΙΑ", "Πιο πρόσφατο", "ΚΑΤΗΓΟΡΙΕΣ", "Ορισμός κατηγοριών...", "Αλλαγή κατηγοριών...", "ΚΑΤΑΣΤΑΣΗ", "ΤΕΛΕΥΤΑΙΑ ΕΚΚΙΝΗΣΗ", "Μέγεθος στο δίσκο", "ΑΝΤΙΚΕΙΜΕΝΟ", "ΕΓΚΑΤΑΣΤΑΣΗ", "ΑΠΟΚΤΗΘΗΚΕ", "Προστέθηκε: %purchasedate%", "DLC %latestadded%"],
        "uk": ["Вигляд", "Масштаб", "Подробиці", "Список", "Сітка", "Посилання", "Останні новини", "ДРУЗІ\nЙ ЧАТ", "Останнє здобуте", "Категорії", "Обрати категорії…", "Змінити категорії…", "Стан", "Останній запуск", "Розмір на носії", "Елемент", "Інсталювати", "Отримано", "%purchasedate%", "%latestadded%"],
        "vi": ["Hiển thị", "Phóng to", "Xem chi tiết", "Xem theo danh sách", "Xem dạng lưới", "Đường dẫn", "Tin tức gần đây", "CHAT\n& BẠN BÈ", "Mới nhất", "Thể loại", "[Đặt thể loại]", "[Thay đổi thể loại]", "Trạng thái", "Lần mở gần nhất", "Kích thước trên ổ cứng", "Tên", "Cài đặt", "Đã có", "đã thêm vào %purchasedate%", "DLC %latestadded%"],
        "id": ["Lihat", "Perbesar", "Tampilan Rincian", "Tampilan Daftar", "Tampilan Kisi", "Tautan", "Berita Terkini", "TEMAN\n& OBROLAN", "Terbaru", "Kategori", "Atur Kategori...", "Ubah kategori...", "Status", "Terakhir dimainkan", "Ukuran di disk", "Item", "Instal", "Telah Diperoleh", "Ditambahkan pada %purchasedate%", "DLC %latestadded%"],
        "ms": ["Lihat", "Zum", "Paparan Butiran", "Paparan Senarai", "Paparan Grid", "Pautan", "Berita Terkini", "RAKAN\n& SEMBANG", "Terkini", "Kategori", "Tetapkan Kategori...", "Ubah kategori...", "Status", "Terakhir dimainkan", "Saiz pada cakera", "Item", "Pasang", "Diperoleh", "Ditambah pada %purchasedate%", "DLC %latestadded%"],
        "ar": ["العرض", "التكبير", "عرض التفاصيل", "عرض القائمة", "عرض الشبكة", "الروابط", "آخر الأخبار", "الأصدقاء\nوالدردشة", "الأحدث", "الفئات", "تعيين الفئات...", "تغيير الفئات...", "الحالة", "آخر مرة لُعبت", "الحجم على القرص", "العنصر", "التثبيت", "تاريخ الحصول عليه", "أُضيف في %purchasedate%", "المحتوى القابل للتنزيل %latestadded%"]
    };
    // Steam's own texts that said the same in other words
    const TODAY = ["AppDetails_SectionTitle_PlayTime", "AppDetails_SectionTitle_UsageTime", "AppDetails_SectionTitle_Friends", "AppDetails_SectionTitle_Friends_Software", "AppDetails_Friends_ViewAll", "AppDetails_ViewAllAchievements", "AppDetails_ViewStoreDLC", "AppDetails_ManageDLC", "AppDetails_Link_Guides", "GameAction_ViewCDKeys", "GameAction_CreateDesktopShortcut", "GameAction_SetCustomArtwork", "GameAction_ClearCustomArtwork", "GameAction_BackUpFiles", "GameAction_BrowseLocalFiles", "GameAction_Uninstall", "AppProperties_LocalFilesPage", "AppProperties_BetasPage", "AppProperties_LocalFilesBrowse", "AppProperties_LocalFilesMove", "AppProperties_LocalFilesVerify_game", "AppProperties_LocalFilesVerify_demo", "AppProperties_LocalFilesVerify_tool", "AppProperties_LocalFilesVerify_software", "AppProperties_LocalFilesVerify_video", "AppProperties_LocalFilesBackup_game", "AppProperties_LocalFilesBackup_demo", "AppProperties_LocalFilesBackup_tool", "AppProperties_LocalFilesBackup_software", "AppProperties_LocalFilesBackup_video", "Downloads_Legend_Disk", "Downloads_Section_Current", "Downloads_Section_NotQueued", "Downloads_PatchNotes", "Downloads_ViewPatchNotes", "Downloads_State_Preallocating", "Downloads_DetailedState_Preallocating", "Settings_Interface_SetTaskbarPreferences", "AddNonSteam_Desc"];
    const SAID = {
        "en": ["You've played", "Used for", "Friends", "Friends", "View All Friends Who Play This Game", "View All Achievements", "Find More DLC In Store", "Manage DLC", "Community Guides", "View CD key", "Create Desktop Shortcut", "Set Custom Image...", "Remove Custom Image...", "Backup Game Files...", "Browse local files...", "Uninstall...", "Local files", "Betas", "Browse local files...", "Move install folder...", "Verify integrity of game files...", "Verify integrity of demo files...", "Verify integrity of tool files...", "Verify integrity of application files...", "Verify integrity of media files...", "Backup game files...", "Backup demo files...", "Backup tool files...", "Backup application files...", "Backup media files...", "Disk", "Queued", "Update Required (not queued)", "View News", "View News", "Preallocating", "Preallocating", "Set Taskbar Preferences", "Select a program to add it to your Games Library."],
        "de": ["Spielzeit", "Laufzeit", "Freunde", "Freunde", "Alle Freunde anzeigen, die dieses Spiel spielen", "Alle Errungenschaften anzeigen", "Weitere Zusatzinhalte im Shop suchen", "DLCs verwalten", "Communityguides", "Produktschlüssel anzeigen", "Desktopverknüpfung erstellen", "Benutzerdefiniertes Bild festlegen …", "Benutzerdefiniertes Bild entfernen …", "Spieldateien sichern …", "Lokale Dateien durchsuchen …", "Deinstallieren …", "Lokale Dateien", "Betas", "Lokale Dateien durchsuchen …", "Installationsverzeichnis verschieben …", "Dateien auf Fehler überprüfen …", "Dateien auf Fehler überprüfen …", "Dateien auf Fehler überprüfen …", "Dateien auf Fehler überprüfen …", "Dateien auf Fehler überprüfen …", "Spieldateien sichern …", "Demodateien sichern …", "Tool-Dateien sichern …", "Anwendungsdateien sichern …", "Mediendateien sichern …", "Laufwerk", "Eingereiht", "Update benötigt (nicht eingereiht)", "Update-Neuigkeiten anzeigen", "Update-Neuigkeiten anzeigen", "Speicherplatz wird reserviert", "Speicherplatz wird reserviert", "Taskleisteneinstellungen", "Wählen Sie ein Programm aus, das Ihrer Spielebibliothek hinzugefügt werden soll."],
        "fr": ["Vous avez joué", "Utilisé pendant", "Contacts", "Contacts", "Afficher tous les contacts qui y jouent", "Afficher tous les succès", "Trouver d'autres DLC dans le magasin", "Gérer les DLC", "Guides de la communauté", "Afficher la clé CD", "Créer un raccourci sur le bureau", "Définir une image personnalisée...", "Supprimer l'image personnalisée", "Sauvegarder les fichiers du jeu...", "Parcourir les fichiers locaux...", "Désinstaller...", "Fichiers locaux", "Bêtas", "Parcourir les fichiers locaux...", "Déplacer le dossier d'installation...", "Vérifier l'intégrité des fichiers du jeu...", "Vérifier l'intégrité des fichiers de la démo...", "Vérifier l'intégrité des fichiers (outil)...", "Vérifier l'intégrité des fichiers de l'application...", "Vérifier l'intégrité des fichiers du média...", "Sauvegarder les fichiers du jeu...", "Sauvegarder les fichiers de la démo...", "Sauvegarder les fichiers de l'outil...", "Sauvegarder les fichiers de l'application...", "Sauvegarder les fichiers du média...", "Disque", "Téléchargements en attente", "Mises à jour nécessaires (non en attente)", "Voir les actualités", "Voir les actualités", "Pré-attribution", "Pré-attribution", "Préférences de la barre des tâches", "Sélectionnez un programme à ajouter à votre bibliothèque de jeux."],
        "it": ["Giocato per", "Usato per", "Amici", "Amici", "Mostra tutti gli amici che giocano a questo titolo", "Mostra tutti gli achievement", "Contenuti scaricabili disponibili per il prodotto", "Gestisci i contenuti scaricabili", "Guide della Comunità", "Mostra il codice prodotto", "Crea collegamento sul desktop", "Imposta immagine personalizzata...", "Rimuovi immagine personalizzata...", "Esegui il backup dei file del gioco...", "Sfoglia i file locali...", "Disinstalla...", "File locali", "Beta", "Sfoglia i file locali...", "Sposta la cartella di installazione...", "Verifica integrità dei file del gioco...", "Verifica integrità dei file della demo...", "Verifica integrità dei file dello strumento...", "Verifica integrità dei file dell'applicazione...", "Verifica integrità dei file del media...", "Esegui il backup dei file del gioco...", "Esegui il backup dei file della demo...", "Esegui il backup dei file dello strumento...", "Esegui il backup dei file dell'applicazione...", "Esegui il backup dei file del media...", "Disco", "In coda", "Aggiornamento richiesto (non in coda)", "Mostra le notizie", "Mostra le notizie", "Preallocazione", "Preallocazione", "Preferenze barra applicazioni", "Seleziona un programma per aggiungerlo alla Libreria."],
        "ko": ["전체 플레이 시간:", "사용한 시간:", "친구", "친구", "이 게임을 가진 모든 친구 보기", "모든 도전 과제 보기", "상점에서 DLC 더 찾아보기", "DLC 관리", "커뮤니티 가이드", "CD 키 보기", "바탕 화면 바로 가기 만들기", "맞춤 이미지 설정...", "맞춤 이미지 삭제...", "게임 파일 백업...", "로컬 콘텐츠 폴더 보기...", "제거...", "로컬 파일", "베타", "로컬 콘텐츠 폴더 보기...", "설치 폴더 이동...", "게임 파일 무결성 확인...", "체험판 파일 무결성 검사...", "도구 파일 무결성 검사...", "애플리케이션 파일 무결성 검사...", "미디어 파일 무결성 검사...", "게임 파일 백업...", "체험판 파일 백업...", "도구 파일 백업...", "애플리케이션 파일 백업...", "미디어 파일 백업...", "디스크", "대기 상태", "업데이트 필요 (대기 상태 아님)", "업데이트 뉴스 보기", "업데이트 뉴스 보기", "공간을 미리 배정하는 중", "공간을 미리 배정하는 중", "작업 표시줄 설정", "게임 라이브러리에 추가할 프로그램을 선택하세요."],
        "es": ["Has jugado", "Utilizado durante", "Amigos", "Amigos", "Ver todos los amigos que juegan a este juego", "Ver todos los logros", "Buscar más DLC en la tienda", "Gestionar DLC", "Guías de la comunidad", "Ver la clave de producto", "Crear acceso directo en escritorio", "Elegir imagen personalizada...", "Eliminar imagen personalizada...", "Realizar copia de seguridad...", "Ver archivos locales...", "Desinstalar...", "Archivos locales", "Betas", "Ver archivos locales...", "Mover carpeta de instalación...", "Verificar integridad de los archivos...", "Verificar integridad de los archivos...", "Verificar integridad de los archivos...", "Verificar integridad de los archivos...", "Verificar integridad de los archivos...", "Realizar copia de seguridad...", "Realizar copia de seguridad...", "Realizar copia de seguridad...", "Realizar copia de seguridad...", "Realizar copia de seguridad...", "Disco", "En cola", "Actualización necesaria (no está en cola)", "Ver noticias", "Ver noticias", "Preasignando", "Preasignando", "Preferencias de barra de tareas", "Selecciona un programa para añadirlo a tu biblioteca."],
        "es-419": ["Has jugado", "Utilizado durante", "Amigos", "Amigos", "Ver todos los amigos que juegan a él", "Ver todos los logros", "Buscar más DLC en la tienda", "Administrar DLC", "Guías de la Comunidad", "Ver la clave de producto", "Crear acceso directo en escritorio", "Elegir imagen personalizada...", "Eliminar imagen personalizada...", "Realizar copia de seguridad...", "Ver archivos locales...", "Desinstalar...", "Archivos locales", "Betas", "Ver archivos locales...", "Mover carpeta de instalación", "Verificar integridad de los archivos", "Verificar integridad de los archivos...", "Verificar integridad de los archivos", "Verificar integridad de los archivos", "Verificar integridad de los archivos", "Realizar copia de seguridad...", "Realizar copia de seguridad...", "Realizar copia de seguridad…", "Realizar copia de seguridad...", "Realizar copia de seguridad...", "Disco", "En cola", "Actualización necesaria (no está en cola)", "Ver noticias", "Ver noticias", "Preasignando", "Preasignando", "Preferencias de barra de tareas", "Selecciona un programa para agregarlo a tu biblioteca."],
        "zh-cn": ["您已玩了", "已使用", "好友", "好友", "查看玩过此游戏的所有好友", "查看所有成就", "在商店中查找更多 DLC", "管理 DLC", "社区指南", "查看序列号", "创建桌面快捷方式", "设置自定义图像...", "移除自定义图像...", "备份游戏文件…", "浏览本地文件…", "卸载…", "本地文件", "测试", "浏览本地文件…", "移动安装文件夹…", "验证游戏文件的完整性…", "验证试玩版文件的完整性…", "验证工具文件的完整性…", "验证应用程序文件的完整性…", "验证媒体文件的完整性…", "备份游戏文件…", "备份试玩游戏文件...", "备份工具文件...", "备份应用程序文件...", "备份媒体文件...", "磁盘", "队列中", "需要更新（不在队列中）", "查看新闻", "查看新闻", "正在预分配空间", "正在预分配空间", "设置任务栏偏好", "选择一个程序并将其添加至您的游戏库。"],
        "zh-tw": ["您已遊玩", "已使用", "好友", "好友", "檢視所有玩過此遊戲的好友", "檢視所有成就", "在商店裡尋找更多 DLC", "管理 DLC", "社群指南", "檢視產品序號", "建立桌面捷徑", "設置自訂圖片…", "移除自訂圖片…", "備份遊戲檔案…", "瀏覽本機檔案…", "解除安裝…", "本機檔案", "測試", "瀏覽本機檔案…", "移動安裝資料夾…", "驗證遊戲檔案的完整性…", "驗證試用版檔案的完整性…", "驗證工具檔案的完整性…", "驗證應用程式檔案的完整性…", "驗證媒體檔案的完整性…", "備份遊戲檔案…", "備份試用版檔案…", "備份工具檔案…", "備份應用程式檔案…", "備份媒體檔案…", "磁碟", "等待下載", "需要更新（尚未下載）", "檢視新聞", "檢視新聞", "預先分配空間中", "預先分配空間中", "設定工作列偏好", "選擇程式以新增至您的收藏庫。"],
        "ru": ["Вы играли", "Использовалась", "Друзья", "Друзья", "Показать всех", "Показать все достижения", "Найти доп. контент в магазине", "Управление доп. контентом", "Руководства и советы", "Просмотреть цифровой ключ", "Создать ярлык на рабочем столе", "Выбрать другое изображение…", "Вернуть оригинальное изображение…", "Создать резервную копию...", "Просмотреть локальные файлы…", "Удалить...", "Локальные файлы", "Бета-версии", "Просмотреть локальные файлы…", "Сменить папку установки...", "Проверить целостность файлов игры…", "Проверка целостности файлов демоверсии…", "Проверить целостность файлов…", "Проверка целостности файлов…", "Проверить целостность медиафайлов…", "Создать резервную копию…", "Создание резервной копии демоверсии…", "Создать резервную копию…", "Создать резервную копию файлов приложения…", "Создание архивной копии…", "Диск", "В очереди", "Требуется обновление (не в очереди)", "Новости обновлений", "Новости обновлений", "Выделение места", "Выделение места", "Настроить элементы панели задач", "Выберите программу, которую хотите добавить в свою библиотеку игр."],
        "th": ["เล่นไปแล้ว", "ใช้ไปแล้ว", "เพื่อน", "เพื่อน", "ดูเพื่อนทั้งหมดที่เล่นเกมนี้", "ดูรางวัลความสำเร็จทั้งหมด", "ค้นหาเนื้อหาดาวน์โหลดเพิ่มเติมในร้านค้า", "จัดการเนื้อหาดาวน์โหลด", "คู่มือชุมชน", "ดูรหัสผลิตภัณฑ์", "สร้างชอร์ตคัตบนเดสก์ท็อป", "ตั้งภาพแบบกำหนดเอง...", "ลบรูปภาพแบบกำหนดเอง...", "สำรองข้อมูลไฟล์เกม...", "เปิดหาไฟล์ภายในเครื่อง...", "ถอนการติดตั้ง...", "ไฟล์ภายในเครื่อง", "เบต้า", "เปิดหาไฟล์ภายในเครื่อง...", "ย้ายโฟลเดอร์ติดตั้ง...", "ตรวจสอบความสมบูรณ์สำหรับไฟล์เกม...", "ตรวจสอบความสมบูรณ์สำหรับไฟล์เดโม...", "ตรวจสอบความสมบูรณ์สำหรับไฟล์เครื่องมือ...", "ตรวจสอบความสมบูรณ์สำหรับไฟล์แอปพลิเคชัน...", "ตรวจสอบความสมบูรณ์สำหรับไฟล์มีเดีย...", "สำรองข้อมูลไฟล์เกม...", "สำรองข้อมูลไฟล์เดโม...", "สำรองข้อมูลไฟล์เครื่องมือ...", "สำรองข้อมูลไฟล์แอปพลิเคชัน...", "สำรองข้อมูลไฟล์มีเดีย...", "ดิสก์", "อยู่ในคิว", "จำเป็นต้องอัปเดต (ไม่อยู่ในคิว)", "ดูข่าวสาร", "ดูข่าวสาร", "กำลังจัดสรรพื้นที่ล่วงหน้า", "กำลังจัดสรรพื้นที่ล่วงหน้า", "ตั้งค่าการปรับแต่งทาสก์บาร์", "เลือกโปรแกรมที่จะเพิ่มในคลังเกมของคุณ"],
        "ja": ["プレイ時間:", "使用時間", "フレンド", "フレンド", "このゲームをプレイしているフレンドをすべて表示", "すべての実績を表示", "ストアで DLC を検索", "DLC の管理", "コミュニティガイド", "CD キーを表示", "ショートカットを作成", "カスタムイメージを設定...", "カスタムイメージを削除...", "ゲームファイルのバックアップ...", "ローカルファイルを閲覧...", "アンインストール...", "ローカルファイル", "ベータ", "ローカルファイルを閲覧...", "インストールフォルダーの移動...", "ゲームファイルの整合性を確認...", "デモキャッシュの整合性を確認する...", "ツールファイルの整合性を確認...", "アプリケーションファイルの整合性を確認する...", "メディアファイルの整合性を確認...", "ゲームファイルのバックアップ...", "デモファイルのバックアップ...", "ツールファイルのバックアップ...", "アプリケーションファイルをバックアップ...", "メディアファイルのバックアップ...", "ディスク", "キューに追加済み", "要アップデート（キュー内にありません）", "ニュースを表示", "ニュースを表示", "事前割り当て中", "事前割り当て中", "タスクバーの設定", "プログラムを選択してゲームライブラリに追加してください。"],
        "pt": ["Jogaste", "Usado durante", "Amigos", "Amigos", "Ver todos os amigos que jogam este jogo", "Ver todas as proezas", "Ver mais DLCs na Loja", "Gerir DLC", "Guias Comunitários", "Ver código de produto", "Criar atalho no ambiente de trabalho", "Definir imagem personalizada...", "Remover imagem personalizada...", "Fazer cópia de segurança...", "Ver pasta de instalação...", "Desinstalar...", "Ficheiros locais", "Betas", "Ver pasta de instalação...", "Mover pasta de instalação...", "Verificar integridade dos ficheiros...", "Verificar integridade dos ficheiros...", "Verificar integridade dos ficheiros...", "Verificar integridade dos ficheiros...", "Verificar integridade dos ficheiros...", "Fazer cópia de segurança...", "Fazer cópia de segurança...", "Fazer cópia de segurança...", "Fazer cópia de segurança...", "Fazer cópia de segurança...", "Disco", "Na fila de espera", "Necessitam de atualização (não estão na lista de espera)", "Ver notícias", "Ver notícias", "A pré-alocar", "A pré-alocar", "Preferências da barra de tarefas", "Seleciona um programa para adicionar à biblioteca de jogos."],
        "pt-br": ["Jogou por", "Usado por", "Amigos", "Amigos", "Ver todos os amigos que jogam este jogo", "Ver todas as conquistas", "Ver mais conteúdos adicionais na loja", "Gerenciar conteúdo adicional", "Guias da Comunidade", "Ver código de produto", "Criar atalho na área de trabalho", "Definir imagem personalizada", "Remover imagem personalizada", "Criar cópia de segurança", "Explorar arquivos locais...", "Desinstalar...", "Arquivos locais", "Betas", "Explorar arquivos locais...", "Mover pasta de instalação...", "Verificar integridade dos arquivos...", "Verificar integridade dos arquivos...", "Verificar integridade dos arquivos...", "Verificar integridade dos arquivos...", "Verificar integridade dos arquivos...", "Criar cópia de segurança dos arquivos...", "Criar cópia de segurança dos arquivos...", "Criar cópia de segurança dos arquivos...", "Criar cópia de segurança dos arquivos...", "Criar cópia de segurança dos arquivos...", "Disco", "Na fila", "Atualização necessária (não está na fila)", "Ver notícias", "Ver notícias", "Pré-alocando", "Pré-alocando", "Preferências da barra de tarefas", "Selecione um programa para adicionar à sua Biblioteca de Jogos."],
        "pl": ["Twój czas gry:", "Czas użytkowania:", "Znajomi", "Znajomi", "Wyświetl wszystkich, którzy grali", "Wyświetl wszystkie osiągnięcia", "Znajdź więcej DLC w sklepie", "Zarządzaj DLC", "Poradniki społeczności", "Wyświetl klucz", "Utwórz skrót na pulpicie", "Ustaw niestandardowy obraz…", "Usuń niestandardowy obraz…", "Kopia zapasowa plików gry…", "Przeglądaj pliki lokalne…", "Odinstaluj…", "Pliki lokalne", "Beta", "Przeglądaj pliki lokalne…", "Przenieś folder instalacyjny…", "Sprawdź spójność plików gry…", "Sprawdź spójność plików dema…", "Sprawdź spójność plików narzędzia…", "Sprawdź spójność plików aplikacji…", "Sprawdź spójność plików multimediów…", "Utwórz kopię zapasową plików gry…", "Utwórz kopię zapasową plików dema…", "Utwórz kopię zapasową plików narzędzia…", "Utwórz kopię zapasową plików aplikacji…", "Utwórz kopię zapasową plików multimediów…", "Dysk", "W kolejce", "Wymagana aktualizacja (poza kolejką)", "Wyświetl aktualności", "Wyświetl aktualności", "Rezerwowanie", "Rezerwowanie", "Konfiguracja listy szybkiego dostępu", "Wybierz program, aby dodać go do swojej biblioteki."],
        "da": ["Du har spillet i", "Brugt i", "Venner", "Venner", "Vis alle venner, der spiller", "Vis alle præstationer", "Find mere DLC i butikken", "Administrer DLC", "Fællesskabsguider", "Vis CD-nøgle", "Opret skrivebordsgenvej", "Sæt tilpasset billede...", "Fjern tilpasset billede...", "Sikkerhedskopier spilfiler...", "Gennemse lokale filer...", "Afinstaller...", "Lokale filer", "Betaer", "Gennemse lokale filer...", "Flyt installationsmappe...", "Bekræft spilfilers integritet...", "Bekræft demofilers integritet...", "Bekræft værktøjsfilers integritet...", "Bekræft programfilernes integritet...", "Bekræft mediefilers integritet...", "Sikkerhedskopier spilfiler...", "Sikkerhedskopier demofiler...", "Sikkerhedskopier værktøjsfiler...", "Sikkerhedskopier programfiler...", "Sikkerhedskopier mediefiler...", "Disk", "Sat i kø", "Opdatering påkrævet (ikke sat i kø)", "Vis nyheder", "Vis nyheder", "Forudallokerer", "Forudallokerer", "Indstil værktøjslinje", "Vælg et program for at føje det til dit Steam-bibliotek."],
        "nl": ["Gespeeld", "Gebruikt", "Vrienden", "Vrienden", "Alle vrienden weergeven die dit spel spelen", "Alle prestaties weergeven", "Meer DLC in winkel vinden", "DLC beheren", "Communitygidsen", "Cd-sleutel weergeven", "Snelkoppeling maken op bureaublad", "Aangepaste afbeelding instellen ...", "Aangepaste afbeelding verwijderen ...", "Back-up van gamebestanden maken ...", "Zoeken in lokale bestanden ...", "Verwijderen ...", "Lokale bestanden", "Bèta's", "Zoeken in lokale bestanden ...", "Installatiemap verplaatsen ...", "Integriteit controleren ...", "Integriteit controleren ...", "Integriteit controleren ...", "Integriteit controleren ...", "Integriteit controleren ...", "Back-up maken van spelbestanden ...", "Back-up maken van demobestanden ...", "Back-up maken van toolbestanden ...", "Back-up maken van programmabestanden ...", "Back-up maken van mediabestanden ...", "Schijf", "In wachtrij", "Update vereist (niet in wachtrij)", "Nieuws weergeven", "Nieuws weergeven", "Bezig met schijfruimte vooraf toewijzen", "Bezig met schijfruimte vooraf toewijzen", "Voorkeuren voor taakbalkmenu", "Selecteer een spel om aan je spelbibliotheek toe te voegen."],
        "fi": ["Olet pelannut", "Käytetty", "Kaverit", "Kaverit", "Näytä kaikki pelaavat kaverit", "Näytä kaikki saavutukset", "Enemmän lisämateriaalia kaupassa", "Hallinnoi lisämateriaaleja", "Yhteisön oppaat", "Näytä tuotetunnus", "Lisää pikakuvake työpöydälle", "Aseta muokattu kuva...", "Poista muokattu kuva...", "Varmuuskopioi peli...", "Selaa paikallisia tiedostoja", "Poista asennus...", "Paikalliset tiedostot", "Betat", "Selaa paikallisia tiedostoja", "Siirrä asennuskansio...", "Tarkista pelitiedostojen eheys...", "Tarkista demotiedostojen eheys...", "Tarkista työkalutiedostojen eheys...", "Tarkista sovellustiedostojen eheys...", "Tarkista mediatiedostojen eheys...", "Varmuuskopioi pelitiedostot...", "Varmuuskopioi demon tiedostot...", "Varmuuskopioi työkalutiedostot...", "Varmuuskopioi sovelluksen tiedostot...", "Varmuuskopioi media...", "Levy", "Jonossa", "Päivitys vaaditaan (ei jonossa)", "Näytä uutiset", "Näytä uutiset", "Varataan tilaa", "Varataan tilaa", "Määritä tehtäväpalkin asetukset", "Valitse pelikirjastoosi lisättävä ohjelma."],
        "no": ["Du har spilt", "Brukt i", "Venner", "Venner", "Vis alle venner som spiller dette spillet", "Vis alle prestasjoner", "Finn mer nedlastbart innhold i butikken", "Behandle nedlastbart innhold", "Samfunnsveiledninger", "Vis CD-nøkkel", "Lag snarvei på skrivebordet", "Bruk egendefinert bilde …", "Fjern egendefinert bilde …", "Sikkerhetskopier spillfiler …", "Bla gjennom lokale filer...", "Avinstaller …", "Lokale filer", "Betaer", "Bla gjennom lokale filer...", "Flytt installasjonsmappe...", "Sjekk etter feil i spillfiler …", "Sjekk etter feil i demofiler …", "Sjekk etter feil i verktøyfiler …", "Sjekk etter feil i programfiler …", "Sjekk etter feil i mediafiler …", "Sikkerhetskopier spillfiler …", "Sikkerhetskopier demofiler …", "Sikkerhetskopier verktøyfiler …", "Sikkerhetskopier programfiler …", "Sikkerhetskopier mediefiler …", "Disk", "I kø", "Oppdatering nødvendig (ikke i kø)", "Vis nyheter", "Vis nyheter", "Forhåndstildeler", "Forhåndstildeler", "Innstillinger for oppgavelinje", "Velg et program som skal legges til i spillbiblioteket ditt."],
        "sv": ["Du har spelat i", "Använts i", "Vänner", "Vänner", "Visa alla vänner som spelar det här spelet", "Visa alla prestationer", "Hitta mer DLC i butiken", "Hantera DLC", "Gemenskapsguider", "Visa CD-nyckel", "Skapa genväg på skrivbordet", "Ange anpassad bild ...", "Ta bort anpassad bild ...", "Säkerhetskopiera spelfiler ...", "Bläddra bland lokala filer ...", "Avinstallera...", "Lokala filer", "Betaversioner", "Bläddra bland lokala filer ...", "Flytta installationsmapp...", "Verifiera integriteten hos spelfiler ...", "Verifiera integriteten hos demofiler...", "Verifiera integriteten hos verktygsfiler...", "Verifiera integriteten hos applikationsfiler...", "Verifiera integriteten hos mediafiler...", "Säkerhetskopiera spelfiler...", "Säkerhetskopiera demo-filer...", "Säkerhetskopiera verktygsfiler...", "Säkerhetskopiera applikationsfiler...", "Säkerhetskopiera mediafiler...", "Disk", "Köad", "Uppdatering krävs (inte köad)", "Visa nyheter", "Visa nyheter", "Förallokerar", "Förallokerar", "Inställningar för aktivitetsfältet", "Välj ett program att lägga till i ditt spelbibliotek."],
        "hu": ["Játékidőd:", "Használva:", "Barátok", "Barátok", "Összes barát megnézése, aki szokott játszani ezzel a játékkal", "Összes teljesítmény megnézése", "További DLC-k keresése az Áruházban", "DLC kezelése", "Közösségi útmutatók", "CD-kulcs megnézése", "Asztali parancsikon létrehozása", "Egyedi kép beállítása...", "Egyedi kép eltávolítása...", "Játékfájlok biztonsági mentése...", "Helyi fájlok böngészése...", "Eltávolítás...", "Helyi fájlok", "Béták", "Helyi fájlok böngészése...", "Telepítési mappa áthelyezése...", "Játékfájlok épségének ellenőrzése...", "Demófájlok épségének ellenőrzése...", "Kellékfájlok épségének ellenőrzése...", "Alkalmazásfájlok épségének ellenőrzése...", "Médiafájlok épségének ellenőrzése...", "Játékfájlok biztonsági mentése...", "Demófájlok biztonsági mentése...", "Kellékfájlok biztonsági mentése...", "Alkalmazásfájlok biztonsági mentése...", "Médiafájlok biztonsági mentése...", "Lemez", "Várakozik", "Frissítés szükséges (nincs besorolva)", "Hírek megnézése", "Hírek megnézése", "Előfoglalás", "Előfoglalás", "Tálcabeállítások megadása", "Válaszd ki a Játékkönyvtáradhoz adandó programot."],
        "cs": ["Odehráli jste", "Používali jste", "Přátelé", "Přátelé", "Zobrazit všechny přátele hrající tuto hru", "Zobrazit všechny achievementy", "Zobrazit DLC v obchodě", "Spravovat DLC", "Komunitní návody", "Zobrazit CD klíč", "Vytvořit zástupce na ploše", "Přidat vlastní obrázek...", "Odebrat vlastní obrázek...", "Zálohovat soubory hry...", "Procházet místní soubory...", "Odinstalovat...", "Místní soubory", "Beta verze", "Procházet místní soubory...", "Přesunout instalační složku...", "Ověřit integritu souborů hry...", "Ověřit integritu souborů demoverze...", "Ověřit integritu souborů nástroje...", "Ověřit integritu souborů aplikace...", "Ověřit integritu souborů média...", "Zálohovat soubory hry...", "Zálohovat soubory demoverze...", "Zálohovat soubory nástroje...", "Zálohovat soubory aplikace...", "Zálohovat soubory média...", "Disk", "Ve frontě", "Je vyžadována aktualizace (není ve frontě)", "Zobrazit novinky", "Zobrazit novinky", "Přiřazování místa", "Přiřazování místa", "Nastavení hlavní nabídky", "Vyberte program, který chcete přidat do své knihovny."],
        "ro": ["Ai jucat", "Utilizat pentru", "Prieteni", "Prieteni", "Vezi toți prietenii care joacă acest titlu", "Vezi toate realizările", "Găsește mai mult conținut suplimentar în Magazin", "Administrează conținut suplimentar", "Ghidurile comunității", "Afișează codul de activare", "Creează scurtătură pe desktop", "Setează imagine personalizată...", "Șterge imaginea personalizată...", "Arhivează fișierele...", "Răsfoiește fișierele locale...", "Dezinstalează...", "Fișiere locale", "Versiuni beta", "Răsfoiește fișierele locale...", "Mută folderul de instalare...", "Verifică integritatea fișierelor jocului...", "Verifică integritatea fișierelor demoului...", "Verifică integritatea fișierelor instrumentului...", "Verifică integritatea fișierelor aplicației...", "Verifică integritatea fișierelor media...", "Arhivează fișierele jocului...", "Arhivează fișierele demo-ului...", "Arhivează utilitarul...", "Arhivează fișierele aplicației...", "Arhivează fișierele media...", "Disc", "La coadă", "Necesită actualizare (nu este în așteptare)", "Vezi știrile", "Vezi știrile", "Se prealocă", "Se prealocă", "Preferințe pentru bara de activități", "Alege un program pe care să-l adaugi în biblioteca ta de jocuri."],
        "tr": ["Oynama süreniz", "Kullanım süresi", "Arkadaşlar", "Arkadaşlar", "Bu Oyunu Oynayan Arkadaşlar", "Tüm Başarımları Görüntüle", "Mağazada Daha Fazla DLC Bulun", "DLC'leri düzenle", "Topluluk Rehberleri", "CD anahtarını göster", "Masaüstü Kısayolu Oluştur", "Özel Resim Ekle...", "Özel Resmi Kaldır...", "Oyun Dosyalarını Yedekle...", "Yerel dosyalara göz at...", "Kaldır...", "Yerel dosyalar", "Betalar", "Yerel dosyalara göz at...", "Yükleme klasörünü taşı...", "Oyun dosyalarının bütünlüğünü doğrula...", "Demo dosyalarının bütünlüğünü doğrula...", "Araç dosyalarının bütünlüğünü doğrula...", "Uygulama dosyalarının bütünlüğünü doğrula...", "Medya dosyalarının bütünlüğünü doğrula...", "OYUN DOSYALARINI YEDEKLE...", "DEMO DOSYALARINI YEDEKLE...", "ARAÇ DOSYALARINI YEDEKLE...", "UYGULAMA DOSYALARINI YEDEKLE...", "Medya dosyalarını yedekle...", "DİSK", "KUYRUĞA EKLENDİ", "GÜNCELLEME GEREKLİ (KUYRUKTA DEĞİL)", "Haberler", "Haberler", "Alan ayrılıyor", "Alan ayrılıyor", "Görev Çubuğu Tercihlerini Ayarla", "Oyun Kütüphanenize eklemek için bir program seçin."],
        "bg": ["Играли сте", "Използвано за", "Приятели", "Приятели", "Вижте всички приятели, които играят играта", "Всички постижения", "Намиране на още сваляемо съдържание в магазина", "Управление на сваляемо съдържание", "Ръководства от общността", "Преглед на CD ключ", "Създаване на пряк път за работния плот", "Задаване на персонализирано изображение…", "Премахване на персонализирано изображение…", "Резервно копие на игралните файлове…", "Преглед на локални файлове…", "Деинсталиране…", "Локални файлове", "Бети", "Преглед на локални файлове…", "Преместване на инсталационната папка…", "Потвърждаване целостта на игралните файлове…", "Потвърждаване целостта на файловете за демото…", "Потвърждаване целостта на файловете за инструмента…", "Потвърждаване целостта на файловете за приложението…", "Потвърждаване целостта на файловете за медията…", "Резервно копие на игралните файлове…", "Резервно копие на файловете за демото…", "Резервно копие на файловете за инструментите…", "Резервно копие на файловете за приложението…", "Резервно копие на файловете за медията…", "Диск", "На опашка", "Изисква се обновяване (не са на опашка)", "Преглед на новините", "Преглед на новините", "Преразпределяне", "Преразпределяне", "Настройки за лентата със задачи", "Изберете програма, за да я добавите в библиотеката си с игри."],
        "el": ["ΣΥΝΟΛΙΚΗ ΔΙΑΡΚΕΙΑ ΠΑΙΧΝΙΔΙΟΥ", "ΧΡΗΣΗ ΓΙΑ", "Φίλοι", "Φίλοι", "ΠΡΟΒΟΛΗ ΟΛΩΝ ΤΩΝ ΦΙΛΩΝ ΠΟΥ ΠΑΙΖΟΥΝ ΑΥΤΟ ΤΟ ΠΑΙΧΝΙΔΙ", "ΠΡΟΒΟΛΗ ΟΛΩΝ ΤΩΝ ΕΠΙΤΕΥΓΜΑΤΩΝ", "ΕΥΡΕΣΗ ΠΕΡΙΣΣΟΤΕΡΩΝ DLC ΣΤΟ ΚΑΤΑΣΤΗΜΑ", "ΔΙΑΧΕΙΡΙΣΗ DLC", "Οδηγοί κοινότητας", "Προβολή κλειδιού CD", "Δημιουργία συντόμευσης στην Επιφάνεια εργασίας", "Ορισμός εικόνας...", "Αφαίρεση εικόνας...", "Δημιουργία αντιγράφου ασφαλείας...", "ΠΕΡΙΗΓΗΣΗ ΤΟΠΙΚΩΝ ΑΡΧΕΙΩΝ...", "Απεγκατάσταση...", "ΤΟΠΙΚΑ ΑΡΧΕΙΑ", "ΕΚΔΟΣΕΙΣ ΒΗΤΑ", "ΠΕΡΙΗΓΗΣΗ ΤΟΠΙΚΩΝ ΑΡΧΕΙΩΝ...", "ΜΕΤΑΚΙΝΗΣΗ ΦΑΚΕΛΟΥ ΕΓΚΑΤΑΣΤΑΣΗΣ...", "ΕΠΑΛΗΘΕΥΣΗ ΑΡΧΕΙΩΝ ΠΑΙΧΝΙΔΙΟΥ...", "ΕΠΑΛΗΘΕΥΣΗ ΑΡΧΕΙΩΝ DEMO...", "ΕΠΑΛΗΘΕΥΣΗ ΑΡΧΕΙΩΝ ΕΡΓΑΛΕΙΟΥ…", "ΕΠΑΛΗΘΕΥΣΗ ΑΡΧΕΙΩΝ ΕΦΑΡΜΟΓΗΣ...", "ΕΠΑΛΗΘΕΥΣΗ ΑΡΧΕΙΩΝ ΠΟΛΥΜΕΣΟΥ...", "ΔΗΜΙΟΥΡΓΙΑ ΑΝΤΙΓΡΑΦΟΥ ΑΣΦΑΛΕΙΑΣ...", "ΔΗΜΙΟΥΡΓΙΑ ΑΝΤΙΓΡΑΦΟΥ ΑΣΦΑΛΕΙΑΣ...", "ΑΝΤΙΓΡΑΦΗ ΑΣΦΑΛΕΙΑΣ ΑΡΧΕΙΩΝ...", "ΔΗΜΙΟΥΡΓΙΑ ΑΝΤΙΓΡΑΦΟΥ ΑΣΦΑΛΕΙΑΣ...", "ΑΝΤΙΓΡΑΦΗ ΑΣΦΑΛΕΙΑΣ ΑΡΧΕΙΩΝ...", "ΔΙΣΚΟΣ", "Σε αναμονή", "Απαιτείται ενημέρωση (δεν εκκρεμεί)", "ΠΡΟΒΟΛΗ ΝΕΩΝ", "ΠΡΟΒΟΛΗ ΝΕΩΝ", "Δέσμευση χώρου", "Δέσμευση χώρου", "ΕΠΙΛΟΓΕΣ ΓΡΑΜΜΗΣ ΕΡΓΑΣΙΩΝ", "Επιλέξτε ένα πρόγραμμα για να το προσθέσετε στη συλλογή παιχνιδιών σας."],
        "uk": ["Ви грали", "Ви користувалися", "Друзі", "Друзі", "Переглянути всіх друзів, які грають у цю гру", "Переглянути всі досягнення", "Знайти більше додаткового вмісту у крамниці", "Керувати DLC", "Посібники", "Переглянути ключ продукту", "Створити ярлик на робочому столі", "Обрати власне зображення…", "Вилучити власне зображення…", "Резервне копіювання гри…", "Оглянути локальні файли…", "Деінсталювати…", "Локальні файли", "Тестування", "Оглянути локальні файли…", "Перемістити теку інсталяції…", "Перевірка цілісності файлів гри…", "Перевірка цілісності файлів демоверсії…", "Перевірка цілісності файлів інструмента…", "Перевірка цілісності файлів застосунку…", "Перевірка цілісності медіафайлів…", "Резервне копіювання файлів гри…", "Резервне копіювання файлів демоверсії…", "Резервне копіювання файлів інструмента…", "Резервне копіювання файлів застосунку…", "Резервне копіювання файлів медіа…", "Носій", "У черзі", "Потребують оновлення (не у черзі)", "Хроніка оновлень", "Хроніка оновлень", "Резервується місце", "Резервується місце", "Налаштувати панель завдань", "Оберіть програму, яку бажаєте додати до своєї бібліотеки."],
        "vi": ["Bạn đã chơi", "Bạn đã dùng", "Bạn bè", "Bạn bè", "Danh sách bạn bè chơi trò này", "Xem toàn bộ thành tựu", "Tìm thêm DLC trong cửa hàng", "Quản lý DLC", "Hướng dẫn cộng đồng", "Hiện thị mã CD", "Tạo lối tắt trên desktop", "Đặt hình ảnh tự chọn...", "Bỏ hình ảnh tự chọn...", "Sao lưu file trò chơi...", "Mở thư mục trên máy...", "Gỡ cài đặt...", "File trên máy", "Beta", "Mở thư mục trên máy...", "Dời thư mục cài đặt...", "Kiểm tra lại dữ liệu trò chơi...", "Kiểm tra lại dữ liệu của demo...", "Kiểm tra lại dữ liệu công cụ...", "Kiểm tra lại dữ liệu ứng dụng...", "Kiểm tra lại dữ liệu của media...", "Sao lưu file trò chơi...", "Sao lưu các file demo...", "Sao lưu các file công cụ...", "Sao lưu các file ứng dụng...", "Sao lưu các file media...", "Ổ cứng", "Trong hàng chờ", "Cần cập nhật (chưa vào hàng chờ)", "Xem tin tức", "Xem tin tức", "Đang xác định trước", "Đang xác định trước", "Thiết lập tùy chỉnh thanh tác vụ", "Chọn chương trình để thêm nó vào thư viện trò chơi của mình."],
        "id": ["Kamu telah bermain", "Digunakan selama", "Teman", "Teman", "Lihat Semua Teman yang Bermain Game Ini", "Lihat Semua Pencapaian", "Temukan Lebih Banyak DLC di Toko", "Kelola DLC", "Panduan Komunitas", "Lihat CD key", "Buat Pintasan Desktop", "Pasang Gambar Khusus...", "Hapus Gambar Khusus...", "Backup File Game...", "Telusuri file lokal...", "Hapus Instalan...", "File Lokal", "Beta", "Telusuri file lokal...", "Pindahkan folder instalasi...", "Verifikasikan integritas file game...", "Verifikasikan integritas file demo...", "Verifikasikan integritas file alat...", "Verifikasikan integritas file aplikasi...", "Verifikasikan integritas file media...", "Backup file game...", "Backup file demo...", "Backup file alat...", "Backup file aplikasi...", "Backup file media...", "Disk", "Dalam antrean", "Perlu Diperbarui (tidak dalam antrean)", "Lihat Berita", "Lihat Berita", "Menjalankan pra-alokasi", "Menjalankan pra-alokasi", "Atur Preferensi Taskbar", "Pilih program untuk ditambahkan ke Perpustakaan Game-mu."],
        "ms": ["Anda telah bermain", "Digunakan untuk", "Rakan", "Rakan", "Lihat Semua Rakan yang Bermain Permainan Ini", "Lihat Semua Pencapaian", "Cari Lebih Banyak DLC Di Gedung", "Urus DLC", "Panduan Komuniti", "Lihat CD Key", "Cipta Pintasan Desktop", "Tetapkan Imej Tersuai...", "Alih Keluar Imej Tersuai...", "Fail Permainan Sandaran...", "Layari fail setempat...", "Nyahpasang...", "Fail setempat", "Beta", "Layari fail setempat...", "Pindahkan folder pemasangan...", "Sahkan integriti fail permainan...", "Sahkan integriti fail demo...", "Sahkan integriti fail alat...", "Sahkan integriti fail aplikasi...", "Sahkan integriti fail media...", "Sandarkan fail permainan...", "Fail demo sandaran...", "Fail alat sandaran...", "Sandarkan fail aplikasi...", "Sandarkan fail media...", "Cakera", "Dalam baris", "Kemas Kini Diperlukan (bukan dalam baris gilir)", "Lihat Berita", "Lihat Berita", "Sedang dipraperuntukkan", "Sedang dipraperuntukkan", "Tetapkan Pilihan Bar Tugas", "Pilih program untuk menambahkannya pada Pustaka Permainan anda."]
    };
    // </words>

    const tongue = (() => {
        let wanted = "";
        try { wanted = steam.LocalizationManager.GetPreferredLocales()[0]; } catch { /* ask the browser */ }
        const code = String(wanted || navigator.language || "en").toLowerCase().replace("_", "-");
        if (WORDS[code]) return code;
        if (/^zh-(hant|hk|mo)/.test(code)) return "zh-tw";
        const base = { zh: "zh-cn", nb: "no", nn: "no" }[code.slice(0, 2)] || code.split("-")[0];
        return WORDS[base] ? base : "";
    })();
    // a language the old client did not have gets today's text
    const word = (label, token, fallback) => WORDS[tongue]?.[LABELS.indexOf(label)] || text(token, fallback);

    // Buttons and headings of today's Steam that the old client had too get their old wording, in every window.
    // It goes into Steam's list of texts, so it lasts until Steam closes; nothing on the disk changes.
    function oldWording() {
        const list = steam.LocalizationManager?.m_mapTokens, said = SAID[tongue];
        if (!said || !list?.size || typeof list.set !== "function") return;
        const before = steam.__s18Texts || (steam.__s18Texts = {});
        TODAY.forEach((token, i) => {
            if (!said[i] || !list.has(token)) return;
            before[token] ??= list.get(token);
            list.set(token, said[i]);
        });
    }
    oldWording();
    const today = (token, fallback) => steam.__s18Texts?.[token.slice(1)] || text(token, fallback);

    // ---- labels for the css files ----

    function labels() {
        const set = (name, value) => root.style.setProperty(`--s18-t-${name}`, JSON.stringify(value));
        set("view", word("view", "#Menu_View", "View"));
        set("zoom", word("zoom", "", "Zoom"));
        set("links", word("links", "#AppDetails_SectionTitle_Links", "Links"));
        set("news", word("news", "#Menu_News", "Recent News"));
        set("recent", word("recent", "#ScreenshotUploader_Selection_MostRecent", "Most Recent"));
        set("downloads", text("#BottomBar_Downloads", "Downloads"));
        set("manage", text("#GameAction_Manage", "Manage"));
        set("space", text("#AppDetails_SectionTitle_DiskSpaceRequired", "Disk space required"));
        set("network", text("#Downloads_Legend_Network", "Network"));
        set("disk", text("#Downloads_Legend_Disk", "Disk"));
        // two lines, "FRIENDS" and "& CHAT"; a css string has its own sign for the line break
        const friends = word("friends", "#BottomBar_FriendsAndChat", "Friends & Chat");
        root.style.setProperty("--s18-t-friends", JSON.stringify(friends.includes("\n") ? friends : friends.replace(/\s*&\s*/, "\n& ")).replace("\\n", "\\a "));
    }

    // ---- the component behind Steam's game list ----

    function gameList() {
        const row = document.querySelector(".-RwMs73Mz64-, .MSDmMwRUhl8-");
        if (!row) return null;
        const key = Object.keys(row).find(k => k.startsWith("__reactFiber$"));
        for (let f = key && row[key]; f; f = f.return) {
            const n = f.stateNode;
            if (n && !n.nodeType && "RowHeightMeasure" in n && n.m_listRef) return n;
        }
        return null;
    }

    // Steam keeps its own row height locked, so it is changed on the table inside the list
    function tightenRows(list) {
        const table = list && list.m_listRef.current;
        if (!table) return;
        const rows = list.visibleRows;
        const plain = rows.length > 1 && rows[0].bIsCollection && rows.filter(r => r.bIsCollection).length === 1;
        const height = ({ index }) => {
            if (index === 0) return root.classList.contains("s18-plain") ? TOP : TOP + HEAD;
            const row = list.visibleRows[index];
            return row && row.bIsCollection ? HEAD + GROUP_GAP : ROW;
        };
        if (table.__s18Rows !== ROW) {
            const draw = Object.getPrototypeOf(table).render;
            table.__s18Rows = ROW;
            table.render = function () {
                const grid = draw.call(this);
                return { ...grid, props: { ...grid.props, rowHeight: height, estimatedRowSize: ROW } };
            };
            root.classList.toggle("s18-plain", plain);
            table.forceUpdate(() => table.recomputeRowHeights());
        } else if (root.classList.contains("s18-plain") !== plain) {
            root.classList.toggle("s18-plain", plain);
            table.recomputeRowHeights();
        }
    }

    // ---- games shown in the list and grid views: the groups of the list on the left, closed ones included ----

    function groups() {
        const ui = steam.uiStore;
        try {
            const fits = ui.currentAppFilter.Matches;
            return ui.GetCollectionList().map(c => ({ id: c.id, name: c.displayName, shut: ui.IsCollapsed(c.id), games: c.visibleApps.filter(fits) })).filter(g => g.games.length);
        } catch { /* a later Steam: take what the list shows */ }
        const found = [];
        for (const row of gameList()?.visibleRows || []) {
            if (row.bIsCollection) found.push({ id: row.strCollectionId, name: row.rgStrNames[0], shut: row.bIsCollapsed, games: [] });
            else found[found.length - 1]?.games.push(row.appOverview);
        }
        return found;
    }

    // every game once
    function shownGames() {
        const all = groups();
        const games = [...new Map(all.flatMap(g => g.games).map(a => [a.appid, a])).values()];
        return all.length > 1 && !steam.uiStore?.bIsGameListSortedByRecent ? games.sort((a, b) => nameOf(a).localeCompare(nameOf(b), locale)) : games;
    }

    const nameOf = app => app.sort_as || app.display_name.toLowerCase();
    const keyOf = () => groups().map(g => [g.id, g.name, g.shut, ...g.games.map(a => [a.appid, a.installed, a.display_status, a.status_percentage].join(":"))].join()).join("|");

    // search, filters, groups and downloads change the narrow list; the open view follows
    function follow() {
        if (!state.panel) return;
        const now = keyOf();
        if (now === state.games) return;
        state.games = now;
        state.refresh?.();
    }

    const start = app => steam.SteamClient.URL.ExecuteSteamURL(app.installed ? `steam://rungameid/${app.gameid}` : `steam://install/${app.appid}`);
    const details = app => go(`/library/app/${app.appid}`);

    // right click: Steam's own menu of that game or group, taken from its row on the left
    function menu(app, event) {
        event.preventDefault();
        const at = () => gameList()?.visibleRows.findIndex(r => r.appOverview && r.appOverview.appid === app.appid) ?? -1;
        giveBack();
        if (at() < 0) borrow(app);
        // a group that was just opened needs a moment
        setTimeout(() => menuOf(at(), ".-RwMs73Mz64-", ".UKRxXJKPRQ4-", app.display_name, event), state.borrowed ? 80 : 0);
    }

    function groupMenu(group, event) {
        event.preventDefault();
        menuOf(gameList()?.visibleRows.findIndex(r => r.bIsCollection && r.strCollectionId === group.id) ?? -1, ".MSDmMwRUhl8-", ".YLKRbLP83xg-", group.name, event);
    }

    function menuOf(index, kind, inner, name, event) {
        if (index < 0) return;
        gameList().m_listRef.current.scrollToRow(index);
        setTimeout(() => {
            const row = [...document.querySelectorAll(kind)].find(e => (e.querySelector("._4QGmbBWRPhs-") || e).textContent.trim() === name.trim());
            if (row) (row.querySelector(inner) || row).dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, view: window, clientX: event.clientX, clientY: event.clientY, screenX: event.screenX, screenY: event.screenY, button: 2 }));
        }, 60);
    }

    // The menu belongs to a row, and a closed group has none. The narrow list is out of sight here,
    // so the group is opened for the menu and closed again with the next click.
    function borrow(app) {
        const group = groups().find(g => g.shut && g.games.includes(app));
        if (!group) return;
        state.borrowed = group.id;
        steam.uiStore.SetIsCollapsed(group.id, false);
    }

    function giveBack() {
        if (!state.borrowed) return;
        steam.uiStore.SetIsCollapsed(state.borrowed, true);
        state.borrowed = "";
    }
    if (window.__s18GiveBack) document.removeEventListener("pointerdown", window.__s18GiveBack, true);
    window.__s18GiveBack = giveBack;
    document.addEventListener("pointerdown", giveBack, true);

    function openPanel(view, className) {
        const pane = document.querySelector("._5vCM-W9orgY-");
        if (!pane) return null;
        closePanel();
        // both views use the whole width; the narrow list stays below, it knows the search and has the menus
        state.panel = make("div", `s18-panel ${className}`, pane.closest(".vkanknXlxnc-") || pane);
        state.panel.tabIndex = -1;
        state.view = view;
        state.games = keyOf();
        remember(view);
        return state.panel;
    }

    function nothingFound(parent) {
        make("div", "s18-empty", parent).textContent = text("#GameList_Search_NoResults_Title", "No games found");
    }

    function closePanel() {
        if (!state.panel) return;
        giveBack();
        state.panel.remove();
        state.panel = state.refresh = null;
        state.view = "";
        mark();
    }

    // ---- list view ----

    const locale = root.lang || navigator.language;
    const day = s => (s ? new Date(s * 1000).toLocaleDateString(locale) : "");
    const hours = m => (m ? (m / 60).toLocaleString(locale, { maximumFractionDigits: 1 }) + " h" : "");
    const size = b => (+b > 1e8 ? (b / 1073741824).toLocaleString(locale, { maximumFractionDigits: 1 }) + " GB" : +b ? (b / 1048576).toLocaleString(locale, { maximumFractionDigits: 0 }) + " MB" : "");

    // Steam's numbers for what a game is doing, with the names of its own texts
    const DOING = {
        1: "Launching", 2: "Uninstalling", 3: "Installing", 4: "Running", 5: "Validating", 6: "Updating", 7: "Downloading",
        18: "UpdatePaused", 19: "UpdateQueued", 20: "UpdateRequired", 21: "UpdateDisabled", 22: "DownloadPaused", 23: "DownloadQueued",
        24: "DownloadRequired", 25: "DownloadDisabled", 36: "Terminating", 38: "DownloadFailed", 39: "UpdateFailed"
    };
    const COUNTING = [3, 5, 6, 7, 18, 22];

    function status(a) {
        const doing = DOING[a.display_status] && text("#DisplayStatus_" + DOING[a.display_status], "").replace(/\s*(?:…|\.{3})$/, "");
        if (!doing) return a.installed ? text("#LibraryTab_Installed", "Installed") : text("#GridSection_NotInstalled", "Not installed");
        const done = Math.trunc(a.status_percentage || 0);
        return done > 0 && COUNTING.includes(a.display_status) ? `${doing}, ${text("#DisplayStatus_Percent_Fmt", "%1$s%").replace("%1$s", done)}` : doing;
    }

    // the numbers Steam itself uses to colour the names in its game list
    const busy = a => ([6, 7, 18, 19, 20, 22, 23, 24, 38, 39].includes(a.display_status) ? " updating" : [4, 36].includes(a.display_status) ? " running" : "");

    // id: name, value, value to sort by, share of the width
    const COLUMNS = {
        name: [() => text("#Menu_Games", "Games"), a => a.display_name, nameOf, 30],
        status: [() => word("status", "", "Status"), status, status, 15],
        played: [() => word("played", "#Library_SortByLastPlayed", "Last played"), a => day(a.rt_last_time_played), a => -(a.rt_last_time_played || 0), 13],
        time: [() => today("#AppDetails_SectionTitle_PlayTime", "Play time"), a => hours(a.minutes_playtime_forever), a => -(a.minutes_playtime_forever || 0), 10],
        score: [() => "Metascore", a => (+a.metacritic_score ? a.metacritic_score : ""), a => -(a.metacritic_score || 0), 9],
        size: [() => word("size", "#Library_SortBySizeOnDisk", "Size on disk"), a => size(a.size_on_disk), a => -(a.size_on_disk || 0), 13]
    };

    function chooseColumns(box, button, isOn, toggle) {
        const open = box.querySelector(":scope > .s18-menu");
        if (open) return open.remove();
        const list = make("div", "s18-menu", box);
        for (const id of Object.keys(COLUMNS).slice(1)) {
            const entry = make("button", isOn(id) ? "on" : "", list);
            entry.textContent = COLUMNS[id][0]();
            entry.addEventListener("click", () => { list.remove(); toggle(id); });
        }
        const away = e => {
            if (list.contains(e.target) || button.contains(e.target)) return;
            list.remove();
            document.removeEventListener("pointerdown", away, true);
        };
        document.addEventListener("pointerdown", away, true);
    }

    // ---- the narrow list has the + as well. It stands still above the scrollbar, and its columns stand behind the names ----

    const NAME_ROOM = 96;   // so much stays for the names, columns that do not fit wait until the list is wider
    const measured = {};
    let extra = null;

    function appOf(row) {
        const key = Object.keys(row).find(k => k.startsWith("__reactFiber$"));
        for (let f = key && row[key], i = 0; f && i < 16; f = f.return, i++) {
            const item = f.memoizedProps && f.memoizedProps.item;
            if (item && item.appid && item.display_name) return item;
        }
        return null;
    }

    // as wide as the longest text of any game
    function widthOf(id) {
        const all = steam.collectionStore.allGamesCollection.allApps || [], known = measured[id];
        if (known && known.games === all.length && Date.now() - known.at < 60000) return known.width;
        const pen = (measured.pen ||= document.createElement("canvas").getContext("2d"));
        pen.font = `11px ${getComputedStyle(root).getPropertyValue("--s18-font") || "Arial"}`;
        let width = 0;
        for (const value of new Set(all.map(a => String(COLUMNS[id][1](a))))) width = Math.max(width, pen.measureText(value).width);
        measured[id] = { games: all.length, at: Date.now(), width: Math.ceil(width) + 1 };
        return measured[id].width;
    }

    function narrowColumns() {
        const list = document.querySelector(".lg6-cwV02aQ-");
        if (!list) return;
        if (!extra) try { extra = JSON.parse(recall("s18-extra", "[]")).filter(id => id !== "name" && COLUMNS[id]); } catch { extra = []; }
        if (!list.querySelector(":scope > .s18-plus")) {
            const plus = make("button", "s18-plus", list);
            plus.setAttribute("aria-label", word("view", "#Menu_View", "View"));
            plus.addEventListener("click", e => {
                e.stopPropagation();
                chooseColumns(list, plus, id => extra.includes(id), id => {
                    extra = Object.keys(COLUMNS).filter(c => (c === id) !== extra.includes(c));
                    keep("s18-extra", JSON.stringify(extra));
                    narrowColumns();
                });
            });
        }
        let room = list.clientWidth - 23 - NAME_ROOM;
        const fit = [];
        for (const id of extra) {
            const width = widthOf(id) + 10;
            if (width > room) break;
            room -= width;
            fit.push([id, width]);
        }
        root.classList.toggle("s18-extra", fit.length > 0);
        list.style.setProperty("--s18-extra-columns", fit.map(f => f[1] + "px").join(" "));
        list.style.setProperty("--s18-extra-width", fit.reduce((sum, f) => sum + f[1], 0) + "px");
        for (const row of list.querySelectorAll(".-RwMs73Mz64-")) {
            const old = row.querySelector(":scope > .s18-cells"), app = fit.length ? appOf(row) : null;
            if (!app) { old?.remove(); continue; }
            const values = fit.map(f => String(COLUMNS[f[0]][1](app))), now = values.join("\n");
            if (old && old.dataset.is === now) continue;
            const cells = old || make("span", "s18-cells", row);
            cells.dataset.is = now;
            cells.replaceChildren(...values.map((value, i) => {
                const cell = make("span");
                cell.textContent = value;
                cell.title = COLUMNS[fit[i][0]][0]();
                return cell;
            }));
        }
    }
    // the edge of the list was moved, or the window
    if (window.__s18Widen) { document.removeEventListener("pointerup", window.__s18Widen, true); removeEventListener("resize", window.__s18Widen); }
    window.__s18Widen = () => setTimeout(narrowColumns, 60);
    document.addEventListener("pointerup", window.__s18Widen, true);
    addEventListener("resize", window.__s18Widen);

    function openList() {
        const box = openPanel("list", "s18-list");
        if (!box) return;
        const head = make("div", "s18-list-head", box);
        const body = make("div", "s18-list-body", box);
        let widths = {}, hidden = [], rows = [], typed = "", typedAt = 0;
        const least = {};   // no column gets narrower than its name
        try { widths = JSON.parse(recall("s18-widths", "{}")); hidden = JSON.parse(recall("s18-hidden", "[]")); } catch { /* start again with the usual columns */ }
        const shown = () => Object.keys(COLUMNS).filter(id => id === "name" || !hidden.includes(id));
        const share = id => (widths[id] > 0 ? widths[id] : COLUMNS[id][3]);
        const spread = () => box.style.setProperty("--s18-columns-list", shown().map(id => `minmax(${least[id]}px, ${share(id)}fr)`).join(" "));

        function headings() {
            box.style.setProperty("--s18-columns-list", `repeat(${shown().length}, max-content)`);
            head.replaceChildren(...shown().map((id, i, all) => {
                const cell = make("div");
                const label = cell.textContent = COLUMNS[id][0]();
                cell.title = label;
                cell.dataset.column = id;
                cell.dataset.sorted = id === state.sort ? (state.down ? "down" : "up") : "";
                cell.addEventListener("click", () => {
                    state.down = state.sort === id ? !state.down : true;
                    state.sort = id;
                    headings();
                    fill();
                });
                if (i < all.length - 1) drag(make("span", "s18-list-edge", cell), id, all[i + 1]);
                return cell;
            }));
            // 13px are for the arrow
            for (const cell of head.children) least[cell.dataset.column] = Math.ceil(cell.getBoundingClientRect().width) + (cell.dataset.sorted ? 0 : 13);
            least.name = Math.max(least.name, 120);
            spread();
            const choose = make("button", "s18-list-choose", head);
            choose.setAttribute("aria-label", word("view", "#Menu_View", "View"));
            choose.addEventListener("click", e => { e.stopPropagation(); chooser(choose); });
        }

        // the edge between two columns moves
        function drag(edge, left, right) {
            edge.addEventListener("click", e => e.stopPropagation());
            edge.addEventListener("pointerdown", e => {
                e.preventDefault();
                const cells = [...head.querySelectorAll("[data-column]")];
                for (const cell of cells) widths[cell.dataset.column] = cell.getBoundingClientRect().width;
                const from = e.clientX, a = widths[left], b = widths[right], turn = getComputedStyle(box).direction === "rtl" ? -1 : 1;
                edge.setPointerCapture(e.pointerId);
                edge.onpointermove = m => {
                    const by = Math.max(least[left] - a, Math.min(b - least[right], (m.clientX - from) * turn));
                    widths[left] = a + by;
                    widths[right] = b - by;
                    spread();
                };
                edge.onpointerup = edge.onpointercancel = () => {
                    edge.onpointermove = null;
                    keep("s18-widths", JSON.stringify(widths));
                };
            });
        }

        // the + at the right end: which columns are shown
        const chooser = button => chooseColumns(box, button, id => !hidden.includes(id), id => {
            hidden = hidden.includes(id) ? hidden.filter(h => h !== id) : [...hidden, id];
            keep("s18-hidden", JSON.stringify(hidden));
            if (hidden.includes(state.sort)) { state.sort = "name"; state.down = true; }
            headings();
            fill();
            box.focus({ preventScroll: true });
        });

        function heading(group) {
            const line = make("div", "s18-list-group" + (group.shut ? " shut" : ""));
            line.textContent = group.name;
            line.addEventListener("click", () => {
                steam.uiStore.SetIsCollapsed(group.id, !group.shut);
                follow();
            });
            line.addEventListener("contextmenu", e => groupMenu(group, e));
            return line;
        }

        function fill() {
            const top = body.scrollTop;
            const cells = shown().map(id => COLUMNS[id][1]);
            const by = COLUMNS[state.sort][2];
            const order = (x, y) => {
                const a = by(x), b = by(y);
                return (typeof a === "string" ? a.localeCompare(b, locale) : a - b) * (state.down ? 1 : -1) || nameOf(x).localeCompare(nameOf(y), locale);
            };
            const all = groups(), lines = [];
            rows = [];
            for (const group of all) {
                if (all.length > 1) lines.push(heading(group));
                if (group.shut && all.length > 1) continue;
                for (const app of [...group.games].sort(order)) {
                    const key = `${group.id} ${app.appid}`;
                    const row = make("div", "s18-list-row" + (app.installed ? " installed" : "") + busy(app) + (key === state.picked ? " picked" : ""));
                    for (const value of cells) make("div", "", row).textContent = value(app);
                    row.addEventListener("click", () => pick(rows.findIndex(r => r.row === row)));
                    row.addEventListener("dblclick", () => start(app));
                    row.addEventListener("contextmenu", e => { pick(rows.findIndex(r => r.row === row)); menu(app, e); });
                    rows.push({ key, app, row });
                    lines.push(row);
                }
            }
            body.replaceChildren(...lines);
            if (!lines.length) nothingFound(body);
            body.scrollTop = top;
        }

        function pick(index) {
            const next = rows[index];
            if (!next) return;
            body.querySelector(".picked")?.classList.remove("picked");
            next.row.classList.add("picked");
            state.picked = next.key;
            // the first game takes the heading above it into view
            const y = next.row.offsetTop, room = body.clientHeight - next.row.offsetHeight;
            if (index === 0) body.scrollTop = 0;
            else if (y < body.scrollTop) body.scrollTop = y;
            else if (y > body.scrollTop + room) body.scrollTop = y - room;
        }

        // arrows, page keys, Enter to play, letters jump to a name
        box.addEventListener("keydown", e => {
            if (e.ctrlKey || e.altKey || e.metaKey || e.target.closest("button")) return;
            const at = rows.findIndex(r => r.key === state.picked), page = Math.max(1, Math.floor(body.clientHeight / 20) - 1);
            const move = { ArrowDown: at + 1, ArrowUp: Math.max(0, at - 1), PageDown: Math.max(0, at) + page, PageUp: at - page, Home: 0, End: rows.length }[e.key];
            if (move !== undefined) pick(Math.max(0, Math.min(rows.length - 1, move)));
            else if (e.key === "Enter") { if (rows[at] && !e.repeat) start(rows[at].app); }
            else if (e.key.length === 1 && (e.key !== " " || typed)) {
                typed = (e.timeStamp - typedAt > 1000 ? "" : typed) + e.key.toLowerCase();
                typedAt = e.timeStamp;
                const from = typed.length === 1 ? at + 1 : Math.max(0, at);
                const hit = [...rows.slice(from), ...rows.slice(0, from)].find(r => r.app.display_name.toLowerCase().startsWith(typed));
                if (hit) pick(rows.indexOf(hit));
            } else return;
            e.preventDefault();
            e.stopPropagation();
        });

        headings();
        fill();
        state.refresh = fill;
        mark();
        box.focus({ preventScroll: true });
    }

    // ---- grid view ----

    function banners(app) {
        let list = [];
        try { list = steam.appDetailsStore.GetHeaderImages(app) || []; } catch { /* no picture known */ }
        return list.map(u => (u.startsWith("/") ? "https://steamloopback.host" + u : u)).concat(`https://shared.steamstatic.com/store_item_assets/steam/apps/${app.appid}/header.jpg`);
    }

    // The old grid had no headings (gamespage_grid.layout): all games in one block, those of closed groups too.
    function openGrid() {
        const box = openPanel("grid", "s18-grid");
        if (!box) return;
        const tiles = new Map();
        let order = "";

        function tile(app) {
            const frame = make("div", "s18-tile");
            const urls = banners(app);
            // the name stands there until the picture has arrived, and stays if there is none
            make("span", "", frame).textContent = app.display_name;
            const image = make("img", "", frame);
            image.loading = "lazy";
            image.addEventListener("load", () => frame.classList.add("loaded"));
            image.alt = app.display_name;
            image.addEventListener("error", () => {
                if (urls.length) image.src = urls.shift();
                else image.remove();
            });
            image.src = urls.shift();
            const bar = make("div", "s18-tile-bar", frame);
            const play = make("button", "play", bar);
            play.addEventListener("click", e => { e.stopPropagation(); start(app); });
            const more = make("button", "", bar);
            more.textContent = text("#SteamOS_CompatibilitySection_Details", "Details");
            more.addEventListener("click", e => { e.stopPropagation(); details(app); });
            frame.addEventListener("click", () => details(app));
            frame.addEventListener("contextmenu", e => menu(app, e));
            return { frame, play };
        }

        function fill() {
            const games = shownGames(), now = games.map(a => a.appid).join();
            for (const app of games) {
                if (!tiles.has(app.appid)) tiles.set(app.appid, tile(app));
                const { play } = tiles.get(app.appid), label = app.installed ? text("#GameAction_Play", "Play") : text("#GameAction_Install", "Install");
                if (play.textContent !== label) play.textContent = label;
            }
            if (now === order && games.length) return;
            order = now;
            const top = box.scrollTop;
            box.replaceChildren(...games.map(a => tiles.get(a.appid).frame));
            if (!games.length) nothingFound(box);
            box.scrollTop = top;
        }

        fill();
        state.refresh = fill;
        mark();
        box.focus({ preventScroll: true });
    }

    // ---- VIEW buttons and size slider ----

    const recall = (key, fallback) => { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } };
    const keep = (key, value) => { try { localStorage.setItem(key, value); } catch { /* not kept */ } };
    const remember = view => keep("s18-view", view);

    function lastGame() {
        const h = history();
        const been = h && [...h.entries].reverse().find(e => gamePath.test(e.pathname));
        if (been) return been.pathname;
        let best = null;
        for (const a of steam.collectionStore.allGamesCollection.allApps || []) if (a.installed && (!best || (a.rt_last_time_played || 0) > (best.rt_last_time_played || 0))) best = a;
        best = best || shownGames()[0];
        return best ? `/library/app/${best.appid}` : "/library/home";
    }

    const VIEWS = {
        details: () => { closePanel(); remember("details"); if (!openGame()) go(lastGame()); },
        list: openList,
        grid: openGrid
    };

    function mark() {
        const now = state.view || (openGame() ? "details" : "");
        for (const b of document.querySelectorAll(".s18-view button")) b.classList.toggle("on", b.dataset.view === now);
        root.classList.toggle("s18-shows-grid", now === "grid");
    }

    function addButtons(bar) {
        if (bar.querySelector(".s18-view")) return;
        const box = make("div", "s18-view", bar);
        make("span", "s18-zoom-label", box);
        const slider = make("input", "s18-size", box);
        slider.type = "range";
        slider.min = 140;
        slider.max = 460;
        slider.value = recall("s18-tile", "230");
        const resize = () => root.style.setProperty("--s18-tile", slider.value + "px");
        slider.addEventListener("input", () => { resize(); keep("s18-tile", slider.value); });
        resize();
        make("span", "s18-zoom-line", box);
        make("span", "s18-view-label", box);
        for (const view of Object.keys(VIEWS)) {
            const b = make("button", "", box);
            b.dataset.view = view;
            b.title = word(view, "", view);
            b.addEventListener("click", VIEWS[view]);
        }
        mark();
    }

    function searchLabel() {
        const input = document.querySelector(".jMO7czlJARs- .S-tynbigxQA- input");
        if (!input || input.dataset.s18Search) return;
        const short = text("#GameList_Search", "");
        if (!short || short.startsWith("#")) return;
        if (input.placeholder && !input.hasAttribute("aria-label")) input.setAttribute("aria-label", input.placeholder);
        input.placeholder = short;
        input.dataset.s18Search = "1";
    }

    // ---- LIBRARY opens on a game; the news page stays behind its own button ----

    // the choice in the theme settings arrives a moment after the window, until then the one from last time counts
    const opensOnGame = () => {
        const choice = getComputedStyle(root).getPropertyValue("--s18-library-opens").trim();
        if (choice) keep("s18-opens", choice);
        return (choice || recall("s18-opens", "game")) !== "home";
    };
    setTimeout(opensOnGame, 8000);

    function onTab(e) {
        const tab = e.target.closest && e.target.closest("._9i6wly5eFP8-");
        if (!tab || !opensOnGame() || !place().startsWith("/library/")) return;
        if (tab.textContent.trim().toLowerCase() !== text("#Menu_Library", "Library").toLowerCase()) return;
        e.stopPropagation();
        e.preventDefault();
        VIEWS[recall("s18-view", "details")]?.();
    }
    if (window.__s18Tab) document.removeEventListener("click", window.__s18Tab, true);
    window.__s18Tab = onTab;
    document.addEventListener("click", onTab, true);

    // while Steam starts, today's start page stays hidden until the game is open
    let opened = false;
    const started = () => root.classList.remove("s18-starting");
    if (document.querySelector("[data-s18-start]") && !document.querySelector(".OMX-rn-oGME-") && opensOnGame()) {
        root.classList.add("s18-starting");
        setTimeout(started, 5000);
    }

    function openFirst() {
        if (opened || !gameList()) return;
        opened = true;
        setTimeout(started, 60);
        if (place() === "/library/home" && opensOnGame()) lastView();
    }

    // instead of today's start page: the last game, or the list or grid if one of them was open
    function lastView() {
        history().replace(lastGame());
        const view = recall("s18-view", "details");
        if (view === "details") return;
        let left = 20;
        const timer = setInterval(() => {
            const there = document.querySelector("._5vCM-W9orgY-") && gameList();
            if (there || !--left) clearInterval(timer);
            if (there && !state.panel) VIEWS[view]?.();
        }, 100);
    }

    // "Library" in the tray menu, in the menu bar and in links from other programs all end in this function and lead to
    // the start page. The Home button and "Home" below LIBRARY take another way, so they still open it.
    function fromOutside() {
        const ui = steam.uiStore;
        if (!ui || typeof ui.NavigateLibrary !== "function") return;
        const theirs = ui.__s18Navigate || (ui.__s18Navigate = ui.NavigateLibrary);
        ui.NavigateLibrary = function (where, kind, what) {
            const result = theirs.call(this, where, kind, what);
            try {
                const bigPicture = this.IsGamepadUIWindowActive?.(where);
                if (!window.closed && !bigPicture && kind !== "shared-apps" && place() === "/library/home" && opensOnGame()) lastView();
            } catch { /* Steam has done its part already */ }
            return result;
        };
    }

    // ---- the game's picture, fixed behind list and page ----

    let shown = "";
    function picture() {
        const id = openGame();
        let url = "";
        if (id) {
            try {
                const app = steam.appStore.GetAppOverviewByAppID(id);
                url = steam.appDetailsStore.GetHeroImage(app)?.strHeroURL || "";
            } catch { /* no picture */ }
        }
        if (url === shown) return;
        shown = url;
        root.style.setProperty("--s18-hero", url ? `url("${url}")` : "none");
    }

    // ---- news: the date goes below each headline ----

    function dateNews(feed) {
        for (const entry of feed.querySelectorAll(".SpRtv0wS-7M-")) {
            const headline = entry.querySelector("._6-wHo76az40-");
            if (!headline) continue;
            // Featured posts carry their own date. Other posts share a day heading.
            const meta = entry.querySelector(".A7rEq-tpG-s-");
            const inline = meta?.querySelector(".ruRSeHXC--g-")?.textContent.replace(/^\s*[-–—]\s*/, "").trim();
            const date = inline || entry.closest(".BGEtRLmyj4E-")?.querySelector("h4")?.textContent.trim();
            const kind = meta?.querySelector(":scope > div:not(.ruRSeHXC--g-)")?.textContent.trim();
            const line = [date, kind].filter(Boolean).join(" - ");
            if (!line) delete headline.dataset.s18Date;
            else if (headline.dataset.s18Date !== line) headline.dataset.s18Date = line;
        }
    }

    // Steam streams more stories in while scrolling. Prepare each batch before
    // the next paint instead of waiting for the slower library layout pass.
    const newsFeeds = new WeakSet();
    function watchNews() {
        for (const feed of document.querySelectorAll(".riCKCQMfuLI-")) {
            if (newsFeeds.has(feed)) continue;
            newsFeeds.add(feed);
            dateNews(feed);
            new MutationObserver(() => dateNews(feed)).observe(feed, {
                childList: true, characterData: true, subtree: true
            });
        }
    }

    // ---- DLC: picture of the newest one, a table with an on/off tick, both of Steam's buttons ----

    const seen = e => e && e.getClientRects().length > 0;
    const dateOf = time => new Date(time * 1000).toLocaleDateString(navigator.language, { day: "2-digit", month: "2-digit", year: "numeric" });
    const added = time => time ? word("added", "#DLC_DateAdded", "Added: %1$s").replace(/%purchasedate%|%1\$s/, dateOf(time)) : "";
    const newestDlc = time => word("newest", "", "DLC %latestadded%").replace("%latestadded%", added(time)).trim();
    const dlcSort = { by: "rtPurchaseDate", down: true };

    function dlcTable() {
        const section = [...document.querySelectorAll(".B3X4R97bY4U-")].find(e => seen(e.querySelector("h2")));
        const id = openGame();
        if (!section || !id) return;
        const all = steam.appDetailsStore.GetAppDetails(id)?.vecDLC || [];
        const stamp = [id, dlcSort.by, dlcSort.down, ...all.map(d => d.unAppID + d.strState + d.bEnabled)].join();
        const old = section.querySelector(".s18-dlc");
        if (old && old.dataset.stamp === stamp) return;
        if (old) old.remove();
        section.classList.toggle("s18-has-dlc", all.length > 0);
        if (!all.length) return;

        const newest = all.reduce((a, b) => (b.rtPurchaseDate > a.rtPurchaseDate ? b : a));
        const box = make("div", "s18-dlc");
        box.dataset.stamp = stamp;
        const left = make("div", "s18-dlc-newest", box);
        const image = make("img", "", make("div", "s18-dlc-picture", left));
        image.src = `https://shared.steamstatic.com/store_item_assets/steam/apps/${newest.unAppID}/${newest.strHeaderFilename || "header.jpg"}?t=${newest.rtStoreAssetModifyTime || 0}`;
        image.onerror = () => { image.style.visibility = "hidden"; };
        image.alt = "";
        make("div", "s18-dlc-date", left).textContent = newestDlc(newest.rtPurchaseDate);

        const right = make("div", "s18-dlc-side", box);
        const table = make("div", "s18-dlc-table", right);
        const head = make("div", "s18-dlc-head", table);
        for (const [key, label, token] of [["strName", "item", "#ManageDLC_Column_Name"], ["strState", "install", "#ManageDLC_Column_Installed"], ["rtPurchaseDate", "acquired", "#ManageDLC_Column_DateAdded"]]) {
            const cell = make("div", "", head);
            cell.textContent = word(label, token, label);
            if (dlcSort.by === key) cell.dataset.sorted = dlcSort.down ? "down" : "up";
            cell.onclick = () => {
                dlcSort.down = dlcSort.by === key ? !dlcSort.down : key === "rtPurchaseDate";
                dlcSort.by = key;
                dlcTable();
            };
        }
        const rows = make("div", "s18-dlc-body", table);
        const order = (a, b) => (dlcSort.by === "rtPurchaseDate" ? a.rtPurchaseDate - b.rtPurchaseDate : String(a[dlcSort.by]).localeCompare(String(b[dlcSort.by]))) * (dlcSort.down ? -1 : 1) || a.strName.localeCompare(b.strName);
        for (const d of [...all].sort(order)) {
            const row = make("div", d.bEnabled ? "s18-dlc-row on" : "s18-dlc-row", rows);
            const name = make("div", "", row);
            name.textContent = name.title = d.strName;
            make("div", "", row).textContent = text(`#DLCStatus_${d.strState}`, d.strState);
            const tick = make("input", "", make("div", "", row));
            tick.type = "checkbox";
            tick.checked = d.bEnabled;
            tick.setAttribute("aria-label", d.strName);
            tick.onchange = () => steam.SteamClient.Apps.SetDLCEnabled(id, d.unAppID, tick.checked);
            make("div", "", row).textContent = added(d.rtPurchaseDate);
        }
        const buttons = make("div", "s18-dlc-buttons", right);
        for (const theirs of section.querySelectorAll(".rOo0-VcCmwE- button")) {
            const b = make("button", "DialogButton", buttons);
            b.textContent = theirs.textContent;
            b.onclick = () => theirs.click();
        }
        section.append(box);

        // state and date get as much room as the longest one needs, in every language
        const range = document.createRange();
        const need = column => {
            const cells = [...rows.children].map(r => r.children[column]).sort((a, b) => b.textContent.length - a.textContent.length).slice(0, 6);
            const wide = [...cells, head.children[Math.min(column, 2)]].map((cell, i, all) => {
                range.selectNodeContents(cell);
                return range.getBoundingClientRect().width + (i === all.length - 1 ? 14 : 2);   // the heading has an arrow
            });
            return Math.ceil(Math.max(...wide)) + "px";
        };
        table.style.setProperty("--s18-dlc-state", need(1));
        table.style.setProperty("--s18-dlc-date", need(3));
    }

    // ---- CATEGORIES below the links ----

    function categories() {
        const column = [...document.querySelectorAll(".dK5e9X-GnA8-")].find(seen);
        const id = openGame();
        if (!column || !id) return;
        const own = steam.collectionStore.userCollections.filter(c => c.id !== "uncategorized" && !c.id.startsWith("type-") && c.allApps.some(a => a.appid === id));
        const stamp = [id, ...own.map(c => c.id + c.displayName)].join();
        const old = column.querySelector(".s18-categories");
        if (old && old.dataset.stamp === stamp) return;
        if (old) old.remove();
        const box = make("div", "s18-categories", column);
        box.dataset.stamp = stamp;
        make("h2", "", box).textContent = word("categories", "#FriendGroup_Categorize_Categories", "Categories");
        for (const c of own) {
            const link = make("a", "", box);
            link.textContent = link.title = c.displayName;
            const path = `/library/collection/${encodeURIComponent(c.id)}`;
            link.href = path;
            link.onclick = event => { event.preventDefault(); go(path); };
        }
        const change = make("button", "", box);
        change.type = "button";
        change.setAttribute("aria-haspopup", "menu");
        change.textContent = own.length ? word("change", "#GameAction_AddToCollection", "Change categories...") : word("set", "#GameAction_AddToCollection", "Set Categories...");
        change.onclick = event => {
            if (openGame() !== id) return;
            // Use this game's native Manage menu even if its list row is filtered out.
            const manage = column.closest(".e7kJUePEtDg-")?.querySelector('._97yCnK7DYb8- [role="button"]:has(.SVGIcon_Settings)');
            if (manage) return manage.click();
            const app = steam.appStore.GetAppOverviewByAppID(id);
            if (app) menu(app, event);
        };
    }

    // ---- keep up with Steam ----

    // Address row of a web page: the green lock of 2018 on a page that came over a secure line. Steam often leaves its globe there,
    // so the address decides, as in Steam's own browser for Big Picture. A wrong certificate or a page that still loads gets no lock
    const watchedRows = new WeakSet();
    function addressRow() {
        const row = document.querySelector(".AG1LMhd36Ls- ._2qaCGzBcyVI-");
        if (!row || watchedRows.has(row)) return;
        watchedRows.add(row);
        const mark = () => {
            const address = row.querySelector(".Sp7UnemH-R4-");
            row.classList.toggle("s18-safe", !!address && address.textContent.startsWith("https://")
                && !!row.querySelector(":scope > .gQ1eYGQmceY-") && !row.querySelector(".ACLNTwlZgVQ-"));
        };
        new MutationObserver(mark).observe(row, { childList: true, subtree: true, characterData: true });
        mark();
    }

    let wired = false, due = false;
    function update() {
        due = false;
        addressRow();
        const bar = document.querySelector(".OMX-rn-oGME-");
        if (bar) {
            addButtons(bar);
        }
        searchLabel();
        tightenRows(gameList());
        try { narrowColumns(); } catch (e) { console.warn("Steam 2018:", e); }
        follow();
        watchNews();
        picture();
        try { dlcTable(); categories(); } catch (e) { console.warn("Steam 2018:", e); }
        const h = history();
        if (h && !wired) {
            wired = true;
            oldWording();
            labels();
            fromOutside();
            h.listen(() => { closePanel(); setTimeout(() => { mark(); picture(); }, 0); });
        }
        if (wired) openFirst();
    }

    new MutationObserver(() => {
        if (due) return;
        due = true;
        setTimeout(update, 60);
    }).observe(root, { childList: true, subtree: true });
    update();
})();
