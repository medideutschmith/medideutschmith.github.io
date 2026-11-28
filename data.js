/* Medideutschmit: all study content in one place. Edit here; app.html reads it.
   Every exercise is written for this site (not copied from an exam). Official model tests are linked, never re-hosted. */

window.MDM = {};

/* ---------- Deyimler: cat gunluk | is | saglik ---------- */
MDM.IDIOMS = [
  { de: "Ich stehe auf dem Schlauch.", tr: "Jeton düşmedi.", cat: "gunluk", note: "Bir şeyi o an anlayamadığında söylenir.", ex: "Sorry, ich stehe gerade auf dem Schlauch. Kannst du das noch mal erklären?" },
  { de: "Das liegt mir auf der Zunge.", tr: "Dilimin ucunda.", cat: "gunluk", note: "Bildiğin ama o an hatırlayamadığın bir kelime için.", ex: "Wie heißt der Kollege noch mal? Der Name liegt mir auf der Zunge." },
  { de: "Ich verstehe nur Bahnhof.", tr: "Hiçbir şey anlamıyorum.", cat: "gunluk", note: "Konuşulanlardan tek kelime anlamadığında.", ex: "Der Arzt hat so schnell gesprochen, ich habe nur Bahnhof verstanden." },
  { de: "Da ist der Wurm drin.", tr: "Bu işte bir terslik var.", cat: "gunluk", note: "Bir şey sürekli ters gidiyorsa.", ex: "Der Drucker geht schon wieder nicht. Da ist der Wurm drin." },
  { de: "Ich drücke dir die Daumen.", tr: "Sana şans diliyorum.", cat: "gunluk", note: "Sınav veya iş görüşmesi öncesi söylenir.", ex: "Morgen ist deine Prüfung? Ich drücke dir die Daumen!" },
  { de: "Ich bin ganz Ohr.", tr: "Can kulağıyla dinliyorum.", cat: "gunluk", note: "Karşındakini tüm dikkatinle dinlediğini söylemek için.", ex: "Erzähl mal, was ist passiert? Ich bin ganz Ohr." },
  { de: "Da führt kein Weg dran vorbei.", tr: "Bunun başka yolu yok.", cat: "is", note: "Kaçınılmaz bir iş için.", ex: "Die Dokumentation muss heute fertig werden. Da führt kein Weg dran vorbei." },
  { de: "Ich bin fix und fertig.", tr: "Bittim, tükendim.", cat: "is", note: "„Ich bin fertig“ = işim bitti; „fix und fertig“ = tamamen tükendim. İkisini karıştırma.", ex: "Nach der Doppelschicht bin ich fix und fertig." },
  { de: "Ich habe Tomaten auf den Augen.", tr: "Burnumun dibindekini göremiyorum.", cat: "gunluk", note: "Kendin için söylersen komik. Başkasına sorarsan kaba kaçabilir.", ex: "Der Schlüssel lag direkt vor mir. Ich hatte wohl Tomaten auf den Augen." },
  { de: "Ich habe keinen blassen Schimmer.", tr: "En ufak bir fikrim yok.", cat: "gunluk", note: "Bir konuda hiçbir şey bilmediğinde.", ex: "Wo der Ordner ist? Keinen blassen Schimmer." },
  { de: "Ich bin ins Fettnäpfchen getreten.", tr: "Pot kırdım.", cat: "gunluk", note: "Yanlışlıkla uygunsuz bir şey söylediğinde.", ex: "Ich habe nach ihrem Mann gefragt, dabei sind sie geschieden. Da bin ich voll ins Fettnäpfchen getreten." },
  { de: "Da bin ich überfragt.", tr: "Orası benim bilgimi aşar.", cat: "is", note: "„Weiß ich nicht“ yerine kibar ve profesyonel. Ardından ekle: „Ich frage gerne nach.“", ex: "Wann die Visite kommt? Da bin ich überfragt, aber ich frage gerne nach." },
  { de: "Das geht mir auf den Keks.", tr: "Sinirime dokunuyor.", cat: "gunluk", note: "Bir şey seni sürekli rahatsız ediyorsa.", ex: "Das ständige Piepen geht mir echt auf den Keks." },
  { de: "Ich habe den Faden verloren.", tr: "Lafın ucunu kaçırdım.", cat: "is", note: "Konuşurken biri araya girince. Ardından sor: „Wo waren wir stehen geblieben?“", ex: "Entschuldigung, ich habe den Faden verloren. Wo waren wir stehen geblieben?" },
  { de: "Das ist nur ein Katzensprung.", tr: "Taş atsan yetişir.", cat: "gunluk", note: "Bir yer çok yakınsa.", ex: "Die Apotheke? Das ist nur ein Katzensprung von hier." },
  { de: "Das ist nicht mein Bier.", tr: "O benim sorunum değil.", cat: "gunluk", note: "Samimi ortamda. İş yerinde dikkatli kullan.", ex: "Wie die anderen das machen, ist nicht mein Bier." },
  { de: "Red nicht um den heißen Brei herum!", tr: "Lafı dolandırma!", cat: "gunluk", note: "Birinden konuya doğrudan girmesini istediğinde.", ex: "Red nicht um den heißen Brei herum! Was ist los?" },
  { de: "Das ist mir Wurst.", tr: "Bana göre hava hoş.", cat: "gunluk", note: "Bir şey senin için fark etmiyorsa. Samimi.", ex: "Ob wir um sieben oder um acht essen, ist mir Wurst." },
  { de: "Ich bin ein Morgenmuffel.", tr: "Sabahları huysuzumdur.", cat: "gunluk", note: "Sabahları zor uyanan, keyifsiz olan kişi için.", ex: "Sprich mich vor dem ersten Kaffee nicht an. Ich bin ein Morgenmuffel." },
  { de: "Das bringt mich auf die Palme.", tr: "Beni çileden çıkarıyor.", cat: "gunluk", note: "„Auf den Keks gehen“den daha güçlü bir öfke.", ex: "Wenn jemand im Dienst ständig zu spät kommt, bringt mich das auf die Palme." },
  { de: "Gib dir einen Ruck!", tr: "Bir cesaret et!", cat: "gunluk", note: "Birini kararsızlığını aşmaya teşvik ederken.", ex: "Gib dir einen Ruck und frag die Stationsleitung einfach." },
  { de: "Schwein haben", tr: "Şansı yaver gitmek", cat: "gunluk", note: "Beklenmedik bir şans için.", ex: "Ich habe den letzten Bus noch erwischt. Da hatte ich Schwein!" },
  { de: "die Suppe auslöffeln", tr: "Ettiğini çekmek", cat: "gunluk", note: "Kendi hatanın sonucuna katlanmak.", ex: "Du hast den Fehler gemacht, jetzt musst du die Suppe auch auslöffeln." },
  { de: "etwas im Auge behalten", tr: "Bir şeyi sürekli takip etmek", cat: "is", note: "Übergabe'de çok kullanılır.", ex: "Bitte den Blutzucker im Auge behalten." },
  { de: "Bescheid sagen", tr: "Haber vermek", cat: "is", note: "Kime? Dativ: dem Arzt, der Kollegin, Ihnen.", ex: "Wenn Sie Schmerzen haben, sagen Sie bitte Bescheid." },
  /* sağlık: vücut ve hastalıkla kurulan deyimler */
  { de: "Hals- und Beinbruch!", tr: "Bol şans!", cat: "saglik", note: "Kelimesi kelimesine „boyun ve bacak kırığı“. Sınavdan veya zor bir işten önce iyi dilek olarak söylenir.", ex: "Morgen ist deine Fachsprachprüfung? Hals- und Beinbruch!" },
  { de: "jemandem auf den Zahn fühlen", tr: "Birinin ağzını aramak", cat: "saglik", note: "Birinin ne bildiğini veya ne düşündüğünü sorularla yoklamak.", ex: "Bei der Visite hat der Oberarzt dem neuen Assistenzarzt ordentlich auf den Zahn gefühlt." },
  { de: "etwas auf Herz und Nieren prüfen", tr: "Enine boyuna incelemek", cat: "saglik", note: "Bir şeyi çok dikkatli ve her yönüyle kontrol etmek.", ex: "Bevor wir das neue Gerät benutzen, wird es auf Herz und Nieren geprüft." },
  { de: "Mir fällt ein Stein vom Herzen.", tr: "İçim rahatladı.", cat: "saglik", note: "Büyük bir endişe ortadan kalktığında.", ex: "Die Operation ist gut verlaufen. Mir fällt ein Stein vom Herzen." },
  { de: "einen Kloß im Hals haben", tr: "Boğazı düğümlenmek", cat: "saglik", note: "Duygulanıp konuşamayacak hale geldiğinde.", ex: "Als sich die Patientin verabschiedet hat, hatte ich einen Kloß im Hals." },
  { de: "Das geht mir an die Nieren.", tr: "Bu bana çok dokunuyor.", cat: "saglik", note: "Bir olay seni derinden üzdüğünde.", ex: "Der Tod des jungen Patienten ist mir sehr an die Nieren gegangen." },
  { de: "wieder auf den Beinen sein", tr: "Ayağa kalkmak, iyileşmek", cat: "saglik", note: "Bir hastalıktan sonra yeniden sağlıklı olmak.", ex: "Nach der Grippe ist sie zum Glück wieder auf den Beinen." },
  { de: "sich die Beine in den Bauch stehen", tr: "Beklemekten bacaklarına kara sular inmek", cat: "saglik", note: "Ayakta çok uzun süre beklemek.", ex: "In der Notaufnahme haben wir uns drei Stunden die Beine in den Bauch gestanden." },
  { de: "einen Frosch im Hals haben", tr: "Sesi kısılmak, boğazına bir şey takılmak", cat: "saglik", note: "Ses boğuklaştığında, konuşmaya başlamadan önce özür dilerken.", ex: "Entschuldigung, ich habe einen Frosch im Hals." },
  { de: "Das geht unter die Haut.", tr: "İnsanın içine işliyor.", cat: "saglik", note: "Bir hikâye veya olay insanı çok etkilediğinde.", ex: "Die Geschichte der Patientin ging allen auf der Station unter die Haut." },
  { de: "die Nase voll haben", tr: "Gına gelmek", cat: "saglik", note: "Bir şeyden bıktığında. Samimi.", ex: "Von den vielen Überstunden habe ich langsam die Nase voll." },
  { de: "Ihm ist eine Laus über die Leber gelaufen.", tr: "Keyfi kaçık, tersinden kalkmış.", cat: "saglik", note: "Birinin neden huysuz olduğunu merak ederken.", ex: "Was ist denn mit dem Chef los? Ist ihm eine Laus über die Leber gelaufen?" },
  { de: "Das hat Hand und Fuß.", tr: "Bu sağlam, mantıklı.", cat: "saglik", note: "İyi düşünülmüş bir plan veya fikir için.", ex: "Dein Pflegeplan hat Hand und Fuß." },
  { de: "auf dem Zahnfleisch gehen", tr: "Takati kalmamak", cat: "saglik", note: "Uzun süre ağır çalıştıktan sonra çok yorgun olmak.", ex: "Nach sieben Nachtdiensten gehe ich auf dem Zahnfleisch." },
  { de: "sich etwas zu Herzen nehmen", tr: "Bir şeyi dert edinmek", cat: "saglik", note: "Bir eleştiriyi veya sözü kafaya takmak.", ex: "Nimm dir die Kritik nicht so zu Herzen." }
];

