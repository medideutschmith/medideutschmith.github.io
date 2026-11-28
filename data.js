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

/* ---------- Ücretsiz PDF'ler: resmî örnek sınavlar (yalnızca link; dosyalar kurumların sitesinde) ----------
   lvl: A1 | A2 | B1 | B2 | saglik   pages: yaklaşık sayfa sayısı, null = bilinmiyor */
MDM.PDFS = [
  { lvl: "A1", org: "Goethe-Institut", name: "Goethe-Zertifikat A1: Start Deutsch 1", what: "Übungssatz, yetişkinler için", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz02.pdf", size: "5,8 MB" },
  { lvl: "A1", org: "Goethe-Institut", name: "Goethe-Zertifikat A1: Fit in Deutsch 1", what: "Übungssatz, 10–16 yaş için", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_fit/fit1_uebungssatz_01.pdf", size: "5,6 MB" },
  { lvl: "A1", org: "telc", name: "telc Deutsch A1 für Zuwanderer", what: "Übungstest 1, çözümler ve ses metinleriyle", url: "https://shop.telc.net/media/catalog/product/file/2/0/20201225_5069-b00-010104_web.pdf", size: "1,6 MB" },
  { lvl: "A2", org: "Goethe-Institut", name: "Goethe-Zertifikat A2", what: "Modellsatz, yetişkinler için", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf", size: "6,1 MB" },
  { lvl: "A2", org: "ÖSD", name: "ÖSD Zertifikat A2", what: "Modellsatz komplett", url: "https://osd.at/wp-content/uploads/2023/07/ZA2-Osterreich-Modellsatz-komplett.pdf", size: "3,2 MB" },
  { lvl: "A2", org: "telc", name: "telc Deutsch A2·B1", what: "Übungstest, dört bölüm", url: "https://www.telc.net/fileadmin/user_upload/Downloads_Verlag/Auf_jeden_Fall/Uebungstests/Auf_jeden_Fall_B1.2_UEbungstest_telc_Deutsch_A2-B1.pdf", size: "1,8 MB" },
  { lvl: "B1", org: "Goethe-Institut", name: "Goethe-Zertifikat B1", what: "Modellsatz, yetişkinler için", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf", size: "0,9 MB" },
  { lvl: "B1", org: "Goethe-Institut", name: "Goethe-Zertifikat B1", what: "Übungssatz, yetişkinler için", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf", size: "2,9 MB" },
  { lvl: "B1", org: "Goethe-Institut", name: "Goethe-Zertifikat B1", what: "Übungssatz, gençler için", url: "https://www.goethe.de/resources/files/pdf343/barrierefrei_zertifikat_b1_jugend-v1.pdf", size: "2,2 MB" },
  { lvl: "B1", org: "telc", name: "telc Deutsch B1: Zertifikat Deutsch", what: "Übungstest 1, çözümleriyle", url: "https://shop.telc.net/media/catalog/product/file/2/0/20231106_5060-b00-010102_web.pdf", size: "3,1 MB" },
  { lvl: "B2", org: "Goethe-Institut", name: "Goethe-Zertifikat B2", what: "Modellsatz, yetişkinler için", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B2/b2_modellsatz_erwachsene.pdf", size: "7,3 MB" },
  { lvl: "B2", org: "Goethe-Institut", name: "Goethe-Zertifikat B2", what: "Modellsatz, gençler için", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B2/b2_modellsatz_jugendliche.pdf", size: "8,0 MB" },
  { lvl: "B2", org: "telc", name: "telc Deutsch B2", what: "Übungstest 1, çözümleriyle", url: "https://shop.telc.net/media/catalog/product/file/2/0/20201223_5023-b00-010201_web.pdf", size: "2,7 MB" },
  { lvl: "B2", org: "ÖSD", name: "ÖSD Zertifikat B2", what: "Modellsatz: okuma ve dinleme", url: "https://osd.at/wp-content/uploads/2026/08/ZB2-Modellsatz-Homepage-LV.pdf", size: "1,4 MB" },
  { lvl: "saglik", org: "telc", name: "telc Deutsch B1·B2 Pflege", what: "Übungstest 1: hemşirelik ve bakım", url: "https://shop.telc.net/media/catalog/product/file/2/0/20210103_5036-b00-010202_web_3.pdf", size: "1,5 MB" },
  { lvl: "saglik", org: "telc", name: "telc Deutsch B2 Medizin Zugangsprüfung", what: "Übungstest 1: tıp eğitimine giriş", url: "https://shop.telc.net/media/catalog/product/file//2/0/20210103_5039-b00-010101_web_1.pdf", size: "1,7 MB" },
  { lvl: "saglik", org: "telc", name: "telc Deutsch B2·C1 Medizin", what: "Hekimler için sınava hazırlık ipuçları", url: "https://www.telc.net/fileadmin/user_upload/pdfs/Handbuch_und_Tipps_fuer_Pruefungsvorbereitung/Deutsch_B2-C1_Medizin_tipps_zur_Pruefungsvorbereitung.pdf", size: "16,8 MB" },
  { lvl: "saglik", org: "ÖSD", name: "ÖSD Zertifikat B2: Pflege und medizinische Berufe", what: "Modellsatz: okuma ve dinleme", url: "https://osd.at/wp-content/uploads/2023/07/ZB2_Pflege_Modellsatz_WEB_13_07_23.pdf", size: "2,2 MB" },
  { lvl: "saglik", org: "ÖSD", name: "ÖSD Zertifikat B2: Pflege und medizinische Berufe", what: "Modellsatz: yazma", url: "https://osd.at/wp-content/uploads/2026/08/ZB2-PMB-Modellsatz-Homepage-SA.pdf", size: "1,5 MB" },
  { lvl: "saglik", org: "ÖSD", name: "ÖSD Zertifikat B2: Pflege und medizinische Berufe", what: "Modellsatz: konuşma", url: "https://osd.at/wp-content/uploads/2026/08/ZB2-PMB-Modellsatz-Homepage-MA.pdf", size: "2,0 MB" }
];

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

/* ---------- Konu anlatımları: kısa ve işe yarar ----------
   rules: [Almanca kalıp, Türkçe açıklama]   ex: [Almanca örnek, Türkçe]   (örnekler sesli dinlenir) */
MDM.LESSONS = [
  /* ===== A1 ===== */
  { lvl: "A1", title: "Artikel: der, die, das", sum: "Almancada her ismin bir artikeli var. Artikel çoğu zaman mantıkla bulunmaz; kelimeyi her zaman artikeliyle birlikte öğren.",
    rules: [["der Arzt, der Puls", "eril (maskulin)"], ["die Ärztin, die Praxis", "dişil (feminin)"], ["das Rezept, das Fieber", "nötr (neutral)"], ["die Ärzte, die Rezepte", "çoğulda artikel her zaman die"]],
    ex: [["Der Arzt kommt gleich.", "Doktor birazdan geliyor."], ["Die Praxis ist heute geschlossen.", "Muayenehane bugün kapalı."], ["Das Rezept liegt auf dem Tisch.", "Reçete masanın üstünde."], ["Die Patienten warten schon.", "Hastalar zaten bekliyor."]],
    tip: "-ung, -heit, -keit ile biten kelimeler hep die: die Untersuchung, die Krankheit. -chen ile bitenler hep das: das Mädchen." },
  { lvl: "A1", title: "Fiil çekimi: sein, haben ve düzenli fiiller", sum: "Fiilin sonu kişiye göre değişir. sein (olmak) ve haben (sahip olmak) düzensizdir, en çok kullanılan fiillerdir.",
    rules: [["ich bin / habe / wohne", "ben"], ["du bist / hast / wohnst", "sen"], ["er, sie, es ist / hat / wohnt", "o"], ["wir sind / haben / wohnen", "biz"], ["Sie sind / haben / wohnen", "siz (resmî)"]],
    ex: [["Ich bin Krankenpflegerin.", "Ben hemşireyim."], ["Haben Sie Schmerzen?", "Ağrınız var mı?"], ["Wir wohnen in Köln.", "Köln'de oturuyoruz."], ["Er arbeitet im Krankenhaus.", "O hastanede çalışıyor."]],
    tip: "Hastaya ve iş yerinde büyüklere her zaman „Sie“ ile hitap et. „du“ arkadaş ve aile içindir." },
  { lvl: "A1", title: "Cümle yapısı: fiil ikinci sırada", sum: "Düz cümlede çekimli fiil her zaman ikinci sıradadır. Cümleye zaman veya yer ile başlarsan özne fiilden sonraya geçer.",
    rules: [["Ich arbeite heute.", "özne + fiil + …"], ["Heute arbeite ich.", "zaman + fiil + özne"], ["Im Krankenhaus arbeite ich.", "yer + fiil + özne"]],
    ex: [["Ich habe heute Frühdienst.", "Bugün sabah vardiyam var."], ["Heute habe ich Frühdienst.", "Bugün sabah vardiyam var."], ["Morgen kommt der Facharzt.", "Yarın uzman doktor geliyor."], ["Um zehn Uhr beginnt die Visite.", "Vizit saat onda başlıyor."]],
    tip: "Türkçede fiil sondadır; Almancada ikinci sıraya koymayı unutma. En sık yapılan hata budur." },
  { lvl: "A1", title: "Soru sormak: W-Fragen ve evet/hayır soruları", sum: "W-sorusunda soru kelimesi başa, fiil ikinci sıraya gelir. Evet/hayır sorusunda fiil en başa gelir.",
    rules: [["Wie? Was? Wo? Wann? Wer? Warum?", "Nasıl? Ne? Nerede? Ne zaman? Kim? Neden?"], ["Wo tut es weh?", "W-sorusu: soru kelimesi + fiil"], ["Haben Sie Fieber?", "evet/hayır: fiil başta"]],
    ex: [["Wie heißen Sie?", "Adınız ne?"], ["Wo tut es weh?", "Neresi ağrıyor?"], ["Seit wann haben Sie Husten?", "Ne zamandan beri öksürüğünüz var?"], ["Nehmen Sie Medikamente?", "İlaç kullanıyor musunuz?"]],
    tip: "„Seit wann …?“ anamnezde en çok sorulan sorudur. Cevap: „Seit drei Tagen.“ (Üç günden beri.)" },
  { lvl: "A1", title: "Akkusativ: den ve einen", sum: "Fiilin doğrudan etkilediği nesne Akkusativ olur. Sadece eril (der) artikel değişir: der → den, ein → einen.",
    rules: [["der → den, ein → einen", "eril değişir"], ["die → die, eine → eine", "dişil aynı kalır"], ["das → das, ein → ein", "nötr aynı kalır"]],
    ex: [["Ich brauche einen Termin.", "Bir randevuya ihtiyacım var."], ["Ich messe jetzt den Blutdruck.", "Şimdi tansiyonu ölçüyorum."], ["Haben Sie eine Überweisung?", "Sevk kâğıdınız var mı?"], ["Nehmen Sie das Medikament nach dem Essen.", "İlacı yemekten sonra alın."]],
    tip: "haben, brauchen, nehmen, sehen, kaufen fiillerinden sonra Akkusativ gelir. „Es gibt“ de Akkusativ ister: Es gibt einen Aufzug." },
  { lvl: "A1", title: "Modal fiiller: können, müssen, möchten", sum: "Modal fiil ikinci sırada çekimlenir, asıl fiil yalın hâliyle cümlenin sonuna gider.",
    rules: [["können", "-ebilmek"], ["müssen", "zorunda olmak"], ["möchten", "istemek (kibar)"], ["Ich muss morgen arbeiten.", "modal fiil 2. sırada, asıl fiil sonda"]],
    ex: [["Ich kann heute nicht kommen.", "Bugün gelemem."], ["Sie müssen nüchtern bleiben.", "Aç kalmanız gerekiyor."], ["Ich möchte einen Termin machen.", "Randevu almak istiyorum."], ["Können Sie das bitte wiederholen?", "Bunu tekrar edebilir misiniz lütfen?"]],
    tip: "„Können Sie das bitte wiederholen?“ cümlesini ezberle. Anlamadığında en kibar kurtarıcı budur." },

  /* ===== A2 ===== */
  { lvl: "A2", title: "Perfekt: geçmiş zaman konuşma dili", sum: "Konuşurken geçmişi çoğunlukla Perfekt ile anlatırız: haben veya sein ikinci sırada, fiilin Partizip II hâli cümlenin sonunda.",
    rules: [["haben + Partizip II", "çoğu fiil: Ich habe gearbeitet."], ["sein + Partizip II", "hareket ve durum değişimi: Ich bin gefahren."], ["ge-…-t / ge-…-en", "gemacht, geschlafen, genommen"]],
    ex: [["Ich habe gestern Nachtdienst gehabt.", "Dün gece nöbetim vardı."], ["Der Patient hat gut geschlafen.", "Hasta iyi uyudu."], ["Ich bin mit dem Bus gekommen.", "Otobüsle geldim."], ["Haben Sie heute schon etwas gegessen?", "Bugün bir şey yediniz mi?"]],
    tip: "gehen, kommen, fahren, fallen, aufstehen ve passieren sein ile kurulur: Was ist passiert? (Ne oldu?)" },
  { lvl: "A2", title: "Dativ: kime?", sum: "„Kime?“ sorusunun cevabı Dativ olur. Bazı fiiller (helfen, danken, gefallen) ve bazı edatlar (mit, bei, nach, von, zu, aus, seit) hep Dativ ister.",
    rules: [["der/das → dem, die → der", "tekil"], ["die → den (+n)", "çoğul: den Patienten"], ["mir, dir, ihm, ihr, Ihnen", "bana, sana, ona, ona, size"]],
    ex: [["Ich helfe dem Patienten beim Waschen.", "Hastaya yıkanırken yardım ediyorum."], ["Ich sage der Ärztin Bescheid.", "Doktora haber veriyorum."], ["Wie geht es Ihnen?", "Nasılsınız?"], ["Mir ist schwindelig.", "Başım dönüyor."]],
    tip: "„Mir ist schlecht / kalt / schwindelig“ kalıbında Türkçedeki gibi „ben“ değil, „bana“ denir." },
  { lvl: "A2", title: "Yer edatları: wo? ve wohin?", sum: "in, auf, an, unter, über, neben, vor, hinter, zwischen: „Nerede?“ (wo?) sorusunda Dativ, „Nereye?“ (wohin?) sorusunda Akkusativ alır.",
    rules: [["Wo? → Dativ", "Das Glas steht auf dem Tisch."], ["Wohin? → Akkusativ", "Ich stelle das Glas auf den Tisch."], ["in dem = im, in das = ins", "kısaltmalar"]],
    ex: [["Der Patient liegt im Bett.", "Hasta yatakta yatıyor."], ["Bitte legen Sie sich ins Bett.", "Lütfen yatağa uzanın."], ["Die Medikamente sind im Schrank.", "İlaçlar dolapta."], ["Ich bringe Sie in den Untersuchungsraum.", "Sizi muayene odasına götürüyorum."]],
    tip: "liegen, stehen, sitzen (durum) → Dativ. legen, stellen, setzen (hareket) → Akkusativ." },
  { lvl: "A2", title: "Yan cümle: weil, dass, wenn", sum: "weil (çünkü), dass (-dığını), wenn (-ise / -dığında) yan cümle kurar. Yan cümlede çekimli fiil en sona gider.",
    rules: [["…, weil ich krank bin.", "sebep"], ["…, dass der Befund da ist.", "içerik"], ["Wenn Sie Schmerzen haben, …", "koşul veya zaman"]],
    ex: [["Ich komme heute nicht, weil ich Fieber habe.", "Bugün gelmiyorum çünkü ateşim var."], ["Die Ärztin sagt, dass alles in Ordnung ist.", "Doktor her şeyin yolunda olduğunu söylüyor."], ["Wenn Sie Schmerzen haben, klingeln Sie bitte.", "Ağrınız olursa lütfen zile basın."], ["Ich glaube, dass er schon schläft.", "Sanırım o çoktan uyudu."]],
    tip: "Yan cümle başa gelirse ana cümle fiille başlar: Wenn Sie Schmerzen haben, klingeln Sie bitte." },
  { lvl: "A2", title: "Karşılaştırma: Komparativ ve Superlativ", sum: "Karşılaştırmada sıfata -er eklenir ve „als“ kullanılır. En üstün derece için am …-sten.",
    rules: [["gut – besser – am besten", "düzensiz"], ["viel – mehr – am meisten", "düzensiz"], ["groß – größer – am größten", "kısa sıfatlarda ä, ö, ü"], ["… als …", "-den daha"]],
    ex: [["Heute geht es mir besser als gestern.", "Bugün dünden daha iyiyim."], ["Der Blutdruck ist höher als normal.", "Tansiyon normalden yüksek."], ["Am liebsten arbeite ich im Frühdienst.", "En çok sabah vardiyasında çalışmayı severim."], ["Die Schmerzen sind jetzt weniger stark.", "Ağrılar şimdi daha hafif."]],
    tip: "„Es geht mir besser.“ hastanın en sık söylediği cümlelerden biridir: iyileşmeyi anlatır." },
  { lvl: "A2", title: "Dönüşlü fiiller: sich", sum: "Bazı fiiller „sich“ ile kullanılır; özne eylemi kendine yapar. sich kişiye göre değişir: mich, dich, sich, uns, euch, sich.",
    rules: [["sich waschen", "yıkanmak"], ["sich hinlegen", "uzanmak"], ["sich fühlen", "kendini hissetmek"], ["sich erinnern an", "hatırlamak"]],
    ex: [["Wie fühlen Sie sich heute?", "Bugün kendinizi nasıl hissediyorsunuz?"], ["Bitte legen Sie sich hin.", "Lütfen uzanın."], ["Ich wasche mich lieber allein.", "Kendim yıkanmayı tercih ederim."], ["Erinnern Sie sich an den Unfall?", "Kazayı hatırlıyor musunuz?"]],
    tip: "Hastaya „Wie fühlen Sie sich?“ diye sor; „Wie geht es Ihnen?“ ile aynı anlama gelir ama daha kişiseldir." },

  /* ===== B1 ===== */
  { lvl: "B1", title: "Präteritum: yazı dilinde geçmiş", sum: "Raporlarda ve haberlerde geçmiş zaman çoğunlukla Präteritum ile yazılır. Konuşmada bile sein, haben ve modal fiiller Präteritum'da kullanılır.",
    rules: [["war, hatte", "sein, haben"], ["konnte, musste, wollte", "modal fiiller"], ["kam, ging, gab, nahm", "sık kullanılan düzensizler"], ["machte, sagte", "düzenli: -te"]],
    ex: [["Der Patient war in der Nacht unruhig.", "Hasta gece huzursuzdu."], ["Sie hatte starke Bauchschmerzen.", "Şiddetli karın ağrısı vardı."], ["Ich konnte nicht schlafen.", "Uyuyamadım."], ["Um drei Uhr bekam er ein Schmerzmittel.", "Saat üçte ağrı kesici aldı."]],
    tip: "Hasta devri ve dokümantasyonda „war, hatte, bekam“ yapıları çok sık geçer. Bunları otomatik kurabilecek kadar çalış." },
  { lvl: "B1", title: "Passiv: ne yapılıyor?", sum: "Eylemi kimin yaptığı önemli değilse edilgen (Passiv) kullanılır: werden + Partizip II. Klinik dilinde çok yaygındır.",
    rules: [["Der Blutdruck wird gemessen.", "şimdiki zaman: wird + Partizip II"], ["Der Patient wurde operiert.", "geçmiş: wurde + Partizip II"], ["von + Dativ", "eylemi yapan: vom Arzt"]],
    ex: [["Der Verband wird jeden Tag gewechselt.", "Pansuman her gün değiştiriliyor."], ["Das Blut wird morgen früh abgenommen.", "Kan yarın sabah alınacak."], ["Der Patient wurde gestern aufgenommen.", "Hasta dün yatırıldı."], ["Die Befunde werden vom Oberarzt besprochen.", "Bulgular başhekim tarafından görüşülüyor."]],
    tip: "Türkçedeki „-ıl / -ın“ eki gibi düşün: gemessen wird = ölçülüyor." },
  { lvl: "B1", title: "İlgi cümlesi: der, die, das, den, dem", sum: "Bir ismi açıklamak için ilgi cümlesi kurulur. İlgi zamiri ismin cinsini alır, hâlini yan cümledeki görevi belirler; fiil sona gider.",
    rules: [["der Patient, der …", "Nominativ"], ["der Patient, den ich …", "Akkusativ"], ["der Patient, dem ich …", "Dativ"], ["die Patienten, die …", "çoğul"]],
    ex: [["Das ist die Kollegin, die heute Nachtdienst hat.", "Bu, bugün gece nöbeti olan meslektaş."], ["Der Patient, den ich gestern aufgenommen habe, ist schon entlassen.", "Dün yatırdığım hasta taburcu oldu bile."], ["Die Ärztin, der ich Bescheid gesagt habe, kommt gleich.", "Haber verdiğim doktor birazdan geliyor."], ["Das Medikament, das Sie nehmen, hat Nebenwirkungen.", "Kullandığınız ilacın yan etkileri var."]],
    tip: "İlgi cümlesinin önüne her zaman virgül konur ve çekimli fiil en sondadır." },
  { lvl: "B1", title: "Kibar rica: Konjunktiv II", sum: "Kibar rica ve öneriler için Konjunktiv II kullanılır: könnten, würden, hätten, wäre. İş hayatında ve hastayla konuşurken çok önemlidir.",
    rules: [["Könnten Sie …?", "-ebilir miydiniz?"], ["Würden Sie bitte …?", "… eder miydiniz lütfen?"], ["Ich hätte gern …", "… isterdim"], ["Es wäre gut, wenn …", "… olsa iyi olurdu"]],
    ex: [["Könnten Sie bitte den Arm frei machen?", "Kolunuzu açabilir miydiniz lütfen?"], ["Würden Sie mir kurz helfen?", "Bana kısaca yardım eder miydiniz?"], ["Ich hätte gern einen Termin am Nachmittag.", "Öğleden sonra bir randevu isterdim."], ["Es wäre gut, wenn Sie mehr trinken.", "Daha çok su içseniz iyi olur."]],
    tip: "„Machen Sie den Arm frei!“ emir gibi duyulur. Aynı şeyi „Könnten Sie …?“ ile söylemek çok daha profesyonel." },
  { lvl: "B1", title: "zu'lu mastar: um … zu, damit, ohne … zu", sum: "Amaç bildirmek için „um … zu“ (aynı özne) veya „damit“ (farklı özne) kullanılır. Bazı fiillerden sonra da „zu“ + mastar gelir.",
    rules: [["um … zu + Infinitiv", "… mek için (aynı özne)"], ["damit + yan cümle", "… sın diye (farklı özne)"], ["Es ist wichtig, … zu …", "… önemlidir"], ["vergessen, versuchen, anfangen + zu", "zu isteyen fiiller"]],
    ex: [["Ich lerne Deutsch, um in Deutschland zu arbeiten.", "Almanya'da çalışmak için Almanca öğreniyorum."], ["Wir lagern den Patienten um, damit er keinen Dekubitus bekommt.", "Bası yarası olmasın diye hastanın pozisyonunu değiştiriyoruz."], ["Vergessen Sie nicht, das Medikament zu nehmen.", "İlacı almayı unutmayın."], ["Es ist wichtig, viel zu trinken.", "Bol su içmek önemli."]],
    tip: "Ayrılabilen fiillerde zu ortaya girer: aufzustehen, abzunehmen." },
  { lvl: "B1", title: "Bağlaçlar: deshalb, trotzdem, obwohl", sum: "Sebep-sonuç ve zıtlık bildirmek için. deshalb ve trotzdem'den sonra fiil hemen gelir; obwohl yan cümle kurar ve fiil sona gider.",
    rules: [["deshalb / deswegen", "bu yüzden (+ fiil)"], ["trotzdem", "yine de (+ fiil)"], ["obwohl", "-e rağmen (fiil sonda)"], ["denn", "çünkü (sıra değişmez)"]],
    ex: [["Er hat hohes Fieber, deshalb bleibt er im Bett.", "Ateşi yüksek, bu yüzden yatakta kalıyor."], ["Ich war müde, trotzdem habe ich weitergearbeitet.", "Yorgundum, yine de çalışmaya devam ettim."], ["Obwohl sie Schmerzen hat, lächelt sie.", "Ağrısı olmasına rağmen gülümsüyor."], ["Ich nehme den Bus, denn mein Auto ist kaputt.", "Otobüse biniyorum, çünkü arabam bozuk."]],
    tip: "B1 sınavlarının Sprachbausteine bölümünde bu dört bağlaç neredeyse her zaman sorulur." },

  /* ===== B2 ===== */
  { lvl: "B2", title: "İsimleştirme (Nominalisierung)", sum: "Resmî ve tıbbi metinlerde fiiller isme dönüştürülür. Cümle kısalır, daha profesyonel olur.",
    rules: [["messen → die Messung", "-ung"], ["aufnehmen → die Aufnahme", "kök değişimi"], ["untersuchen → die Untersuchung", "-ung"], ["Man misst den Blutdruck. → die Messung des Blutdrucks", "nesne Genitiv olur"]],
    ex: [["Nach der Untersuchung bekommen Sie das Ergebnis.", "Muayeneden sonra sonucu alırsınız."], ["Die Aufnahme des Patienten erfolgte um acht Uhr.", "Hastanın kabulü saat sekizde yapıldı."], ["Zur Vermeidung von Infektionen tragen wir Handschuhe.", "Enfeksiyonu önlemek için eldiven takıyoruz."], ["Bei Verschlechterung des Zustands bitte sofort melden.", "Durum kötüleşirse lütfen hemen bildirin."]],
    tip: "Arztbrief ve Pflegebericht yazarken isimleştirme kullanmak seni bir anda B2 düzeyinde gösterir." },
  { lvl: "B2", title: "Modal fiilli Passiv", sum: "Yapılması gereken veya yapılabilen işleri anlatırken: Modal fiil + Partizip II + werden. Talimat ve protokollerde çok sık geçer.",
    rules: [["muss … werden", "… edilmesi gerekiyor"], ["kann … werden", "… edilebilir"], ["darf nicht … werden", "… edilmemeli"], ["sollte … werden", "… edilmeli"]],
    ex: [["Der Blutzucker muss zweimal täglich kontrolliert werden.", "Kan şekeri günde iki kez kontrol edilmeli."], ["Die Infusion kann jetzt abgestellt werden.", "Serum artık kapatılabilir."], ["Das Medikament darf nicht zerkleinert werden.", "İlaç ezilmemeli."], ["Der Patient sollte regelmäßig umgelagert werden.", "Hastanın pozisyonu düzenli olarak değiştirilmeli."]],
    tip: "Sıra hep aynı: Modal fiil 2. sırada, sonda önce Partizip II sonra „werden“." },
  { lvl: "B2", title: "Dolaylı anlatım: Konjunktiv I", sum: "Başkasının sözünü tarafsız aktarmak için Konjunktiv I kullanılır. Haberlerde, raporlarda ve anamnez özetlerinde görürsün.",
    rules: [["er sei", "sein: olduğunu"], ["er habe", "haben: olduğunu (sahip)"], ["er könne, müsse", "modal fiiller"], ["er komme, nehme", "kök + -e"]],
    ex: [["Der Patient gibt an, er habe seit drei Tagen Fieber.", "Hasta üç gündür ateşi olduğunu belirtiyor."], ["Sie sagt, sie sei gestern gestürzt.", "Dün düştüğünü söylüyor."], ["Er berichtet, er könne nicht gut schlafen.", "İyi uyuyamadığını anlatıyor."], ["Laut Angehörigen nehme sie keine Medikamente.", "Yakınlarına göre hiç ilaç kullanmıyor."]],
    tip: "Konuşmada çoğu zaman „dass“ + normal fiil de kullanılır. Yazılı raporlarda ise Konjunktiv I beklenir." },
  { lvl: "B2", title: "Sıfat-fiil: das verordnete Medikament", sum: "Partizip I (-end) ve Partizip II sıfat gibi isimden önce kullanılabilir. Uzun bir ilgi cümlesinin yerine geçer.",
    rules: [["der schlafende Patient", "Partizip I: uyuyan (şu an)"], ["das verordnete Medikament", "Partizip II: verilen, yazılan"], ["die seit Jahren bestehende Erkrankung", "genişletilmiş sıfat-fiil"]],
    ex: [["Bitte geben Sie das verordnete Medikament um acht Uhr.", "Lütfen reçete edilen ilacı saat sekizde verin."], ["Die behandelnde Ärztin ist heute nicht im Haus.", "Tedavi eden doktor bugün hastanede değil."], ["Der frisch operierte Patient braucht Ruhe.", "Yeni ameliyat olmuş hastanın dinlenmesi gerekiyor."], ["Die zunehmenden Schmerzen sind ein Warnzeichen.", "Artan ağrılar bir uyarı işaretidir."]],
    tip: "„die behandelnde Ärztin“ ve „der diensthabende Arzt“ (nöbetçi doktor) kalıplarını ezberle." },
  { lvl: "B2", title: "İsim-fiil kalıpları", sum: "B2'de bir fiilin yerine isim + fiil kalıbı kullanılır. Anlam aynıdır ama dil daha resmîdir. Kalıp olarak öğren.",
    rules: [["in Anspruch nehmen", "yararlanmak (nutzen)"], ["zur Verfügung stellen", "sağlamak (geben)"], ["eine Entscheidung treffen", "karar vermek (entscheiden)"], ["in Frage kommen", "söz konusu olmak"]],
    ex: [["Viele Patienten nehmen die Videosprechstunde in Anspruch.", "Birçok hasta video muayeneden yararlanıyor."], ["Die Klinik stellt Ihnen ein Einzelzimmer zur Verfügung.", "Klinik size tek kişilik oda sağlıyor."], ["Wir müssen heute noch eine Entscheidung treffen.", "Bugün bir karar vermemiz gerekiyor."], ["Eine Operation kommt im Moment nicht in Frage.", "Şu an ameliyat söz konusu değil."]],
    tip: "B2 Sprachbausteine bölümünde boşluk genellikle edatta veya fiildedir: zur Verfügung stellen, in Anspruch nehmen." },
  { lvl: "B2", title: "İki parçalı bağlaçlar", sum: "İki bilgiyi bağlamak için: sowohl … als auch, weder … noch, nicht nur … sondern auch, je … desto, entweder … oder.",
    rules: [["sowohl … als auch", "hem … hem de"], ["weder … noch", "ne … ne de"], ["nicht nur … sondern auch", "sadece … değil, … de"], ["je … desto", "ne kadar … o kadar"], ["entweder … oder", "ya … ya da"]],
    ex: [["Sowohl die Ärzte als auch die Pflegekräfte arbeiten im Schichtdienst.", "Hem doktorlar hem de bakım personeli vardiyalı çalışıyor."], ["Der Patient hat weder Fieber noch Schmerzen.", "Hastanın ne ateşi ne de ağrısı var."], ["Je früher die Diagnose, desto besser die Prognose.", "Tanı ne kadar erken olursa seyir o kadar iyi olur."], ["Entweder wir operieren heute oder morgen früh.", "Ya bugün ya da yarın sabah ameliyat ediyoruz."]],
    tip: "„je … desto“ cümlesinde je kısmı yan cümledir (fiil sonda), desto kısmında fiil hemen gelir: Je mehr du übst, desto sicherer wirst du." }
];
