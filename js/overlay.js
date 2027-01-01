/* The in-game overlay of 2018: a start screen with clock, play times, boxes for friends, achievements, guides, screenshots and the
   community, and words at the bottom instead of pictures. The boxes and words open the windows of today's overlay. If a part of
   Steam is not found, the start screen is not built and today's overlay stays. */
(() => {
    if (window.__s18Overlay) return;
    window.__s18Overlay = true;
    const steam = window.opener?.SteamUIStore ? window.opener : window;

    // The old client's own texts, still part of Steam (resource/overlay_*.txt). Written by a script, not by hand.
    // <words>
    const LABELS = ["steam", "back", "also", "friends", "online", "allfriends", "players", "achievements", "earned", "recent", "soon", "allachievements", "guides", "available", "allguides", "screenshots", "press", "allscreenshots", "shortcut", "hub", "contributions", "viewhub", "discussions", "active", "viewdiscussions", "music", "browser", "settings", "session", "weekhours", "weekminutes", "everhours", "everminutes", "chat"];
    const WORDS = {
        "en": ["english", "Click here to return to the game", "also closes the overlay", "Friends", "You have %numfriends% Friends online", "View All Friends", "View Players", "Achievements / %percent%%", "You've earned %earned% out of %total% achievements", "Most Recent", "So close...", "View All Achievements", "Guides", "%num_guides% available", "View All Guides", "Screenshots", "Press %screenshot_hotkey% while in-game to take screenshots.", "View screenshots", "Set shortcut", "Community Hub", "%num_contributions% Community Contributions", "View Community Hub", "Discussions", "%num_discussions% active discussions", "View Discussions", "Music", "Web Browser", "Settings", "%minutes_session% minutes - current session", "%hours_twoweeks% hours - past two weeks", "%minutes_twoweeks% minutes - past two weeks", "%hours_forever% hours - total", "%minutes_forever% minutes - total", "FRIENDS\n& CHAT"],
        "de": ["german", "Hier klicken, um zum Spiel zurückzukehren", "schließt das Overlay auch", "Freunde", "Es sind %numfriends% Freunde online.", "Alle Freunde", "Mitspieler", "Errungenschaften / %percent%%", "Sie haben %earned% von %total% Errungenschaften erzielt (%percent%%).", "Letzte", "Knapp dran!", "Alle Errungenschaften", "Guides", "%num_guides% verfügbar", "Alle Guides anzeigen", "Screenshots", "Drücken Sie %screenshot_hotkey% im Spiel, um Screenshots aufzunehmen.", "Screenshots anzeigen", "Tastenkürzel setzen", "Communityhub", "%num_contributions% Communitybeiträge", "Communityhub anzeigen", "Diskussionen", "%num_discussions% aktive Diskussionen", "Diskussionen anzeigen", "Musik", "Webbrowser", "Einstellungen", "%minutes_session% Minuten - Derzeitiges Spiel", "%hours_twoweeks% Stunden - In den letzten zwei Wochen", "%minutes_twoweeks% Minuten - In den letzten zwei Wochen", "%hours_forever% Stunden - Insgesamt", "%minutes_forever% Minuten - Insgesamt", "FREUNDE\n& CHAT"],
        "fr": ["french", "Cliquez ici pour revenir au jeu", "ferme également l'overlay", "Contacts", "Vous avez %numfriends% contacts en ligne", "Contacts", "Joueurs et joueuses", "Succès / %percent%%", "Vous avez remporté %earned% succès sur %total%", "Plus récent", "Si près du but...", "Afficher tous les succès", "Guides", "%num_guides% disponibles", "Afficher tous les guides", "Captures d'écran", "Appuyez sur %screenshot_hotkey% tout en étant dans un jeu pour prendre des captures d'écran.", "Voir les captures d'écran", "Définir le raccourci", "Hub de la communauté", "%num_contributions% contributions de la communauté", "Voir le hub de la communauté", "Discussions", "%num_discussions% discussions actives", "Afficher les discussions", "Musique", "Navigateur Internet", "Paramètres", "%minutes_session% minutes - session actuelle", "%hours_twoweeks% heures - les 15 derniers jours", "%minutes_twoweeks% minutes - les 15 derniers jours", "%hours_forever% heures - total", "%minutes_forever% minutes - au total", "CONTACTS\nET CHAT"],
        "it": ["italian", "Clicca qui per tornare al gioco", "chiude l'Overlay", "Amici", "Amici online: %numfriends%", "Mostra tutti gli amici", "Mostra i giocatori", "Achievement: %percent%", "Hai ottenuto %earned% achievement su %total%", "Più recente", "Quasi!", "Mostra tutti gli achievement", "Guide", "Guide disponibili: %num_guides%", "Mostra tutte le guide", "Screenshot", "Premi %screenshot_hotkey% a gioco aperto per scattare uno screenshot.", "Guarda gli screenshot", "Imposta la scorciatoia", "Hub della Comunità", "Contributi della Comunità: %num_contributions%", "Vai all'hub della Comunità", "Discussioni", "Discussioni attive: %num_discussions%", "Vai alle discussioni", "Musica", "Browser web", "Impostazioni", "%minutes_session% minuti in questo prodotto nella sessione corrente", "%hours_twoweeks% ore in questo prodotto nelle ultime due settimane", "%minutes_twoweeks% minuti in questo prodotto nelle ultime due settimane", "%hours_forever% ore in questo prodotto complessivamente", "%minutes_forever% minuti in questo prodotto complessivamente", "AMICI\nE CHAT"],
        "ko": ["koreana", "게임으로 돌아가려면 여기를 클릭하세요.", "역시 오버레이를 닫습니다.", "친구", "%numfriends%명의 친구가 온라인 상태입니다.", "모든 친구 보기", "플레이어 보기", "도전 과제 / %percent%%", "%total%개 중 %earned%개의 도전 과제를 달성했습니다.", "최근 달성한 도전 과제", "거의 완료했습니다...", "모든 도전 과제 보기", "가이드", "%num_guides%개의 가이드", "모든 가이드 보기", "스크린샷", "게임 중 %screenshot_hotkey% 키를 눌러 스크린샷을 찍으세요.", "스크린샷 보기", "바로 가기 지정", "커뮤니티 허브", "%num_contributions%개의 커뮤니티 기여", "커뮤니티 허브 보기", "토론", "%num_discussions%개의 토론", "토론 보기", "음악", "웹 브라우저", "설정", "%minutes_session%분 - 현재 세션", "%hours_twoweeks%시간 - 지난 2주간", "%minutes_twoweeks%분 - 지난 2주간", "%hours_forever%시간 - 합계", "%minutes_forever%분 - 합계", "친구 및\n채팅"],
        "es": ["spanish", "Haz clic aquí para volver", "también cierra la interfaz", "Amigos", "Tienes %numfriends% amigos conectados", "Ver todos los amigos", "Ver jugadores", "Logros / %percent%%", "Has obtenido %earned% de %total% logros", "Más reciente", "Falta poco...", "Ver todos los logros", "Guías", "%num_guides% disponible(s)", "Ver todas las guías", "Capturas", "Pulsa %screenshot_hotkey% para realizar capturas de pantalla.", "Ver capturas", "Configurar acceso directo", "Centro de la comunidad", "%num_contributions% contribución(es) de la comunidad", "Ver centro de la comunidad", "Discusiones", "%num_discussions% discusión(es) activa(s)", "Ver discusiones", "Música", "Navegador web", "Parámetros", "%minutes_session% minutos - sesión actual", "%hours_twoweeks% horas - últimas dos semanas", "%minutes_twoweeks% minutos - últimas dos semanas", "%hours_forever% horas - total", "%minutes_forever% minutos - total", "AMIGOS\nY CHAT"],
        "es-419": ["latam", "Haz clic aquí para volver", "también cierra la interfaz", "Amigos", "Tienes %numfriends% amigos conectados", "Ver todos los amigos", "Ver jugadores", "Logros / %percent%%", "Has obtenido %earned% de %total% logros", "Más reciente", "Falta poco...", "Ver todos los logros", "Guías", "%num_guides% disponible(s)", "Ver todas las guías", "Capturas", "Pulsa %screenshot_hotkey% para realizar capturas de pantalla.", "Ver capturas", "Configurar acceso directo", "Punto de encuentro", "%num_contributions% contribución(es) de la Comunidad", "Ver centro de contenido", "Discusiones", "%num_discussions% discusión(es) activa(s)", "Ver discusiones", "Música", "Navegador web", "Parámetros", "%minutes_session% minutos - sesión actual", "%hours_twoweeks% horas - últimas dos semanas", "%minutes_twoweeks% minutos - últimas dos semanas", "%hours_forever% horas - total", "%minutes_forever% minutos - total", "AMIGOS\nY CHAT"],
        "zh-cn": ["schinese", "单击此处返回游戏", "也能关闭界面", "好友", "您有 %numfriends% 位好友在线", "查看所有好友", "查看玩家", "成就 / %percent%%", "总共 %total% 个成就中您已完成了 %earned% 个", "最近完成", "快完成了...", "查看所有成就", "指南", "已发布 %num_guides% 篇", "浏览所有指南", "截图", "按 %screenshot_hotkey% 键在游戏中截图。", "查看截图", "设置快捷键", "社区中心", "%num_contributions% 个社区投稿", "浏览社区中心", "讨论", "%num_discussions% 个活动讨论", "浏览讨论", "音乐", "网页浏览器", "设置", "%minutes_session% 分钟 - 当前游戏", "%hours_twoweeks% 小时 - 过去两周", "%minutes_twoweeks% 分钟 - 过去两周", "%hours_forever% 小时 - 总计", "%minutes_forever% 分钟 - 总计", "好友与\n聊天"],
        "zh-tw": ["tchinese", "按此返回遊戲", "同時也會關閉內嵌介面", "好友", "您有 %numfriends% 位好友在線上", "檢視所有好友", "檢視玩家", "成就 / %percent%%", "您達成了 %total% 項成就中的 %earned% 項", "最近項目", "離目標不遠了…", "檢視所有成就", "指南", "%num_guides% 份指南", "檢視所有指南", "螢幕擷圖", "進行遊戲時按下 %screenshot_hotkey% 以拍攝螢幕擷圖。", "檢視螢幕擷圖", "設定快捷鍵", "社群中心", "%num_contributions% 個社群投稿", "檢視社群中心", "討論區", "%num_discussions% 則活躍討論", "檢視討論區", "音樂", "網頁瀏覽器", "設定", "%minutes_session% 分鐘 - 目前的階段", "%hours_twoweeks% 小時 - 過去兩週", "%minutes_twoweeks% 分鐘 - 過去兩週", "%hours_forever% 小時 - 總計", "%minutes_forever% 分鐘 - 總計", "好友\n與聊天"],
        "ru": ["russian", "Нажмите сюда, чтобы вернуться в игру", "также закроет оверлей", "Друзья", "Друзей в сети: %numfriends%", "Список друзей", "Список игроков", "Достижения (%percent%%)", "Получено достижений: %earned% из %total%", "Последнее", "Ближайшее", "Все достижения", "Руководства", "Доступно: %num_guides%", "Все руководства", "Скриншоты", "Нажмите %screenshot_hotkey% во время игры, чтобы сделать скриншот.", "Просмотреть скриншоты", "Настройки", "Центр сообщества", "Вклад сообщества: %num_contributions%", "Открыть центр сообщества", "Обсуждения", "Активных обсуждений: %num_discussions%", "Просмотреть обсуждения", "Музыка", "Интернет-браузер", "Настройки", "%minutes_session% мин. — текущий сеанс", "%hours_twoweeks% ч. — за последние две недели", "%minutes_twoweeks% мин. — за последние две недели", "%hours_forever% ч. — всего", "%minutes_forever% мин. — всего", "ДРУЗЬЯ\nИ ЧАТ"],
        "th": ["thai", "คลิกที่นี่เพื่อกลับไปที่เกม", "และปิดโอเวอร์เลย์ด้วย", "เพื่อน", "คุณมีเพื่อน %numfriends% คนออนไลน์", "ดูเพื่อนทั้งหมด", "ดูผู้เล่น", "รางวัลความสำเร็จ / %percent%%", "คุณได้รับ %earned% จาก %total% รางวัลความสำเร็จ", "ล่าสุด", "อีกนิดเดียว...", "ดูรางวัลความสำเร็จทั้งหมด", "คู่มือ", "พร้อมใช้งาน %num_guides% คู่มือ", "ดูคู่มือทั้งหมด", "ภาพหน้าจอ", "กดปุ่ม %screenshot_hotkey% ขณะอยู่ในเกมเพื่อถ่ายภาพหน้าจอ", "ดูภาพหน้าจอ", "ตั้งชอร์ตคัต", "ศูนย์กลางชุมชน", "%num_contributions% การมีส่วนร่วมในชุมชน", "ดูศูนย์กลางชุมชน", "กระดานสนทนา", "ขณะนี้มี %num_discussions% กระดานสนทนาที่ใช้งานอยู่", "ดูกระดานสนทนา", "เพลง", "เว็บเบราว์เซอร์", "การตั้งค่า", "%minutes_session% นาที - เวลาใช้งานในปัจจุบัน", "%hours_twoweeks% ชั่วโมง - สองสัปดาห์ที่ผ่านมา", "%minutes_twoweeks% นาที - สองสัปดาห์ที่ผ่านมา", "%hours_forever% ชั่วโมง - รวมทั้งหมด", "%minutes_forever% นาที - รวมทั้งหมด", "เพื่อน\nและแช็ต"],
        "ja": ["japanese", "ゲームに戻るにはここをクリック", "オーバーレイも閉じます", "フレンド", "%numfriends% 人のフレンドがオンラインです", "すべてのフレンドを表示", "プレイヤーを表示", "実績 / %percent%%", "全実績 %total% 個のうち %earned% 個を獲得", "最近獲得した実績", "もうすぐ獲得できる実績", "すべての実績を表示", "ガイド", "%num_guides% 件閲覧可能", "すべてのガイドを表示", "スクリーンショット", "スクリーンショットを撮るにはゲーム中に %screenshot_hotkey% を押してください。", "スクリーンショットを表示", "ショートカットを設定", "コミュニティハブ", "%num_contributions% 件のコミュニティ投稿数", "コミュニティハブを表示", "スレッド", "%num_discussions% スレッドが進行中", "スレッドを表示", "ミュージック", "Webブラウザー", "設定", "%minutes_session% 分 - 現在のセッション", "%hours_twoweeks% 時間 - 過去 2 週間", "%minutes_twoweeks% 分 - 過去 2 週間", "%hours_forever% 時間 - 通算", "%minutes_forever% 分 - 通算", "フレンド\n& チャット"],
        "pt": ["portuguese", "Clica aqui para voltares ao jogo", "também fecha o painel", "Amigos", "Tens %numfriends% amigos online", "Ver todos os amigos", "Ver jogadores", "Proezas / %percent%%", "Alcançaste %earned% de %total% proezas", "+ Recente", "Quase lá...", "Ver todas as proezas", "Guias", "%num_guides% disponíveis", "Ver todos os guias", "Capturas de ecrã", "Prime %screenshot_hotkey% durante o jogo para tirares capturas de ecrã.", "Ver capturas de ecrã", "Definir atalho", "Central Comunitária", "%num_contributions% contribuições da Comunidade", "Ver Central Comunitária", "Discussões", "%num_discussions% discussões ativas", "Ver discussões", "Música", "Browser da web", "Definições", "%minutes_session% minutos - sessão atual", "%hours_twoweeks% horas - nas últimas duas semanas", "%minutes_twoweeks% minutos - nas últimas duas semanas", "%hours_forever% horas - total", "%minutes_forever% minutos - total", "AMIGOS\nE CHAT"],
        "pt-br": ["brazilian", "Clique aqui para retornar ao jogo", "também fecha o painel", "Amigos", "%numfriends% amigo(s) on-line", "Ver todos os amigos", "Ver jogadores", "Conquistas / %percent%%", "Você alcançou %earned% conquistas de %total%", "+ recente", "Quase lá...", "Ver todas as conquistas", "Guias", "%num_guides% disponível(eis)", "Ver todos os guias", "Capturas de tela", "Pressione %screenshot_hotkey% dentro do jogo para capturar a tela.", "Visualizar capturas", "Definir atalho", "Central", "%num_contributions% contribuições da comunidade", "Central da Comunidade", "Discussões", "%num_discussions% discussões ativas", "Ver discussões", "Música", "Navegador", "Configurações", "%minutes_session% minutos na sessão atual", "%hours_twoweeks% horas nas duas últimas semanas", "%minutes_twoweeks% minutos nas duas últimas semanas", "%hours_forever% horas no total", "%minutes_forever% minutos no total", "AMIGOS E\nCONVERSAS"],
        "pl": ["polish", "Kliknij tutaj, aby powrócić do gry", "również zamyka nakładkę", "Znajomi", "Liczba znajomych online: %numfriends%", "Wyświetl znajomych", "Wyświetl graczy", "Osiągnięcia / %percent%%", "Zdobyte osiągnięcia: %earned% z %total%", "Ostatnie", "Tak blisko...", "Wyświetl wszystkie osiągnięcia", "Poradniki", "Dostępne: %num_guides%", "Zobacz wszystkie poradniki", "Zrzuty ekranu", "Wciśnij klawisz %screenshot_hotkey% w grze, aby zrobić zrzut ekranu.", "Wyświetl zrzuty ekranu", "Przypisz klawisz", "Społeczność", "Wkład społeczności: %num_contributions%", "Wyświetl centrum społeczności", "Dyskusje", "Aktywne dyskusje: %num_discussions%", "Wyświetl dyskusje", "Muzyka", "Przeglądarka", "Ustawienia", "%minutes_session% min - bieżąca sesja", "%hours_twoweeks% godz. - w ciągu ostatnich dwóch tygodni", "%minutes_twoweeks% min - w ciągu ostatnich dwóch tygodni", "%hours_forever% godz. łącznie", "%minutes_forever% min - łącznie", "ZNAJOMI\nI CZAT"],
        "da": ["danish", "Klik her for at vende tilbage til spillet", "lukker også overlay-vinduet", "Venner", "Du har %numfriends% venner online", "Vis alle venner", "Vis spillere", "Præstationer / %percent%%", "Du har opnået %earned% ud af %total% præstationer", "Seneste", "Så tæt på...", "Vis alle præstationer", "Guider", "%num_guides% tilgængelige", "Vis alle guider", "Skærmbilleder", "Tryk på %screenshot_hotkey% for at tage skærmbilleder, mens du er i et spil.", "Vis skærmbilleder", "Angiv genvej", "Fællesskabshub", "%num_contributions% fællesskabsbidrag", "Vis fællesskabshub", "Diskussioner", "%num_discussions% aktive diskussioner", "Vis diskussioner", "Musik", "Webbrowser", "Indstillinger", "%minutes_session% minutter - aktuelle session", "%hours_twoweeks% timer - seneste to uger", "%minutes_twoweeks% minutter - seneste to uger", "%hours_forever% timer - i alt", "%minutes_forever% minutter - i alt", "VENNER\nOG CHAT"],
        "nl": ["dutch", "Klik hier om terug te gaan naar het spel", "sluit de overlay ook", "Vrienden", "Er zijn %numfriends% vrienden online", "Alle vrienden weergeven", "Spelers weergeven", "Prestaties / %percent%%", "Je hebt %earned% van de %total% prestaties bereikt", "Meest recent", "Bijna...", "Alle prestaties weergeven", "Gidsen", "%num_guides% beschikbaar", "Alle gidsen weergeven", "Screenshots", "Druk in een spel op %screenshot_hotkey% om een screenshot te maken.", "Screenshots weergeven", "Sneltoets instellen", "Communityhub", "%num_contributions% communitybijdragen", "Communityhub weergeven", "Discussies", "%num_discussions% actieve discussies", "Discussies weergeven", "Muziek", "Webbrowser", "Instellingen", "Deze sessie: %minutes_session% minuten gespeeld", "Afgelopen twee weken: %hours_twoweeks% uur gespeeld", "Afgelopen twee weken: %minutes_twoweeks% minuten gespeeld", "In totaal: %hours_forever% uur gespeeld", "In totaal: %minutes_forever% minuten gespeeld", "VRIENDEN\nEN CHAT"],
        "fi": ["finnish", "Palaa peliin klikkaamalla tätä", "sulkee myös liittymän", "Kaverit", "Sinulla on %numfriends% kaveria kirjautuneena", "Näytä kaikki kaverit", "Näytä pelaajat", "Saavutukset / %percent% %", "Olet ansainnut %earned%/%total% saavutusta", "Viimeisin", "Niin lähellä...", "Näytä kaikki saavutukset", "Oppaat", "%num_guides% tarjolla", "Näytä kaikki oppaat", "Kuvakaappaukset", "Paina %screenshot_hotkey% pelissä ottaaksesi kuvakaappauksia.", "Näytä kuvakaappaukset", "Aseta pikanäppäin", "Yhteisökeskus", "%num_contributions% yhteisön luomusta", "Näytä yhteisökeskus", "Keskustelut", "%num_discussions% aktiivista keskustelua", "Näytä keskustelut", "Musiikki", "Verkkoselain", "Asetukset", "%minutes_session% minuuttia tällä pelikerralla", "%hours_twoweeks% tuntia viimeisen 2 viikon aikana", "%minutes_twoweeks% minuuttia viimeisen 2 viikon aikana", "yhteensä %hours_forever% tuntia", "%minutes_forever% minuuttia yhteensä", "KAVERIT\nJA CHAT"],
        "no": ["norwegian", "Trykk her for å gå tilbake til spillet", "lukker også overlegget", "Venner", "Du har %numfriends% venner pålogget", "Vis alle venner", "Vis spillere", "Prestasjoner / %percent%%", "Du har klart %earned% av totalt %total% prestasjoner", "Nyeste", "Så nære …", "Vis alle prestasjoner", "Veiledninger", "%num_guides% tilgjengelige", "Vis alle veiledninger", "Skjermbilder", "Trykk %screenshot_hotkey% i et spill for å ta skjermbilder.", "Vis skjermbilder", "Sett snarvei", "Samfunnssentral", "%num_contributions% samfunnsbidrag", "Vis samfunnssentral", "Diskusjoner", "%num_discussions% aktive diskusjoner", "Vis diskusjoner", "Musikk", "Nettleser", "Innstillinger", "%minutes_session% minutter - pågående økt", "%hours_twoweeks% timer - siste to uker", "%minutes_twoweeks% minutter - siste to uker", "%hours_forever% timer - totalt", "%minutes_forever% minutter - totalt", "VENNER OG\nSAMTALER"],
        "sv": ["swedish", "Klicka här för att återvända till spelet", "stänger också överlägget", "Vänner", "Du har %numfriends% vänner online", "Visa alla vänner", "Visa spelare", "Prestationer / %percent%%", "Du har uppnått %earned% av %total% prestationer", "Senaste", "Så nära...", "Visa alla prestationer", "Guider", "%num_guides% tillgängliga", "Visa alla guider", "Skärmbilder", "Tryck på %screenshot_hotkey% i ett spel för att ta skärmdumpar.", "Visa skärmbilder", "Ange genväg", "Gemenskapscentral", "%num_contributions% Gemenskapsbidrag", "Visa Gemenskapscentral", "Diskussioner", "%num_discussions% aktiva diskussioner", "Visa diskussioner", "Musik", "Webbläsare", "Inställningar", "%minutes_session% minuter - den här sessionen", "%hours_twoweeks% timmar - de senaste 2 veckorna", "%minutes_twoweeks% minuter - de senaste 2 veckorna", "%hours_forever% timmar - totalt", "%minutes_forever% minuter - totalt", "VÄNNER\n& CHATT"],
        "hu": ["hungarian", "Kattints ide a játékba való visszatéréshez", "is bezárja az átfedést", "Barátok", "%numfriends% barátod online", "Barátok megnézése", "Játszók megnézése", "Teljesítmények: %percent%%", "%earned% teljesítményt értél el a(z) %total% közül", "Legutóbbi", "Közel jársz...", "Összes teljesítmény megnézése", "Útmutatók", "%num_guides% érhető el", "Összes útmutató megnézése", "Képernyőmentések", "Képernyőmentéshez játékon belül nyomd meg: %screenshot_hotkey%", "Képek megnézése", "Gyorsbillentyű beállítása", "Közösségközpont", "%num_contributions% közösségi hozzájárulás", "Közösségközpont megnézése", "Témák", "%num_discussions% aktív téma", "Témák megnézése", "Zene", "Webböngésző", "Beállítások", "%minutes_session% perc ebben a játékmenetben", "%hours_twoweeks% óra az elmúlt két héten", "%minutes_twoweeks% perc az elmúlt két héten", "Összesen %hours_forever% óra", "Összesen %minutes_forever% perc", "BARÁTOK\nÉS CSEVEGÉS"],
        "cs": ["czech", "Kliknutím zde se vrátíte zpět do hry", "rovněž zavře překrytí", "Přátelé", "Přátelé Online: %numfriends%", "Zobrazit všechny přátele", "Zobrazit hráče", "Achievementy / %percent%%", "Odemknuli jste %earned% z %total% achievementů", "Nejnovější", "Tak blízko...", "Zobrazit všechny achievementy", "Návody", "%num_guides% dostupných", "Zobrazit všechny návody", "Snímky", "Stiskem „%screenshot_hotkey%“ pořídíte snímek obrazovky.", "Zobrazit snímky obrazovky", "Nastavit zkratku", "Komunitní centrum", "%num_contributions% komunitních příspěvků", "Zobrazit komunitní centrum", "Diskuze", "%num_discussions% aktivních diskuzí", "Zobrazit diskuze", "Hudba", "Webový prohlížeč", "Nastavení", "%minutes_session% minut – aktuální relace", "%hours_twoweeks% hodin – minulé dva týdny", "%minutes_twoweeks% minut – minulé dva týdny", "%hours_forever% hodin – celkem", "%minutes_forever% minut – celkem", "SEZNAM PŘÁTEL"],
        "ro": ["romanian", "Apasă aici pentru a te întoarce în joc", "închide și interfața", "Prieteni", "Ai %numfriends% Prieteni online", "Afișează toți prietenii", "Afișează Jucătorii", "Realizări / %percent%%", "Ai obținut %earned% din %total% de realizări", "Cele mai recente", "Atât de aproape...", "Vezi toate realizările", "Ghiduri", "%num_guides% disponibile", "Vezi toate ghidurile", "Capturi de ecran", "Apasă pe %screenshot_hotkey% când te joci, pentru a salva capturi de ecran.", "Vezi capturi de ecran", "Setează scurtătură", "Centrul de joc al comunității", "%num_contributions% (de) contribuții aduse comunității", "Vezi centrul de joc al comunității", "Discuții", "%num_discussions% discuții active", "Vezi discuțiile", "Muzică", "Web Browser", "Setări", "%minutes_session% minute în sesiunea curentă", "%hours_twoweeks% ore în ultimele două săptămâni", "%minutes_twoweeks% minute în ultimele două săptămâni", "%hours_forever% ore în total", "%minutes_forever% minute în total", "PRIETENI\nȘI CHAT"],
        "tr": ["turkish", "Oyuna dönmek için buraya tıklayın", "tuşları da arayüzü kapatır", "Arkadaşlar", "%numfriends% arkadaşınız çevrimiçi", "Tüm Arkadaşlar", "Oyuncular", "Başarımlar / %percent%%", "%total% başarımdan %earned% tanesini kazandınız", "En Yeni", "Çok yakın...", "Tüm Başarımları Görüntüle", "Rehberler", "%num_guides% rehber", "Tüm Rehberler", "EKRAN GÖRÜNTÜLERİ", "Steam'de oyun içi ekran görüntüsü almak için %screenshot_hotkey% tuşuna basın.", "EKRAN GÖRÜNTÜLERİ", "KISAYOL AYARLA", "Topluluk Merkezi", "%num_contributions% Topluluk Katkısı", "Topluluk Merkezine Bak", "Tartışmalar", "%num_discussions% aktif başlık", "Tartışmalara Bak", "Müzik", "İnternet Tarayıcısı", "Ayarlar", "Şimdiki Oturum: %minutes_session% dakika", "Son İki Hafta: %hours_twoweeks% saat", "Son İki Hafta: %minutes_twoweeks% dakika", "Toplam: %hours_forever% saat", "Toplam: %minutes_forever% dakika", "ARKADAŞLAR\nve SOHBET"],
        "bg": ["bulgarian", "Кликнете тук, за да се върнете в игра", "също затваря Steam слоя", "Приятели", "Имате %numfriends% приятели на линия", "Всички приятели", "Преглед на играчите", "Постижения / %percent%%", "Достигнали сте %earned% от общо %total% постижения", "Най-скорошни", "Без малко…", "Всички постижения", "Ръководства", "%num_guides% налични", "Всички ръководства", "Снимки", "Натиснете %screenshot_hotkey%, докато сте в игра, за да направите снимки.", "Преглед на снимките", "Задаване на пряк път", "Обществен център", "%num_contributions% приноса от общността", "Преглед на обществения център", "Дискусии", "%num_discussions% активни дискусии", "Преглед на дискусии", "Музика", "Уеб браузър", "Настройки", "%minutes_session% минути в тази сесия", "%hours_twoweeks% ч. предните 14 дни", "%minutes_twoweeks% м. предните 14 дни", "%hours_forever% часа общо", "%minutes_forever% минути общо", "ПРИЯТЕЛИ\nИ ЧАТ"],
        "el": ["greek", "Πατήστε εδώ για να επιστρέψετε στο παιχνίδι", "επίσης κλείνει την επικάλυψη", "ΦΙΛΟΙ", "Έχετε %numfriends% φίλους σε σύνδεση", "ΠΡΟΒΟΛΗ ΦΙΛΩΝ", "ΠΡΟΒΟΛΗ ΠΑΙΚΤΩΝ", "ΕΠΙΤΕΥΓΜΑΤΑ / %percent%%", "Έχετε ξεκλειδώσει %earned% από τα %total% επιτεύγματα", "Πιο πρόσφατο", "Παραλίγο...", "ΠΡΟΒΟΛΗ ΕΠΙΤΕΥΓΜΑΤΩΝ", "ΟΔΗΓΟΙ", "%num_guides% διαθέσιμοι", "ΠΡΟΒΟΛΗ ΟΛΩΝ", "Στιγμιότυπα", "Πατήστε %screenshot_hotkey% για να βγάλετε φωτογραφίες.", "ΕΜΦΑΝΙΣΗ ΦΩΤΟΓΡΑΦΙΩΝ", "ΟΡΙΣΜΟΣ ΣΥΝΤΟΜΕΥΣΗΣ", "ΚΕΝΤΡΟ ΚΟΙΝΟΤΗΤΑΣ", "%num_contributions% συνεισφορές κοινότητας", "ΠΡΟΒΟΛΗ ΚΕΝΤΡΟΥ", "ΣΥΖΗΤΗΣΕΙΣ", "%num_discussions% ενεργές συζητήσεις", "ΠΡΟΒΟΛΗ ΣΥΖΗΤΗΣΕΩΝ", "ΜΟΥΣΙΚΗ", "ΠΕΡΙΗΓΗΤΗΣ ΙΣΤΟΥ", "ΡΥΘΜΙΣΕΙΣ", "%minutes_session% λεπτά - τρέχουσα συνεδρία", "%hours_twoweeks% ώρες - τις τελευταίες δύο εβδομάδες", "%minutes_twoweeks% λεπτά - τις τελευταίες δύο εβδομάδες", "%hours_forever% ώρες - συνολικά", "%minutes_forever% λεπτά - συνολικά", "ΦΙΛΟΙ ΚΑΙ\nΣΥΝΟΜΙΛΙΑ"],
        "uk": ["ukrainian", "Клацніть тут, аби повернутися до гри", "також закриє оверлей", "Друзі", "%numfriends% із ваших друзів зараз у мережі", "Усі друзі", "Гравці", "Досягнення / %percent%%", "Ви здобули %earned% з %total% досягнень", "Останнє здобуте", "Ще трішки і…", "Усі досягнення", "Посібники", "%num_guides% доступно", "Усі посібники", "Знімки екрана", "Натисніть %screenshot_hotkey% під час гри, аби зробити знімок екрана.", "Переглянути знімки екрана", "Гаряча клавіша", "Центр спільноти", "Внесків спільноти: %num_contributions%", "Центр спільноти", "Обговорення", "Активних обговорень: %num_discussions%", "Обговорення", "Музика", "Браузер", "Налаштування", "%minutes_session% хв. у поточному сеансі", "%hours_twoweeks% год. за 2 тижні", "%minutes_twoweeks% хв. за 2 тижні", "%hours_forever% год. усього", "%minutes_forever% хв. усього", "ДРУЗІ\nЙ ЧАТ"],
        "vi": ["vietnamese", "Nhấp chuột vào đây để trở lại trò chơi", "cũng đóng cả lớp phủ", "Bạn bè", "Bạn có %numfriends% bạn bè đang trên mạng", "Xem tất cả bạn bè", "Xem người chơi", "Thành tựu / %percent%%", "Bạn đã đạt được %earned% trên tổng số %total% thành tựu", "Gần đây", "Gần đạt...", "Xem tất cả thành tựu", "Hướng dẫn", "Hiện có %num_guides%:", "Xem tất cả hướng dẫn", "Ảnh chụp", "Ấn %screenshot_hotkey% khi đang trong trò chơi để chụp ảnh.", "Xem ảnh chụp", "Đặt lối tắt", "Trung tâm", "%num_contributions% đóng góp của cộng đồng", "Xem trung tâm cộng đồng", "Thảo luận", "Có %num_discussions% thảo luận hoạt động", "Xem thảo luận", "Nhạc", "Trình duyệt web", "Thiết lập", "%minutes_session% phút - phiên hiện tại", "%hours_twoweeks% giờ - trong hai tuần qua", "%minutes_twoweeks% phút - trong hai tuần qua", "%hours_forever% giờ - tổng cộng", "%minutes_forever% phút - tổng cộng", "CHAT\n& BẠN BÈ"],
        "id": ["indonesian", "Klik di sini untuk kembali ke permainan", "juga menutup overlay", "Teman", "Anda memiliki %numfriends% teman yang online", "Lihat Semua Teman", "Lihat Pemain", "Pencapaian / %percent%%", "Anda telah meraih %earned% dari %total% pencapaian", "Terbaru", "Hampir tercapai...", "Lihat Semua Pencapaian", "Panduan", "%num_guides% tersedia", "Lihat Semua Panduan", "Screenshot", "Tekan %screenshot_hotkey% saat bermain untuk mengambil screenshot.", "Lihat screenshot", "Atur pintasan", "Hub Komunitas", "%num_contributions% kontribusi komunitas", "Lihat Hub Komunitas", "Diskusi", "%num_discussions% diskusi aktif", "Lihat Diskusi", "Musik", "Browser Web", "Pengaturan", "%minutes_session% menit - sesi ini", "%hours_twoweeks% jam - dua minggu terakhir", "%minutes_twoweeks% menit - dua minggu terakhir", "%hours_forever% jam - total", "%minutes_forever% menit - total", "TEMAN\n& OBROLAN"],
        "ms": ["malay", "Klik di sini untuk kembali ke permainan", "turut menutup tindihan", "Rakan", "Anda mempunyai %numfriends% rakan dalam talian", "Lihat Semua Rakan", "Lihat Pemain", "Pencapaian / %percent%%", "Anda telah memperoleh %earned% daripada %total% pencapaian", "Terkini", "Hampir dapat...", "Lihat Semua Pencapaian", "Panduan", "%num_guides% tersedia", "Lihat Semua Panduan", "Syot Layar", "Tekan %screenshot_hotkey% semasa bermain untuk mengambil syot layar.", "Lihat syot layar", "Tetapkan pintasan", "Hab Komuniti", "%num_contributions% sumbangan komuniti", "Lihat Hab Komuniti", "Perbincangan", "%num_discussions% perbincangan aktif", "Lihat Perbincangan", "Muzik", "Pelayar Web", "Tetapan", "%minutes_session% minit - sesi semasa", "%hours_twoweeks% jam - dua minggu lalu", "%minutes_twoweeks% minit - dua minggu lalu", "%hours_forever% jam - jumlah", "%minutes_forever% minit - jumlah", "RAKAN\n& SEMBANG"],
        "ar": ["arabic", "انقر هنا للعودة إلى اللعبة", "يغلق هذه الواجهة أيضًا", "الأصدقاء", "لديك %numfriends% من الأصدقاء متصلون الآن", "عرض كل الأصدقاء", "عرض اللاعبين", "الإنجازات / %percent%%", "حصلت على %earned% من أصل %total% من الإنجازات", "الأحدث", "اقتربت...", "عرض كل الإنجازات", "الإرشادات", "%num_guides% متاح", "عرض كل الإرشادات", "لقطات الشاشة", "اضغط %screenshot_hotkey% في أثناء اللعب لالتقاط صورة للشاشة.", "عرض لقطات الشاشة", "تعيين اختصار", "مركز المجتمع", "%num_contributions% مساهمة من المجتمع", "عرض مركز المجتمع", "المناقشات", "%num_discussions% مناقشة نشطة", "عرض المناقشات", "الموسيقى", "متصفح الويب", "الإعدادات", "%minutes_session% دقيقة - الجلسة الحالية", "%hours_twoweeks% ساعة - آخر أسبوعين", "%minutes_twoweeks% دقيقة - آخر أسبوعين", "%hours_forever% ساعة - الإجمالي", "%minutes_forever% دقيقة - الإجمالي", "الأصدقاء\nوالدردشة"]
    };
    // </words>
    const tongue = (() => {
        let wanted = "";
        try { wanted = steam.LocalizationManager.GetPreferredLocales()[0]; } catch { /* ask the browser */ }
        const code = String(wanted || navigator.language || "en").toLowerCase().replace("_", "-");
        if (WORDS[code]) return code;
        if (/^zh-(hant|hk|mo)/.test(code)) return "zh-tw";
        const base = { zh: "zh-cn", nb: "no", nn: "no" }[code.slice(0, 2)] || code.split("-")[0];
        return WORDS[base] ? base : "en";
    })();
    const say = (label, values) => {
        const at = LABELS.indexOf(label), text = WORDS[tongue][at] || WORDS.en[at];
        // a number nobody can tell is left out with its space
        const done = text.replace(/%(\w+)%/g, (all, name) => values && name in values ? values[name] : "").replace(/%%/g, "%").replace(/\s{2,}/g, " ").trim();
        return values ? done : done.charAt(0).toLocaleUpperCase() + done.slice(1);
    };

    const words = content => {
        if (typeof content === "string") return content.trim();
        if (Array.isArray(content)) return content.map(words).filter(Boolean).join(" ").trim();
        return content && content.props ? words(content.props.children) : "";
    };

    function hint(button) {
        const box = button.closest(".tool-tip-source") || button;
        let node = box[Object.keys(box).find(k => k.startsWith("__reactFiber$"))];
        for (let i = 0; node && i < 9; i++, node = node.return) {
            const text = words(node.memoizedProps && node.memoizedProps.toolTipContent);
            if (text) return text;
        }
        return "";
    }

    // which window a button of Steam's bar opens
    function kind(button) {
        let node = button[Object.keys(button).find(k => k.startsWith("__reactFiber$"))];
        for (let i = 0; node && i < 14; i++, node = node.return) if (typeof node.memoizedProps?.windowType === "string") return node.memoizedProps.windowType;
        return "";
    }

    let due = false;
    function label() {
        due = false;
        for (const button of document.querySelectorAll(".-FZZ36f15k8-")) {
            if (!button.dataset.s18Type) button.dataset.s18Type = button.classList.contains("s18-own") ? "SoundtrackPlayer" : kind(button) || "other";
            const text = hint(button);
            if (text && button.dataset.s18Label !== text) button.dataset.s18Label = text;
        }
        desk();
        fit();
    }

    // the old size of the words, else smaller ones, else Steam's pictures: whatever has room
    function fit() {
        for (const bar of document.querySelectorAll(".KS0a1PaPYJs-")) {
            const row = bar.firstElementChild;
            if (!row || !bar.clientWidth) continue;
            if (document.body.dataset.s18Desk) {
                bar.dataset.s18Words = "big";
                bar.s18State = "";
                continue;
            }
            const room = bar.clientWidth - 16, state = [...row.querySelectorAll("[data-s18-label]")].map(e => e.dataset.s18Label).join() + room;
            if (bar.s18State === state) continue;
            bar.s18State = state;
            for (const size of ["big", "small", ""]) {
                if (size) bar.dataset.s18Words = size;
                else delete bar.dataset.s18Words;
                if ([...row.children].reduce((sum, e) => sum + e.getBoundingClientRect().width, 0) <= room) break;
            }
        }
    }
    addEventListener("resize", () => { desk(); fit(); });

    // ---- The start screen, after overlaydesktop.layout and overlaytaskbar.layout ----

    const el = (tag, name, ...inside) => {
        const e = document.createElement(tag);
        if (name) e.className = name;
        e.append(...inside);
        return e;
    };
    const button = (text, act) => {
        const e = el("button", "DialogButton _DialogLayout Secondary s18-press", text);
        e.type = "button";
        e.addEventListener("click", act);
        return e;
    };
    const link = (text, act) => {
        const e = el("button", "s18-link", text);
        e.type = "button";
        e.addEventListener("click", act);
        return e;
    };
    const show = (e, text) => { if (e.textContent !== text) e.textContent = text; };
    // a heading that is too long gets smaller letters, and two lines if that is not enough
    function squeeze(e, most, least) {
        const state = e.textContent + e.clientWidth;
        if (!e.clientWidth || e.s18Fits === state) return;
        e.s18Fits = state;
        e.classList.remove("s18-two");
        let size = most;
        for (e.style.fontSize = ""; e.scrollWidth > e.clientWidth && size > least; ) e.style.fontSize = `${size -= 0.5}px`;
        if (e.scrollWidth > e.clientWidth) e.classList.add("s18-two");
    }

    // this window's part of Steam: which game it is, which windows are open
    let part;
    function mine() {
        if (part) return part;
        for (const one of steam.SteamUIStore?.WindowStore?.SteamUIWindows ?? []) if (one.BrowserWindow === window && one.DesktopOverlay) part = one;
        return part;
    }
    const steamButton = type => document.querySelector(`.l0j46SFqDDI- .-FZZ36f15k8-[data-s18-type="${type}"]`);
    const usable = type => { const e = steamButton(type); return !!e && !e.disabled; };
    function open(type) {
        const store = part.DesktopOverlay;
        store.SetWindowVisibility(type, 1);
        store.BringWindowToFront?.(type);
    }
    const page = address => part.DesktopOverlay.AddWebPageRequest(address);

    // what the boxes, the logo and the links stand for is left out of the bar. In 2018 the links stood below the name of the game
    const SIDE = ["Workshop", "DLC", "Controller", "RemotePlayTogether", "GameServers", "MultiplayerSessionLinkShare", "AIContentReport", "GameOverview"];
    const TALL = 620, WIDE = 1040;
    let box, clock, broken = false;

    function desk() {
        if (broken) return;
        const place = document.querySelector("._8ZdEUsSJfZk-"), top = place?.querySelector(":scope > ._5WeQYVbKKuQ-"), bar = place?.querySelector(".KS0a1PaPYJs- .ObVX0lPurkw-");
        const wanted = !!top && !!bar && innerHeight >= TALL && innerWidth >= WIDE;
        try {
            if (wanted && mine()) {
                if (!box) box = build();
                if (box.parentNode !== place) place.append(box);
                if (bar.lastElementChild !== music) bar.append(music);
                document.body.dataset.s18Desk = "1";
                fill();
                if (!clock) clock = setInterval(tick, 1000);
                return;
            }
        } catch (error) {
            broken = true;
            console.warn("Steam 2018: no start screen in the overlay", error);
        }
        if (!box) return;
        box.remove();
        music?.remove();
        clearInterval(clock);
        clock = 0;
        delete document.body.dataset.s18Desk;
    }

    let parts, music;
    function build() {
        const store = part.DesktopOverlay, app = () => game()?.appid ?? part.params.appid;
        parts = { time: el("span", "s18-time"), half: el("span", "s18-half"), played: el("div", "s18-played"), name: el("div", "s18-name"), side: el("div", "s18-side"), also: el("div", "s18-also") };
        const boxOf = (name, title, line, ...rest) => {
            const head = el("h2", "s18-head", title), text = el("div", "s18-line", line);
            parts[name] = { head, line: text, root: el("section", "s18-box s18-" + name, head, text, ...rest) };
            return parts[name].root;
        };
        parts.faces = el("div", "s18-faces");
        parts.done = el("i");
        parts.last = el("div", "s18-badges");
        parts.list = el("div", "s18-guide-list");
        parts.viewPlayers = button(say("players"), () => open("Players"));
        const upper = el("div", "s18-row",
            boxOf("friends", say("friends"), "", parts.faces, el("div", "s18-buttons", button(say("allfriends"), () => open("FriendsList")), parts.viewPlayers)),
            boxOf("achievements", "", "", el("div", "s18-bar", parts.done), parts.last, el("div", "s18-buttons", button(say("allachievements"), () => open("Achievements")))),
            boxOf("guides", say("guides"), "", parts.list, el("div", "s18-buttons", button(say("allguides"), () => open("Guides")))));
        const lower = el("div", "s18-row",
            boxOf("screenshots", say("screenshots"), "", el("div", "s18-buttons", button(say("allscreenshots"), () => usable("Screenshots") ? steamButton("Screenshots").click() : open("Screenshots")), button(say("shortcut"), () => store.ShowSettings("InGame")))),
            boxOf("hub", say("hub"), say("contributions"), el("div", "s18-buttons", button(say("viewhub"), () => page(`https://steamcommunity.com/app/${app()}`)))),
            boxOf("discussions", say("discussions"), say("active"), el("div", "s18-buttons", button(say("viewdiscussions"), () => open("Discussions")))));

        const word = el("button", "-FZZ36f15k8- _DialogLayout DialogButton Secondary Focusable SoundtrackPlayer s18-own");
        word.type = "button";
        word.dataset.s18Label = say("music", {});
        word.dataset.s18Type = "SoundtrackPlayer";
        word.addEventListener("click", () => { store.ToggleWindowVisibility("SoundtrackPlayer"); setTimeout(fill, 60); });
        music = el("div", "tool-tip-source s18-music", word);

        const back = () => document.querySelector("._5WeQYVbKKuQ- .Fll5d6VIcjQ-")?.click();
        const friends = el("button", "s18-chat", el("span"));
        friends.type = "button";
        friends.firstChild.textContent = say("chat", {});
        friends.addEventListener("click", () => store.ToggleWindowVisibility("FriendsList"));

        box = el("div", "s18-desk",
            el("div", "s18-left", el("div", "s18-clock", parts.time, parts.half), parts.played),
            el("div", "s18-back", link(say("back"), back), parts.also),
            el("div", "s18-right", parts.name, parts.side), upper, lower, el("div", "s18-logo"), friends);
        // Steam opens its own overview by itself. It would lie on top of the boxes that show the same
        if (store.BWindowVisible("GameOverview")) store.SetWindowVisibility("GameOverview", 0);
        return box;
    }

    const game = () => steam.appStore?.GetAppOverviewByGameID?.(part.params.gameid) ?? steam.appStore?.GetAppOverviewByAppID?.(part.params.appid);
    const setting = name => steam.settingsStore?.clientSettings?.[name];

    function tick() {
        const store = part.DesktopOverlay;
        if (store.overlay_active === false || document.hidden) return;
        time();
        if (++tick.count % 5 === 0) fill();
    }
    tick.count = 0;

    // Steam's own clock tells whether the player wants 12 or 24 hours
    function time() {
        const steams = document.querySelector("._5WeQYVbKKuQ- .I0kTq1zQvcc-")?.textContent || "", half = /[^\d\s:.,\u200e\u200f]/.test(steams);
        const pieces = new Intl.DateTimeFormat(tongue === "no" ? "nb" : tongue, { hour: "numeric", minute: "2-digit", second: "2-digit", hour12: half }).formatToParts(new Date());
        show(parts.time, pieces.filter(p => p.type !== "dayPeriod").map(p => p.value).join("").trim());
        show(parts.half, pieces.find(p => p.type === "dayPeriod")?.value || "");
    }

    const count = n => { try { return Number(n).toLocaleString(tongue === "no" ? "nb" : tongue); } catch { return String(n); } };

    function fill() {
        const store = part.DesktopOverlay, app = game(), appid = app?.appid ?? part.params.appid, own = !app || app.BIsShortcut?.();
        time();

        const lines = [], now = Date.now() / 1000, begun = store.time_session_start;
        if (begun) lines.push(say("session", { minutes_session: count(Math.max(0, Math.floor((now - begun) / 60))) }));
        const span = (minutes, hours, few) => { if (minutes > 0) lines.push(minutes >= 60 ? say(hours, { hours_twoweeks: count(Math.floor(minutes / 60)), hours_forever: count(Math.floor(minutes / 60)) }) : say(few, { minutes_twoweeks: count(minutes), minutes_forever: count(minutes) })); };
        span(store.playtime_last_two_weeks, "weekhours", "weekminutes");
        span(store.playtime_forever, "everhours", "everminutes");
        if (parts.played.dataset.text !== lines.join("\n")) {
            parts.played.dataset.text = lines.join("\n");
            parts.played.replaceChildren(...lines.map(t => el("div", "", t)));
        }

        show(parts.name, app?.display_name || "");
        parts.name.title = app?.display_name || "";
        const key = setting("overlay_key")?.display_name;
        show(parts.also, key ? `${key.toUpperCase()}\u00a0 ${say("also", {})}` : "");
        document.body.toggleAttribute("data-s18-timeline", !!store.GetPopupForWindow?.("Timeline") && !store.GetPopupForWindow("Timeline").closed);

        const side = SIDE.filter(usable), names = side.map(type => steamButton(type).dataset.s18Label || type).join("|");
        if (parts.side.dataset.text !== names) {
            parts.side.dataset.text = names;
            parts.side.replaceChildren(...side.map((type, i) => link(names.split("|")[i], () => steamButton(type)?.click())));
        }

        friends(appid);
        achievements(appid);
        parts.guides.root.hidden = !usable("Guides");
        if (!parts.guides.root.hidden) guides(appid);
        parts.discussions.root.hidden = !usable("Discussions");
        parts.hub.root.hidden = own || parts.discussions.root.hidden;
        const shot = setting("screenshot_key")?.display_name;
        show(parts.screenshots.line, shot ? say("press", { screenshot_hotkey: shot }) : "");
        parts.viewPlayers.hidden = own;
        const playing = store.BWindowVisible("SoundtrackPlayer");
        music.firstChild.classList.toggle("KbOXXb3oaVo-", !!playing);
        for (const one of ["friends", "achievements", "guides", "screenshots", "hub", "discussions"]) squeeze(parts[one].head, 25, 16);
        squeeze(parts.name, 32, 19);
        for (const row of box.querySelectorAll(".s18-buttons")) if (!row.classList.contains("s18-tight") && [...row.children].some(e => e.scrollWidth > e.clientWidth)) row.classList.add("s18-tight");
        for (const name of parts.last.querySelectorAll("b")) if (name.scrollHeight > name.clientHeight + 1) name.classList.add("s18-tight");
        music.hidden = !!document.querySelector('.-FZZ36f15k8-[data-s18-type="SoundtrackPlayer"]:not(.s18-own)');
    }

    // friends who are online: those in this game first, then other games
    function friends(appid) {
        const store = steam.g_FriendsUIApp?.FriendStore, all = store?.online_friends ?? [];
        show(parts.friends.line, say("online", { numfriends: count(all.length) }));
        const rank = f => f.persona?.m_unGamePlayedAppID === appid ? 0 : f.persona?.is_ingame ? 1 : 2;
        const some = [...all].sort((a, b) => rank(a) - rank(b)).slice(0, 24), state = some.map(f => f.accountid + ":" + rank(f)).join();
        if (parts.faces.dataset.state === state) return;
        parts.faces.dataset.state = state;
        parts.faces.replaceChildren(...some.map(f => {
            const face = el("button", "s18-face " + (rank(f) < 2 ? "ingame" : "online")), picture = el("img");
            face.type = "button";
            face.title = f.display_name || f.persona?.m_strPlayerName || "";
            picture.alt = "";
            picture.src = f.persona?.avatar_url_medium || f.persona?.avatar_url || "";
            face.append(picture);
            face.addEventListener("click", () => {
                const ui = steam.g_FriendsUIApp.UIStore, context = part.params.browserInfo;
                if (ui?.ShowFriendChatDialog) ui.ShowFriendChatDialog(context, f.accountid, true, true);
                else open("FriendsList");
            });
            return face;
        }));
    }

    function achievements(appid) {
        const data = usable("Achievements") ? steam.appDetailsStore?.GetAchievements?.(appid) : null, total = data?.nTotal;
        parts.achievements.root.hidden = !total;
        if (!total) return;
        const earned = data.nAchieved || 0, percent = Math.floor(earned / total * 100);
        show(parts.achievements.head, say("achievements", { percent }));
        show(parts.achievements.line, say("earned", { earned: count(earned), total: count(total), percent }));
        parts.done.style.width = percent + "%";
        const newest = [...(data.vecHighlight ?? [])].filter(a => a.bAchieved).sort((a, b) => b.rtUnlocked - a.rtUnlocked)[0];
        const near = [...(data.vecUnachieved ?? [])].filter(a => !a.bHidden).sort((a, b) => (b.flAchieved || 0) - (a.flAchieved || 0))[0];
        const both = [[newest, "recent"], [near, "soon"]].filter(([a]) => a), state = both.map(([a]) => a.strID).join();
        if (parts.last.dataset.state === state) return;
        parts.last.dataset.state = state;
        parts.last.replaceChildren(...both.map(([a, label]) => {
            const picture = el("img");
            picture.alt = "";
            picture.src = a.strImage || "";
            const one = el("div", "s18-badge s18-" + label, picture, el("span", "", say(label)), el("b", "", a.strName));
            one.title = a.strDescription || "";
            return one;
        }));
    }

    // The same question to Steam that its own overview asks: the guides people read most this week, in the player's language
    let asked = 0;
    async function guides(appid) {
        if (asked === appid) return;
        asked = appid;
        const store = `s18-guides-${appid}-${tongue}`;
        const draw = answer => {
            show(parts.guides.line, answer.total ? say("available", { num_guides: count(answer.total) }) : "");
            parts.list.replaceChildren(...answer.guides.slice(0, 3).map(g => {
                const picture = el("img"), row = el("button", "s18-guide", picture, el("span", "", g.title));
                picture.alt = "";
                picture.src = g.picture || "";
                row.type = "button";
                row.title = g.title;
                row.addEventListener("click", () => page(`https://steamcommunity.com/sharedfiles/filedetails/?id=${g.id}`));
                return row;
            }));
        };
        try {
            const kept = JSON.parse(steam.localStorage.getItem(store) || "null");
            if (kept) draw(kept);
            if (kept && Date.now() - kept.at < 864e5) return;
            const answer = await ask(appid);
            draw(answer);
            steam.localStorage.setItem(store, JSON.stringify({ ...answer, at: Date.now() }));
        } catch (error) { console.info("Steam 2018: no list of guides", error); }
    }

    async function ask(appid) {
        // Steam's envelope for such questions, found by what it can do. It has to be the copy in Steam's main window, so the import happens there
        const bring = new steam.Function("address", "return import(address)");
        let Envelope;
        for (const { name } of steam.performance.getEntriesByType("resource")) {
            // only files Steam has loaded itself, from its own address inside the client
            if (!name.startsWith(steam.location.origin + "/") || !/\/chunk~[0-9a-f]+\.js\?contenthash=[\w-]+$/.test(name)) continue;
            Envelope = Object.values(await bring(name).catch(() => ({}))).find(v => typeof v === "function" && v.InitFromPacket && v.InitFromMsg && v.InitFromObject);
            if (Envelope) break;
        }
        if (!Envelope) throw Error("no envelope");
        const bytes = [], number = n => { while (n > 127) { bytes.push(n % 128 + 128); n = Math.floor(n / 128); } bytes.push(n); };
        const field = (id, value) => {
            if (typeof value === "string") { const text = new TextEncoder().encode(value); number(id * 8 + 2); number(text.length); bytes.push(...text); }
            else { number(id * 8); number(value); }
        };
        // query type (trend), page, how many, game, language, guides only, days, not for adults only, how long an answer may be kept, details
        for (const [id, value] of [[1, 3], [2, 1], [3, 3], [5, appid], [6, WORDS[tongue][0]], [12, 11], [14, 7], [46, 1], [46, 3], [46, 4], [31, 86400], [37, 1]]) field(id, value);
        class Question { serializeBinary() { return new Uint8Array(bytes); } toObject() { return {}; } }
        class Answer {
            guides = [];
            total = 0;
            toObject() { return { total: this.total, guides: this.guides }; }
            static deserializeBinaryFromReader(answer, reader) {
                while (reader.nextField() && !reader.isEndGroup()) {
                    if (reader.getFieldNumber() === 1) answer.total = reader.readUint32();
                    else if (reader.getFieldNumber() === 2) {
                        const one = { ok: 1 };
                        reader.readMessage(one, () => {
                            while (reader.nextField() && !reader.isEndGroup()) {
                                const id = reader.getFieldNumber();
                                if (id === 1) one.ok = reader.readUint32();
                                else if (id === 2) one.id = reader.readUint64String();
                                else if (id === 11) one.picture = reader.readString();
                                else if (id === 16) one.title = reader.readString();
                                else reader.skipField();
                            }
                        });
                        if (one.ok === 1 && one.id && one.title) answer.guides.push(one);
                    } else reader.skipField();
                }
                return answer;
            }
        }
        const answer = await steam.g_FriendsUIApp.CMInterface.GetServiceTransport().SendMsg("PublishedFile.QueryFiles#1", Envelope.Init(Question), Answer, { bConstMethod: true, ePrivilege: 2, eWebAPIKeyRequirement: 2 });
        if (answer.GetEResult() !== 1) throw Error("answer " + answer.GetEResult());
        return answer.Body().toObject();
    }

    new MutationObserver(() => {
        if (due) return;
        due = true;
        setTimeout(label, 80);
    }).observe(document.documentElement, { childList: true, subtree: true });
    label();
})();