/* ---------- Sağlık terimleri: area medizin | pflege | klinik ---------- */
MDM.PFLEGE = [
  { area: "medizin", art: "die", w: "Anamnese", tr: "hasta öyküsü, anamnez", ex: "Zuerst erheben wir die Anamnese." },
  { area: "medizin", art: "die", w: "Untersuchung", tr: "muayene", ex: "Für die Untersuchung machen Sie bitte den Oberkörper frei." },
  { area: "medizin", art: "die", w: "Diagnose", tr: "tanı", ex: "Die Diagnose ist noch nicht gesichert." },
  { area: "medizin", art: "der", w: "Befund", tr: "bulgu, tetkik sonucu", ex: "Der Befund vom Labor ist da." },
  { area: "medizin", art: "die", w: "Blutabnahme", tr: "kan alma", ex: "Die Blutabnahme ist morgen früh, bitte nüchtern bleiben." },
  { area: "medizin", art: "der", w: "Blutdruck", tr: "tansiyon", ex: "Ich messe jetzt Ihren Blutdruck." },
  { area: "medizin", art: "der", w: "Puls", tr: "nabız", ex: "Der Puls ist etwas erhöht." },
  { area: "medizin", art: "der", w: "Blutzucker", tr: "kan şekeri", ex: "Der Blutzucker liegt bei 180 mg/dl." },
  { area: "medizin", art: "das", w: "Fieber", tr: "ateş", ex: "Die Patientin hat seit gestern Fieber." },
  { area: "medizin", art: "pl", w: "Schmerzen", tr: "ağrı", ex: "Haben Sie Schmerzen? Wo genau?" },
  { area: "medizin", art: "das", w: "Medikament", tr: "ilaç", ex: "Bitte nehmen Sie das Medikament nach dem Essen." },
  { area: "medizin", art: "die", w: "Nebenwirkung", tr: "yan etki", ex: "Welche Nebenwirkungen kann das Medikament haben?" },
  { area: "pflege", art: "die", w: "Übergabe", tr: "hasta devri, nöbet devri", ex: "Bei der Übergabe besprechen wir alle Patienten." },
  { area: "pflege", art: "pl", w: "Vitalzeichen", tr: "yaşamsal bulgular", ex: "Die Vitalzeichen sind stabil." },
  { area: "pflege", art: "der", w: "Verbandswechsel", tr: "pansuman", ex: "Der Verbandswechsel ist für heute Nachmittag geplant." },
  { area: "pflege", art: "die", w: "Infusion", tr: "serum, infüzyon", ex: "Die Infusion läuft noch eine Stunde." },
  { area: "pflege", art: "die", w: "Lagerung", tr: "pozisyon verme", ex: "Bitte alle zwei Stunden die Lagerung wechseln." },
  { area: "pflege", art: "der", w: "Dekubitus", tr: "bası yarası", ex: "Durch regelmäßige Lagerung beugen wir einem Dekubitus vor." },
  { area: "pflege", art: "die", w: "Körperpflege", tr: "vücut bakımı", ex: "Der Patient braucht Hilfe bei der Körperpflege." },
  { area: "pflege", art: "die", w: "Pflegedokumentation", tr: "bakım dokümantasyonu", ex: "Alles muss in der Pflegedokumentation stehen." },
  { area: "klinik", art: "die", w: "Notaufnahme", tr: "acil servis", ex: "Der Patient wurde über die Notaufnahme aufgenommen." },
  { area: "klinik", art: "die", w: "Visite", tr: "vizit", ex: "Die Visite ist heute um zehn Uhr." },
  { area: "klinik", art: "die", w: "Stationsleitung", tr: "servis sorumlusu", ex: "Ich sage der Stationsleitung kurz Bescheid." },
  { area: "klinik", art: "der", w: "Facharzt", tr: "uzman hekim", ex: "Der Facharzt kommt am Nachmittag." },
  { area: "klinik", art: "die", w: "Überweisung", tr: "sevk", ex: "Sie brauchen eine Überweisung zum Facharzt." },
  { area: "klinik", art: "das", w: "Rezept", tr: "reçete", ex: "Ich stelle Ihnen ein Rezept aus." },
  { area: "klinik", art: "die", w: "Arztpraxis", tr: "muayenehane", ex: "Die Arztpraxis ist mittwochnachmittags geschlossen." },
  { area: "klinik", art: "der", w: "Dienstplan", tr: "nöbet çizelgesi", ex: "Hast du schon den Dienstplan für Dezember gesehen?" },
  { area: "klinik", art: "die", w: "Nachtschicht", tr: "gece vardiyası", ex: "Diese Woche habe ich drei Nachtschichten." }
];

/* ---------- Instagram paylaşımları (yayınlanmış postlar) ---------- */
MDM.POSTS = [
  { img: "posts/uebergabe.jpg", tag: "Im Dienst", title: "Die Übergabe: 3 hazır cümle", date: "2026-11-26",
    lines: [["Herr Schmidt hatte eine ruhige Nacht.", "Schmidt Bey'in gecesi sakin geçti."], ["Die Vitalzeichen sind stabil.", "Yaşamsal bulgular stabil."], ["Bitte den Blutzucker im Auge behalten.", "Lütfen kan şekerini takip edin."]],
    tip: "etwas im Auge behalten = bir şeyi gözden kaçırmamak, sürekli takip etmek." },
  { img: "posts/tomaten.jpg", tag: "Redewendung", title: "Ich habe Tomaten auf den Augen.", date: "2026-11-26",
    lines: [["Ich hatte wohl Tomaten auf den Augen.", "Herhalde gözüm hiçbir şey görmüyordu."], ["Hast du Tomaten auf den Augen?", "Gözün görmüyor mu?"]],
    tip: "Kendin için söylersen komik ve samimi. Başkasına sorarsan kaba kaçabilir: hastaya veya şefe söyleme." },
  { img: "posts/ueberfragt.jpg", tag: "Im Dienst", title: "Da bin ich überfragt.", date: "2026-11-26",
    lines: [["Da bin ich überfragt.", "Orası benim bilgimi aşar."], ["Ich frage gerne nach.", "Hemen sorayım."]],
    tip: "Mesaide cevabını bilmediğin bir soru gelince „Weiß ich nicht“ yerine bunu söyle: kibar ve profesyonel." },
  { img: "posts/fettnaepfchen.jpg", tag: "Redewendung", title: "Ich bin ins Fettnäpfchen getreten.", date: "2026-11-26",
    lines: [["Ich bin ins Fettnäpfchen getreten.", "Pot kırdım."]],
    tip: "Yanlış yerde yanlış cümle kurduğunda Almanların söylediği kalıp." },
  { img: "posts/bescheid-sagen.jpg", tag: "Im Dienst", title: "Bescheid sagen", date: "2026-11-25",
    lines: [["Ich sage der Stationsleitung kurz Bescheid.", "Sorumlu hemşireye hemen haber veririm."], ["Wenn Sie Schmerzen haben, sagen Sie bitte Bescheid.", "Ağrınız olursa lütfen haber verin."]],
    tip: "Kime haber veriyorsun? Dativ: dem Arzt, der Kollegin, Ihnen." },
  { img: "posts/fix-und-fertig.jpg", tag: "Redewendung", title: "Ich bin fix und fertig.", date: "2026-11-25",
    lines: [["Ich bin fertig.", "İşim bitti / Hazırım."], ["Ich bin fix und fertig.", "Tamamen tükendim."]],
    tip: "İkisini karıştırma, anlam tamamen değişir." }
];

/* ---------- Resmî ücretsiz örnek sınavlar (yalnızca link; dosyalar kurumların sitesinde) ---------- */
MDM.OFFICIAL = {
  A1: [
    { org: "Goethe-Institut", name: "Goethe-Zertifikat A1: Start Deutsch 1, Übungssatz", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz02.pdf", kind: "PDF" },
    { org: "ÖSD", name: "ÖSD Zertifikat A1: Modellsatz ve ses dosyaları", url: "https://osd.at/downloads/", kind: "İndirme sayfası" },
    { org: "Deutsche Welle", name: "Learn German: A1'den itibaren ücretsiz kurs", url: "https://learngerman.dw.com/de/overview", kind: "Web" }
  ],
  A2: [
    { org: "Goethe-Institut", name: "Goethe-Zertifikat A2: Modellsatz Erwachsene", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf", kind: "PDF" },
    { org: "ÖSD", name: "ÖSD Zertifikat A2: Modellsatz komplett", url: "https://osd.at/wp-content/uploads/2023/07/ZA2-Osterreich-Modellsatz-komplett.pdf", kind: "PDF" },
    { org: "Deutsche Welle", name: "Learn German: A2 kursları", url: "https://learngerman.dw.com/de/overview", kind: "Web" }
  ],
  B1: [
    { org: "Goethe-Institut", name: "Goethe-Zertifikat B1: Übungssatz Erwachsene", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf", kind: "PDF" },
    { org: "telc", name: "telc: ücretsiz indirmeler (A1–C1)", url: "https://www.telc.net/en/teaching-materials/free-downloads/", kind: "İndirme sayfası" },
    { org: "ÖSD", name: "ÖSD Zertifikat B1: Modellsatz", url: "https://osd.at/downloads/", kind: "İndirme sayfası" }
  ],
  B2: [
    { org: "Goethe-Institut", name: "Goethe-Zertifikat B2: Modellsatz Erwachsene", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B2/b2_modellsatz_erwachsene.pdf", kind: "PDF" },
    { org: "telc", name: "telc Deutsch B1·B2 Pflege: Übungstest 1 (hemşirelik)", url: "https://shop.telc.net/de_DE/mock-examination-1-telc-deutsch-b1-b2-pflege.html", kind: "Ücretsiz indirme" },
    { org: "ÖSD", name: "ÖSD Zertifikat B2: Modellsatz", url: "https://osd.at/wp-content/uploads/2026/08/ZB2-Modellsatz-Homepage-LV.pdf", kind: "PDF" }
  ]
};

/* ---------- Sınav hazırlığı: özgün alıştırmalar ----------
   skill: lesen | hoeren | schreiben | sprechen
   q: [soru, [seçenekler], doğru index, Türkçe açıklama]  (lesen, hoeren)
   hoeren: text tarayıcının Almanca sesiyle okunur (speechSynthesis) */
MDM.EXAM = [
  /* ===== A1 ===== */
  { lvl: "A1", skill: "lesen", min: 8, title: "Muayenehane kapısındaki tabela", topic: "Sağlık",
    text: "Praxis Dr. Keller – Allgemeinmedizin\n\nSprechzeiten:\nMontag bis Freitag 8 bis 12 Uhr\nDienstag und Donnerstag auch 15 bis 18 Uhr\nMittwochnachmittag geschlossen\n\nBitte bringen Sie Ihre Versichertenkarte mit.\nTermine nur mit Anmeldung: per Telefon oder online.",
    q: [
      ["Ist die Praxis am Mittwochnachmittag offen?", ["Ja, von 15 bis 18 Uhr.", "Nein, sie ist geschlossen.", "Ja, von 8 bis 12 Uhr."], 1, "„Mittwochnachmittag geschlossen“ = Çarşamba öğleden sonra kapalı."],
      ["Was müssen Sie mitbringen?", ["Ihre Versichertenkarte", "Ein Passfoto", "Ihren Reisepass"], 0, "die Versichertenkarte = sağlık sigortası kartı. Muayeneye giderken her zaman yanında olmalı."],
      ["Kann man ohne Termin kommen?", ["Ja, immer.", "Nur am Dienstag.", "Nein, nur mit Anmeldung."], 2, "„Termine nur mit Anmeldung“ = Randevu yalnızca kayıtla (telefonla veya internetten)."]
    ] },
  { lvl: "A1", skill: "lesen", min: 6, title: "Anna'dan kısa mesaj", topic: "Günlük",
    text: "Hallo Murat,\nich bin krank und kann heute nicht zum Deutschkurs kommen. Ich habe Fieber und Kopfschmerzen. Kannst du mir bitte die Hausaufgaben schicken?\nDanke!\nAnna",
    q: [
      ["Warum kommt Anna nicht zum Kurs?", ["Sie arbeitet.", "Sie ist krank.", "Sie hat Urlaub."], 1, "„Ich bin krank“ = Hastayım."],
      ["Was hat Anna?", ["Fieber und Kopfschmerzen", "Bauchschmerzen", "Husten und Schnupfen"], 0, "das Fieber = ateş, die Kopfschmerzen = baş ağrısı."],
      ["Was soll Murat machen?", ["Anna anrufen", "Zum Arzt gehen", "Die Hausaufgaben schicken"], 2, "„Kannst du mir die Hausaufgaben schicken?“ = Bana ödevleri gönderebilir misin?"]
    ] },
  { lvl: "A1", skill: "hoeren", min: 5, title: "Muayenehanenin resepsiyonunda", topic: "Sağlık",
    text: "Guten Tag, mein Name ist Yılmaz. Ich habe um zehn Uhr einen Termin. – Guten Tag, Frau Yılmaz. Haben Sie Ihre Versichertenkarte dabei? – Ja, hier bitte. – Danke. Nehmen Sie bitte noch kurz im Wartezimmer Platz.",
    q: [
      ["Wann ist der Termin?", ["Um zwei Uhr", "Um zehn Uhr", "Um zwölf Uhr"], 1, "„um zehn Uhr“ = saat onda. zwei = iki, zwölf = on iki: sesleri benzer, dikkat!"],
      ["Wo soll Frau Yılmaz warten?", ["Im Wartezimmer", "Am Empfang", "Vor der Praxis"], 0, "„Nehmen Sie im Wartezimmer Platz“ = Bekleme salonunda oturun."]
    ] },
  { lvl: "A1", skill: "hoeren", min: 4, title: "Süpermarket anonsu", topic: "Günlük",
    text: "Liebe Kundinnen und Kunden, heute sind alle Äpfel im Angebot: Ein Kilo kostet nur 1,99 Euro. Unser Markt schließt heute um 20 Uhr.",
    q: [
      ["Was ist heute im Angebot?", ["Bananen", "Brot", "Äpfel"], 2, "„im Angebot“ = indirimde."],
      ["Wann schließt der Markt heute?", ["Um 18 Uhr", "Um 20 Uhr", "Um 22 Uhr"], 1, "„schließt um 20 Uhr“ = saat 20'de kapanıyor."]
    ] },
  { lvl: "A1", skill: "schreiben", min: 10, title: "Hastalık mesajı yaz", topic: "İş",
    task: "Sie sind krank und können morgen nicht zur Arbeit kommen. Schreiben Sie Ihrer Chefin, Frau Becker, eine kurze Nachricht (ca. 30 Wörter):\n• Warum schreiben Sie?\n• Was haben Sie?\n• Wann kommen Sie wieder?",
    tips: ["Hitap: „Liebe Frau Becker,“ (kadın) / „Lieber Herr Becker,“ (erkek).", "Her madde için bir veya iki cümle yaz; üç maddenin hepsi metinde olmalı.", "Kapanış: „Viele Grüße,“ ve adın."],
    model: "Liebe Frau Becker,\nleider bin ich krank. Ich habe Fieber und Halsschmerzen und gehe heute zum Arzt. Ich kann morgen nicht zur Arbeit kommen. Am Montag komme ich wieder.\nViele Grüße\nAyşe Demir" },
  { lvl: "A1", skill: "sprechen", min: 5, title: "Kendini tanıt", topic: "Günlük",
    task: "Stellen Sie sich vor: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby.",
    phrases: [["Ich heiße …", "Adım …"], ["Ich bin … Jahre alt.", "… yaşındayım."], ["Ich komme aus der Türkei.", "Türkiye'denim."], ["Ich wohne in …", "…'da/de oturuyorum."], ["Ich spreche Türkisch und ein bisschen Deutsch.", "Türkçe ve biraz Almanca konuşuyorum."], ["Ich bin … von Beruf.", "Mesleğim …"], ["In meiner Freizeit … ich gern …", "Boş zamanımda … severim."]],
    model: "Ich heiße Mehmet. Ich bin 29 Jahre alt und komme aus der Türkei. Ich wohne jetzt in Dortmund. Ich spreche Türkisch, Englisch und ein bisschen Deutsch. Ich bin Krankenpfleger von Beruf. In meiner Freizeit spiele ich gern Fußball." },

  /* ===== A2 ===== */
  { lvl: "A2", skill: "lesen", min: 10, title: "Apartman duyurusu: su kesintisi", topic: "Günlük",
    text: "Liebe Mieterinnen und Mieter,\n\nam Donnerstag, den 12. März, wird zwischen 9 und 13 Uhr das Wasser abgestellt, weil die Leitungen repariert werden. Bitte füllen Sie vorher etwas Wasser ab.\n\nBei Fragen hilft Ihnen gern unser Hausmeister, Herr Wolf. Seine Telefonnummer finden Sie im Treppenhaus.\n\nIhre Hausverwaltung",
    q: [
      ["Warum gibt es am Donnerstag kein Wasser?", ["Das Wasser ist zu teuer.", "Die Leitungen werden repariert.", "Der Hausmeister hat Urlaub."], 1, "„weil die Leitungen repariert werden“ = çünkü borular tamir ediliyor (edilgen yapı: werden + Partizip II)."],
      ["Wie lange gibt es kein Wasser?", ["Etwa zwei Stunden", "Etwa vier Stunden", "Den ganzen Tag"], 1, "9 ile 13 arası = dört saat."],
      ["Wer hilft bei Fragen?", ["Die Nachbarn", "Die Stadt", "Der Hausmeister"], 2, "der Hausmeister = apartman görevlisi, kapıcı."]
    ] },
  { lvl: "A2", skill: "lesen", min: 8, title: "E-posta: randevuyu ertelemek", topic: "İş",
    text: "Sehr geehrte Frau Schulz,\n\nleider kann ich am Freitag nicht zu meinem Termin um 9:30 Uhr kommen, weil ich an diesem Tag Frühdienst habe. Ist es möglich, den Termin auf nächste Woche zu verschieben? Am besten passt es mir am Dienstag oder Mittwoch am Nachmittag.\n\nMit freundlichen Grüßen\nKemal Arslan",
    q: [
      ["Warum kann Herr Arslan am Freitag nicht kommen?", ["Er hat Frühdienst.", "Er ist krank.", "Er macht Urlaub."], 0, "der Frühdienst = sabah vardiyası. Spätdienst = akşam, Nachtdienst = gece vardiyası."],
      ["Was möchte Herr Arslan?", ["Den Termin absagen", "Den Termin verschieben", "Früher kommen"], 1, "verschieben = ertelemek. absagen = iptal etmek."],
      ["Wann hat Herr Arslan Zeit?", ["Montagvormittag", "Freitag um 9:30 Uhr", "Dienstag- oder Mittwochnachmittag"], 2, "„Am besten passt es mir am Dienstag oder Mittwoch am Nachmittag.“"]
    ] },
  { lvl: "A2", skill: "hoeren", min: 5, title: "Eczaneden telesekreter mesajı", topic: "Sağlık",
    text: "Hallo Frau Kaya, hier ist die Rosen-Apotheke. Ihr Medikament ist jetzt da. Sie können es ab morgen um acht Uhr abholen. Bitte bringen Sie Ihr Rezept mit. Wir haben bis 18 Uhr geöffnet. Auf Wiederhören!",
    q: [
      ["Was ist in der Apotheke angekommen?", ["Ein Rezept", "Das Medikament", "Eine Rechnung"], 1, "„Ihr Medikament ist jetzt da“ = İlacınız geldi."],
      ["Ab wann kann Frau Kaya es abholen?", ["Heute um 18 Uhr", "Morgen ab acht Uhr", "Übermorgen"], 1, "„ab morgen um acht Uhr“ = yarın saat sekizden itibaren."],
      ["Was soll sie mitbringen?", ["Ihr Rezept", "Ihren Ausweis", "Bargeld"], 0, "das Rezept = reçete."]
    ] },
  { lvl: "A2", skill: "hoeren", min: 4, title: "Tren istasyonu anonsu", topic: "Günlük",
    text: "Achtung an Gleis 4: Der Regionalexpress nach Essen hat heute etwa 15 Minuten Verspätung. Grund ist eine Störung am Signal. Wir bitten um Entschuldigung.",
    q: [
      ["Wohin fährt der Zug?", ["Nach Köln", "Nach Essen", "Nach Dortmund"], 1, "„nach Essen“: şehir adlarıyla yön için „nach“ kullanılır."],
      ["Wie viel Verspätung hat der Zug?", ["5 Minuten", "50 Minuten", "15 Minuten"], 2, "fünfzehn (15) ve fünfzig (50) karıştırılır: -zehn / -zig."],
      ["Warum hat der Zug Verspätung?", ["Wegen des Wetters", "Wegen einer Störung am Signal", "Wegen eines Unfalls"], 1, "die Störung = arıza."]
    ] },
  { lvl: "A2", skill: "schreiben", min: 15, title: "Daveti kibarca reddet", topic: "Günlük",
    task: "Ihre Freundin Julia hat Sie zu ihrem Geburtstag am Samstag eingeladen. Sie können nicht kommen. Schreiben Sie eine E-Mail (ca. 40 Wörter):\n• Bedanken Sie sich für die Einladung.\n• Sagen Sie, warum Sie nicht kommen können.\n• Machen Sie einen Vorschlag für ein Treffen.",
    tips: ["Teşekkür: „Vielen Dank für deine Einladung!“", "Sebep için „weil“ kullan, fiil sona gider: „…, weil ich Spätdienst habe.“", "Öneri: „Wollen wir uns … treffen?“ veya „Hast du am … Zeit?“"],
    model: "Liebe Julia,\nvielen Dank für deine Einladung! Leider kann ich am Samstag nicht kommen, weil ich Spätdienst im Krankenhaus habe. Das tut mir sehr leid. Wollen wir uns nächste Woche zum Kaffee treffen? Hast du am Mittwoch Zeit?\nLiebe Grüße\nElif" },
  { lvl: "A2", skill: "sprechen", min: 6, title: "Birlikte bir şey planla", topic: "İş",
    task: "Eine Kollegin geht in Rente. Sie und Ihr Kollege wollen ein Geschenk kaufen. Planen Sie zusammen: Was kaufen Sie? Wie viel Geld? Wer kauft es? Wann geben Sie es ihr?",
    phrases: [["Wie wäre es mit …?", "… nasıl olur?"], ["Ich schlage vor, dass wir …", "… önerisinde bulunuyorum."], ["Das ist eine gute Idee.", "Bu iyi bir fikir."], ["Das ist leider zu teuer.", "Bu maalesef çok pahalı."], ["Wer kümmert sich um …?", "… ile kim ilgilenecek?"], ["Dann machen wir es so.", "O zaman böyle yapalım."]],
    model: "Wie wäre es mit einem Blumenstrauß und einem Gutschein? – Gute Idee. Wie viel Geld sammeln wir? – Ich schlage vor, dass jeder zehn Euro gibt. – Einverstanden. Wer kauft das Geschenk? – Ich gehe am Donnerstag in die Stadt. Dann geben wir es ihr am Freitag nach der Übergabe. – Dann machen wir es so." },

  /* ===== B1 ===== */
  { lvl: "B1", skill: "lesen", min: 12, title: "Yurt dışından gelen bakım personeli", topic: "Sağlık",
    text: "Immer mehr Krankenhäuser in Deutschland stellen Pflegekräfte aus dem Ausland ein. Viele von ihnen haben in ihrer Heimat studiert und bringen viel Erfahrung mit. Bevor sie in Deutschland als Pflegefachkraft arbeiten dürfen, muss ihr Berufsabschluss anerkannt werden. Außerdem brauchen sie meist ein Sprachzertifikat auf dem Niveau B2.\n\nFür viele ist die Sprache die größte Herausforderung: Im Stationsalltag wird schnell gesprochen, und die Kolleginnen und Kollegen benutzen oft Abkürzungen und Umgangssprache. Einige Kliniken bieten deshalb Sprachkurse während der Arbeitszeit an. Wer neu ist, bekommt in vielen Häusern eine Mentorin oder einen Mentor, die oder der bei Fragen hilft.",
    q: [
      ["Ausländische Pflegekräfte dürfen sofort als Fachkraft arbeiten.", ["Richtig", "Falsch"], 1, "Önce diplomanın tanınması gerekir: „muss ihr Berufsabschluss anerkannt werden“."],
      ["Viele finden die Sprache auf der Station besonders schwierig.", ["Richtig", "Falsch"], 0, "„die größte Herausforderung“ = en büyük zorluk."],
      ["Alle Kliniken bieten Sprachkurse während der Arbeitszeit an.", ["Richtig", "Falsch"], 1, "Metinde „einige Kliniken“ yazıyor: bazı klinikler, hepsi değil. Sınavda „alle / immer / nie“ kelimelerine dikkat."],
      ["Neue Mitarbeitende bekommen oft Hilfe von einer Mentorin oder einem Mentor.", ["Richtig", "Falsch"], 0, "„in vielen Häusern“ = birçok hastanede."]
    ] },
  { lvl: "B1", skill: "lesen", min: 8, title: "Sprachbausteine: bağlaçlar", topic: "Dil yapıları",
    text: "Doğru bağlacı seç. Her cümlenin altında, kelime sırasının neden öyle olduğu Türkçe açıklanıyor.",
    q: [
      ["Ich schreibe Ihnen, ___ ich eine Frage zu meinem Kurs habe.", ["weil", "denn", "deshalb"], 0, "weil yan cümle kurar, çekimli fiil sona gider: „…, weil ich eine Frage habe.“ denn ile sıra değişmezdi: „denn ich habe eine Frage“."],
      ["Ich arbeite im Schichtdienst, ___ kann ich nicht immer pünktlich kommen.", ["weil", "deshalb", "obwohl"], 1, "deshalb'dan sonra fiil hemen gelir (devrik): „deshalb kann ich …“."],
      ["___ ich viel lerne, habe ich noch Probleme beim Hören.", ["Weil", "Damit", "Obwohl"], 2, "obwohl = -e rağmen. Çok çalışıyorum ama hâlâ zorlanıyorum: zıtlık var."],
      ["Können Sie mir sagen, ___ es auch einen Abendkurs gibt?", ["dass", "ob", "wenn"], 1, "Evet/hayır sorusunu dolaylı sorarken „ob“ kullanılır: Gibt es …? → …, ob es … gibt."]
    ] },
  { lvl: "B1", skill: "hoeren", min: 6, title: "Sabah devri (Übergabe)", topic: "Sağlık",
    text: "Guten Morgen zusammen. Zimmer 12, Herr Schmidt: Er hatte eine ruhige Nacht. Die Vitalzeichen sind stabil, aber bitte den Blutzucker im Auge behalten, er lag heute früh bei 210. Der Verbandswechsel am rechten Bein ist für heute Vormittag geplant. Zimmer 14, Frau Öztürk: Sie hatte nachts starke Schmerzen und hat um drei Uhr ein Schmerzmittel bekommen. Bitte fragt sie nach dem Frühstück noch einmal nach den Schmerzen.",
    q: [
      ["Wie war die Nacht von Herrn Schmidt?", ["Unruhig", "Ruhig", "Er hatte Fieber."], 1, "„eine ruhige Nacht“ = sakin bir gece. Postumuzdaki ilk Übergabe cümlesi."],
      ["Worauf soll man bei Herrn Schmidt achten?", ["Auf den Blutdruck", "Auf die Temperatur", "Auf den Blutzucker"], 2, "„den Blutzucker im Auge behalten“ = kan şekerini takip etmek."],
      ["Was hat Frau Öztürk um drei Uhr bekommen?", ["Ein Schmerzmittel", "Eine Infusion", "Einen Tee"], 0, "das Schmerzmittel = ağrı kesici."],
      ["Was ist heute Vormittag geplant?", ["Die Visite bei Frau Öztürk", "Der Verbandswechsel bei Herrn Schmidt", "Eine Blutabnahme"], 1, "der Verbandswechsel = pansuman."]
    ] },
  { lvl: "B1", skill: "hoeren", min: 5, title: "Belediye (Bürgeramt) telefon anonsu", topic: "Günlük",
    text: "Herzlich willkommen beim Bürgeramt. Termine für Personalausweise und Reisepässe vereinbaren Sie bitte online. Wenn Sie Ihre neue Wohnung anmelden möchten, bringen Sie bitte die Wohnungsgeberbestätigung und Ihren Ausweis mit. Wenn Sie einen Termin absagen möchten, drücken Sie bitte die Eins.",
    q: [
      ["Wie bekommt man einen Termin für einen Reisepass?", ["Online", "Nur persönlich", "Per Brief"], 0, "„vereinbaren Sie bitte online“ = randevuyu internetten alın."],
      ["Was braucht man für die Anmeldung der Wohnung?", ["Den Mietvertrag und ein Foto", "Die Wohnungsgeberbestätigung und den Ausweis", "Nur den Reisepass"], 1, "die Wohnungsgeberbestätigung = ev sahibinin verdiği taşınma belgesi; Anmeldung için şart."],
      ["Was macht man, wenn man einen Termin absagen will?", ["Man drückt die Eins.", "Man schreibt eine E-Mail.", "Man kommt einfach nicht."], 0, "„drücken Sie die Eins“ = bire basın."]
    ] },
  { lvl: "B1", skill: "schreiben", min: 20, title: "Forum yazısı: görüşünü yaz", topic: "İş",
    task: "In einem Forum diskutieren Leute über die Frage: „Sollten Krankenhäuser Sprachkurse während der Arbeitszeit anbieten?“ Schreiben Sie Ihre Meinung (ca. 80 Wörter).",
    tips: ["Görüş bildir: „Meiner Meinung nach …“, „Ich finde es wichtig, dass …“", "İki tarafı göster: „Einerseits … andererseits …“", "Bir örnek veya kendi deneyimini ekle.", "Sonuç cümlesi: „Deshalb …“ veya „Trotzdem lohnt es sich, …“"],
    model: "Meiner Meinung nach sollten Krankenhäuser unbedingt Sprachkurse während der Arbeitszeit anbieten. Viele neue Kolleginnen und Kollegen arbeiten im Schichtdienst und haben abends keine Kraft mehr zum Lernen. Wenn sie im Dienst lernen können, verstehen sie schneller, was auf der Station passiert. Das ist auch für die Sicherheit der Patienten wichtig. Andererseits kostet ein Kurs Zeit, und in dieser Zeit fehlt Personal auf der Station. Trotzdem lohnt es sich, denn gute Kommunikation spart später viel Zeit." },
  { lvl: "B1", skill: "sprechen", min: 8, title: "Bir konu sun: vardiyalı çalışırken sağlıklı yaşam", topic: "Sağlık",
    task: "Präsentieren Sie das Thema „Gesund leben im Schichtdienst“: Ihre Erfahrung, die Situation in Ihrem Heimatland, Vor- und Nachteile, Ihre Meinung.",
    phrases: [["Ich möchte heute über … sprechen.", "Bugün … hakkında konuşmak istiyorum."], ["Zuerst erzähle ich von meiner Erfahrung.", "Önce kendi deneyimimi anlatacağım."], ["In meinem Heimatland ist es so, dass …", "Benim ülkemde durum şöyle: …"], ["Ein Vorteil ist …, ein Nachteil ist …", "Bir avantajı …, bir dezavantajı …"], ["Zum Schluss möchte ich sagen, dass …", "Son olarak şunu söylemek istiyorum: …"], ["Vielen Dank für Ihre Aufmerksamkeit.", "Dinlediğiniz için teşekkürler."]],
    model: "Ich möchte heute über das Thema „Gesund leben im Schichtdienst“ sprechen. Zuerst erzähle ich von meiner Erfahrung: Ich arbeite seit zwei Jahren im Krankenhaus, oft auch nachts. Nach dem Nachtdienst schlafe ich schlecht und esse unregelmäßig. In meinem Heimatland ist es ähnlich, aber die Familie hilft mehr im Alltag. Ein Vorteil vom Schichtdienst ist, dass ich manchmal unter der Woche frei habe. Ein Nachteil ist, dass der Körper keinen festen Rhythmus hat. Zum Schluss möchte ich sagen, dass feste Schlafzeiten und gesundes Essen sehr wichtig sind. Vielen Dank für Ihre Aufmerksamkeit." },

  /* ===== B2 ===== */
  { lvl: "B2", skill: "lesen", min: 15, title: "Video muayene: avantajlar ve sınırlar", topic: "Sağlık",
    text: "Die Videosprechstunde hat sich in Deutschland in den letzten Jahren deutlich verbreitet. Patientinnen und Patienten schätzen vor allem, dass lange Anfahrtswege und Wartezeiten entfallen. Gerade für chronisch Kranke, die regelmäßig Befunde besprechen müssen, kann das eine große Erleichterung sein.\n\nKritikerinnen und Kritiker geben jedoch zu bedenken, dass eine körperliche Untersuchung am Bildschirm nicht möglich ist. Ein Hautausschlag lässt sich vielleicht noch per Kamera beurteilen, Bauchschmerzen dagegen kaum. Hinzu kommt, dass ältere Menschen nicht immer über die nötige Technik verfügen.\n\nÄrzteverbände betonen deshalb, die Videosprechstunde könne den persönlichen Kontakt ergänzen, aber nicht ersetzen. Entscheidend sei, im Einzelfall abzuwägen, welche Form der Behandlung sinnvoll ist.",
    q: [
      ["Was schätzen Patientinnen und Patienten an der Videosprechstunde besonders?", ["Sie ist billiger.", "Anfahrt und Wartezeit fallen weg.", "Die Diagnosen sind genauer."], 1, "„entfallen“ = ortadan kalkmak. Yol ve bekleme süresi yok."],
      ["Welches Problem nennen die Kritiker?", ["Es gibt zu wenige Ärzte.", "Eine körperliche Untersuchung ist nicht möglich.", "Die Termine sind zu kurz."], 1, "„geben zu bedenken“ = dikkat çekmek, itiraz olarak belirtmek."],
      ["Für wen ist die Videosprechstunde besonders hilfreich?", ["Für chronisch Kranke", "Für Kinder", "Für Notfälle"], 0, "„Gerade für chronisch Kranke …“ = özellikle kronik hastalar için."],
      ["Welche Position vertreten die Ärzteverbände?", ["Sie soll den Praxisbesuch ersetzen.", "Sie lehnen sie ganz ab.", "Sie kann den persönlichen Kontakt ergänzen."], 2, "„ergänzen, aber nicht ersetzen“ = tamamlar ama yerini tutmaz. „könne / sei“: dolaylı anlatım (Konjunktiv I)."]
    ] },
  { lvl: "B2", skill: "lesen", min: 10, title: "Sprachbausteine: edatlar ve kalıplar", topic: "Dil yapıları",
    text: "Boşluğa uyan kelimeyi seç. B2 sınavlarında fiil + edat ve isim + fiil kalıpları sık sorulur.",
    q: [
      ["Ich interessiere mich sehr ___ die Arbeit auf der Intensivstation.", ["an", "für", "auf"], 1, "sich interessieren für + Akkusativ. Ama: Interesse haben an + Dativ."],
      ["Die Entscheidung wurde ___ Absprache mit dem Team getroffen.", ["in", "mit", "nach"], 0, "„in Absprache mit“ = … ile istişare ederek. Kalıp olarak öğren."],
      ["Bitte nehmen Sie ___ Kenntnis, dass sich der Dienstplan ändert.", ["in", "auf", "zur"], 2, "„etwas zur Kenntnis nehmen“ = bir şeyi bilgi olarak almak. Resmî yazışmada çok kullanılır."],
      ["Der Patient hat ___ starke Nebenwirkungen geklagt.", ["über", "von", "an"], 0, "klagen über + Akkusativ = … şikâyet etmek."],
      ["___ der hohen Arbeitsbelastung bleibt das Team motiviert.", ["Wegen", "Trotz", "Während"], 1, "trotz + Genitiv = -e rağmen. İş yükü yüksek ama ekip motive: zıtlık."]
    ] },
  { lvl: "B2", skill: "hoeren", min: 6, title: "Bir servis sorumlusuyla röportaj", topic: "Sağlık",
    text: "Wenn neue Kolleginnen und Kollegen aus dem Ausland zu uns kommen, merken wir schnell: Das Fachwissen ist meistens sehr gut, oft besser, als wir erwarten. Schwieriger ist die Kommunikation, vor allem am Telefon, wenn man das Gesicht des anderen nicht sieht. Deshalb üben wir in den ersten Wochen gezielt Telefonate mit Ärzten und Angehörigen. Außerdem achten wir darauf, dass in den ersten drei Monaten niemand allein im Nachtdienst arbeitet. Das gibt Sicherheit, und es passieren deutlich weniger Fehler.",
    q: [
      ["Was ist bei den neuen Kollegen meistens sehr gut?", ["Die Aussprache", "Das Fachwissen", "Die Dokumentation"], 1, "das Fachwissen = mesleki bilgi."],
      ["Was ist laut der Stationsleitung am schwierigsten?", ["Telefonieren", "Die Nachtschicht", "Der Umgang mit Patienten"], 0, "„vor allem am Telefon“ = özellikle telefonda: yüz ifadesi görülmüyor."],
      ["Welche Regel gilt in den ersten drei Monaten?", ["Man arbeitet nur am Wochenende.", "Man arbeitet nicht allein im Nachtdienst.", "Man telefoniert nicht mit Angehörigen."], 1, "„niemand allein im Nachtdienst“ = kimse gece nöbetinde yalnız değil."]
    ] },
  { lvl: "B2", skill: "hoeren", min: 5, title: "Halk eğitim merkezinde konferans duyurusu", topic: "Sağlık",
    text: "Am kommenden Dienstag um 19 Uhr hält die Ärztin Dr. Lena Hoffmann in der Volkshochschule einen Vortrag zum Thema „Schlaf und Schichtarbeit“. Sie erklärt, warum Nachtdienste den Körper belasten und wie man mit festen Ritualen besser schläft. Der Eintritt ist frei, eine Anmeldung ist jedoch erforderlich, da nur 40 Plätze zur Verfügung stehen.",
    q: [
      ["Worum geht es in dem Vortrag?", ["Um gesunde Ernährung", "Um Schlaf und Schichtarbeit", "Um Sport im Alltag"], 1, "der Vortrag = konferans, sunum."],
      ["Was kostet der Eintritt?", ["Nichts", "Zehn Euro", "Das wird nicht gesagt."], 0, "„Der Eintritt ist frei“ = giriş ücretsiz."],
      ["Warum muss man sich anmelden?", ["Weil der Vortrag online ist", "Weil es nur 40 Plätze gibt", "Weil die Ärztin das möchte"], 1, "„da nur 40 Plätze zur Verfügung stehen“: da = çünkü (weil gibi, fiil sonda)."]
    ] },
  { lvl: "B2", skill: "schreiben", min: 30, title: "Resmî şikâyet mektubu", topic: "Resmî yazışma",
    task: "Sie haben an einem zweitägigen Erste-Hilfe-Kurs teilgenommen und waren unzufrieden: Der zweite Tag begann eine Stunde zu spät, und es gab nicht genug Übungspuppen. Schreiben Sie eine Beschwerde an den Veranstalter (ca. 150 Wörter):\n• Grund Ihres Schreibens\n• Beschreibung der Probleme\n• Folgen für Sie\n• Ihre Erwartung",
    tips: ["Resmî giriş: „Sehr geehrte Damen und Herren,“", "Amaç: „hiermit möchte ich mich über … beschweren.“", "Sonuç ve beklenti: „Ich erwarte daher, dass …“ / „Ich bitte Sie, mir … zu erstatten.“", "Kapanış: „Mit freundlichen Grüßen“. Duygusal değil, olgusal yaz."],
    model: "Sehr geehrte Damen und Herren,\n\nhiermit möchte ich mich über den Erste-Hilfe-Kurs beschweren, an dem ich am 14. und 15. Juni teilgenommen habe.\n\nLeider entsprach der Kurs nicht meinen Erwartungen. Am zweiten Tag begann der Unterricht eine Stunde später als angekündigt, ohne dass wir darüber informiert wurden. Außerdem gab es für zwölf Teilnehmende nur zwei Übungspuppen, sodass jeder die Herz-Lungen-Wiederbelebung nur wenige Minuten üben konnte.\n\nDa ich die Bescheinigung für meinen Arbeitgeber benötige, ist es für mich besonders wichtig, die Maßnahmen sicher zu beherrschen. Nach diesem Kurs fühle ich mich jedoch nicht ausreichend vorbereitet.\n\nIch erwarte daher, dass Sie mir einen kostenlosen Übungstermin anbieten oder mir einen Teil der Kursgebühr erstatten. Über eine baldige Antwort würde ich mich freuen.\n\nMit freundlichen Grüßen\nSelin Aydın" },
  { lvl: "B2", skill: "sprechen", min: 10, title: "Tartışma: hemşirelik eğitimi üniversitede mi olmalı?", topic: "Sağlık",
    task: "Diskutieren Sie mit Ihrem Partner: „Sollte die Pflegeausbildung in Deutschland häufiger an Hochschulen stattfinden?“ Nennen Sie Argumente dafür und dagegen, reagieren Sie auf Ihren Partner und versuchen Sie, sich zu einigen.",
    phrases: [["Ich vertrete die Ansicht, dass …", "… görüşündeyim."], ["Ein wichtiges Argument dafür ist …", "Bunun lehine önemli bir argüman …"], ["Da muss ich Ihnen widersprechen.", "Burada size katılmıyorum."], ["Das sehe ich etwas anders, weil …", "Bunu biraz farklı görüyorum, çünkü …"], ["Wie sehen Sie das?", "Siz bunu nasıl görüyorsunuz?"], ["Könnten wir uns darauf einigen, dass …?", "… konusunda uzlaşabilir miyiz?"]],
    model: "Ich vertrete die Ansicht, dass mehr Pflegekräfte an Hochschulen ausgebildet werden sollten. Ein wichtiges Argument dafür ist, dass die Aufgaben in der Pflege immer komplexer werden, zum Beispiel bei der Versorgung chronisch Kranker. In vielen anderen Ländern, auch in der Türkei, ist ein Studium längst üblich. – Das sehe ich etwas anders, weil im Studium oft die Praxis zu kurz kommt. Auf der Station brauchen wir vor allem Menschen, die sicher handeln. – Das stimmt, aber ein Studium kann ja auch viele Praxisphasen haben. Könnten wir uns darauf einigen, dass beide Wege wichtig sind und gut miteinander verbunden werden sollten?" }
];
