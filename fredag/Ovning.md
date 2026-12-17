# Task Tracker – Dag 9: Formulär och validering

## Introduktion

Under förmiddagens lektion har vi arbetat med formulärhantering
och validering i TypeScript.

Vi ska nu fortsätta utveckla vår Task Tracker så att användaren
kan skapa och redigera uppgifter direkt i webbläsaren.

Vi kommer att återanvända vår befintliga HTML, CSS och
applikationslogik.

## Lärandemål

Efter dagens övning ska du kunna:

- Hantera formulär med TypeScript.
- Använda submit-event och preventDefault().
- Läsa och konvertera formulärvärden.
- Validera information från användaren.
- Presentera felmeddelanden i gränssnittet.
- Återställa ett formulär.
- Återanvända ett formulär för flera användningsområden.
- Använda state för att styra applikationens beteende.

## Förberedelser

Fortsätt arbeta i ditt befintliga Task Tracker-projekt.

Starta TypeScript-kompilatorn i watch-läge:

```bash
npm run watch
```

Starta applikationen med Live Server.

Kontrollera att funktionaliteten från föregående lektion
fortfarande fungerar innan du börjar.

Du behöver inte skapa ett nytt projekt eller installera
några nya paket.

---

## Del 1 – Öppna formuläret

Vi har redan ett färdigt formulär i vår HTML-fil.

Din första uppgift är att göra det möjligt för användaren
att öppna formuläret.

### Krav

- Aktivera knappen New task.
- Registrera en click-event listener på knappen.
- Visa formuläret när användaren klickar på knappen.
- Formuläret ska vara dolt när applikationen startar.

Skapa en funktion med namnet `initializeFormEvents()` som
ansvarar för formulärets eventhantering.

Kolla hur jag gjorde det under föreläsningen.

Anropa funktionen från din befintliga `initializeEvents()`.

### Kontrollera

- Visas formuläret när du klickar på New task?
- Är formuläret dolt när sidan laddas?

---

## Del 2 – Hantera formulärets submit-event

När användaren klickar på Save task ska vi själva hantera
informationen från formuläret.

### Krav

- Hämta formuläret från DOM.
- Registrera en submit-event listener på formuläret.
- Använd `event.preventDefault()` för att förhindra
  formulärets standardbeteende.

Skriv tillfälligt ut ett meddelande i Console för att
kontrollera att din event listener fungerar.

### Kontrollera

- Laddas sidan om när formuläret skickas?
- Fungerar det att skicka formuläret genom att trycka
  på Enter i titelfältet?

Kom ihåg att webbläsarens inbyggda HTML-validering kan
förhindra att submit-eventet inträffar.

---

## Del 3 – Läs formulärvärden

Hämta informationen som användaren har matat in.

Formuläret innehåller följande fält:

| Fält | ID |
| --- | --- |
| Title | task-title |
| Description | task-description |
| Priority | task-priority |
| Estimated minutes | task-estimated-minutes |

### Krav

- Använd lämpliga DOM-typer för formulärelementen.
- Kontrollera att elementen finns innan du använder dem.
- Läs värdena från formulärfälten.
- Använd `trim()` för titel och beskrivning.
- Använd `valueAsNumber` för uppskattad tid.
- Kontrollera att prioriteten är giltig med type narrowing.

Följande prioriteter är tillåtna:

- `low`
- `medium`
- `high`

Skriv tillfälligt ut informationen i Console.

### Kontrollera

- Är titeln en string?
- Är beskrivningen en string?
- Är uppskattad tid ett number?
- Kan TypeScript avgöra att prioriteten är av typen Priority?

---

## Del 4 – Validera informationen

Innan vi skapar en uppgift måste vi kontrollera att
informationen är giltig.

Vi har redan en funktion med namnet `validateTask()`.

Uppdatera funktionen så att den returnerar ett felmeddelande
eller `null` istället för `true` eller `false`.

Funktionens signatur ska vara:

```ts
function validateTask(
    title: string,
    estimatedMinutes: number
): string | null
```

### Valideringsregler

#### Titel

- Titeln får inte vara tom.
- Titeln får inte endast innehålla blanksteg.

#### Uppskattad tid

- Värdet måste vara ett giltigt, ändligt nummer.
- Värdet måste vara större än noll.
- Värdet måste vara ett heltal.

### Krav

- Returnera ett tydligt felmeddelande om informationen
  är ogiltig.
- Returnera `null` om informationen är giltig.
- Uppdatera `addTask()` så att den använder den nya
  valideringsfunktionen korrekt.
- Uppdatera `updateTask()` på motsvarande sätt.
- Använd samma valideringsfunktion i formulärets
  submit-event listener.

Du ska inte behöva skriva samma valideringsregler
på flera olika platser.

### Tips

Följande metoder kan vara användbara:

```ts
Number.isFinite()
Number.isInteger()
```

---

## Del 5 – Visa felmeddelanden

En användare ska inte behöva öppna webbläsarens Console
för att förstå vad som har gått fel.

I vår HTML-fil finns redan följande element:

```html
<p id="form-error" role="alert" class="form-error"></p>
```

Skapa en funktion med följande signatur:

```ts
function showFormError(message: string): void
```

### Krav

- Hämta elementet med ID `form-error`.
- Använd `textContent` för att visa felmeddelandet.
- Visa ett felmeddelande om TypeScript-valideringen
  misslyckas.
- Rensa tidigare felmeddelanden när formulärets
  submit-event hanteras på nytt.
- Avbryt hanteringen om informationen är ogiltig.
- Formuläret ska förbli öppet om valideringen misslyckas.
- Användarens inmatade information ska finnas kvar.

Du ska även kunna rensa felmeddelandet genom att anropa:

```ts
showFormError("");
```

### Testa

Skriv endast blanksteg i titelfältet och ange en giltig
uppskattad tid.

Försök sedan att spara uppgiften.

Ett felmeddelande ska visas i gränssnittet och ingen
uppgift ska skapas.

Behåll den befintliga HTML-valideringen. Vissa ogiltiga
värden kommer därför att stoppas av webbläsaren innan
vår TypeScript-kod körs.

---

## Del 6 – Skapa nya uppgifter

Nu är det dags att koppla formuläret till vår befintliga
applikationslogik.

Vi har redan funktionen `addTask()` som ansvarar för
att skapa nya uppgifter.

### Krav

När användaren skickar ett giltigt formulär ska:

1. Formulärvärdena läsas.
2. Informationen valideras.
3. En ny uppgift skapas med `addTask()`.
4. Gränssnittet uppdateras med `renderApp()`.

Den nya uppgiften ska:

- Få ett unikt ID.
- Innehålla informationen från formuläret.
- Ha status `todo`.
- Ha `spentMinutes` satt till 0.
- Få ett datum för när uppgiften skapades.

Denna funktionalitet finns redan i vår applikationslogik.
Du ska därför återanvända den istället för att skapa
Task-objekt direkt i din event listener.

### Kontrollera

Skapa en uppgift med följande information:

| Fält | Värde |
| --- | --- |
| Title | Practice TypeScript forms |
| Description | Learn how to handle forms |
| Priority | High |
| Estimated minutes | 45 |

Kontrollera att:

- Uppgiften visas i listan.
- Informationen visas korrekt.
- Antalet uppgifter ökar.
- Statistiken uppdateras.
- Uppgiften får rätt status.

Om uppgiften inte visas, kontrollera att inga sökningar
eller filter är aktiva.

---

## Del 7 – Återställ och stäng formuläret

När en uppgift har skapats ska formuläret återställas
och stängas.

Använd formulärets inbyggda metod `reset()`.

Skapa en funktion med följande signatur:

```ts
function closeTaskForm(): void
```

### Krav

Funktionen ska:

- Återställa formulärets ursprungliga värden.
- Rensa eventuella felmeddelanden.
- Dölja formuläret.

Anropa funktionen efter att en uppgift har skapats.

### Cancel-knappen

Implementera även funktionaliteten för Cancel-knappen.

När användaren klickar på Cancel ska samma funktion,
`closeTaskForm()`, anropas.

Ingen uppgift ska skapas när användaren klickar på Cancel.

### Kontrollera

- Stängs formuläret efter att en uppgift har skapats?
- Är formuläret återställt när du öppnar det igen?
- Återställs prioriteten till Medium?
- Fungerar Cancel-knappen?
- Rensas tidigare felmeddelanden?

---

## Del 8 – Redigera befintliga uppgifter

Vi ska nu återanvända vårt formulär för att redigera
befintliga uppgifter.

Gör klart del 1–7 innan du börjar med denna del.

### 8.1 – Håll reda på redigeringsläget

Skapa följande variabel i din Data-sektion:

```ts
let editingTaskId: string | null = null;
```

Variabeln ska användas för att hålla reda på vilken
uppgift som redigeras.

- `null` innebär att vi skapar en ny uppgift.
- Ett ID innebär att vi redigerar en befintlig uppgift.

### 8.2 – Öppna formuläret

Skapa en funktion med följande signatur:

```ts
function openTaskForm(task?: Task): void
```

Funktionen ska kunna användas för att både skapa
och redigera uppgifter.

Om inget Task-objekt skickas med ska funktionen:

- Återställa formuläret.
- Rensa tidigare felmeddelanden.
- Sätta `editingTaskId` till `null`.
- Visa rubriken New task.
- Visa formuläret.

Om ett Task-objekt skickas med ska funktionen:

- Återställa formuläret och tidigare felmeddelanden.
- Spara uppgiftens ID i `editingTaskId`.
- Visa rubriken Edit task.
- Fylla formuläret med uppgiftens befintliga information.
- Visa formuläret.

Uppdatera New task-knappen så att den använder
`openTaskForm()`.

### 8.3 – Skapa en Edit-knapp

Lägg till en Edit-knapp på varje uppgiftskort.

Knappen ska skapas dynamiskt i `createTaskCard()`.

När användaren klickar på knappen ska formuläret öppnas
med informationen från den valda uppgiften.

Använd:

```ts
openTaskForm(task);
```

Ge knappen ett tydligt och tillgängligt namn.

### 8.4 – Uppdatera submit-event listenern

Vår submit-event listener ska nu kunna hantera både
skapande och redigering av uppgifter.

Efter att informationen har validerats ska du
kontrollera värdet på `editingTaskId`.

Om värdet är `null`:

- Skapa en ny uppgift med `addTask()`.

Om värdet innehåller ett ID:

- Kontrollera att uppgiften fortfarande finns.
- Uppdatera uppgiften med `updateTask()`.

Om uppgiften inte längre finns ska ett felmeddelande
visas och hanteringen avbrytas.

Efter en lyckad uppdatering ska gränssnittet uppdateras
och formuläret stängas.

### 8.5 – Avsluta redigeringsläget

Uppdatera `closeTaskForm()` så att funktionen även
sätter `editingTaskId` till `null`.

Detta är viktigt för att applikationen inte ska
fortsätta befinna sig i redigeringsläge nästa gång
formuläret öppnas.

### Kontrollera

- Kan du öppna en befintlig uppgift för redigering?
- Visas uppgiftens befintliga information?
- Kan du ändra titel, beskrivning, prioritet och tid?
- Uppdateras uppgiften när du klickar på Save task?
- Är antalet uppgifter oförändrat efter redigeringen?
- Behåller uppgiften sitt ID, status och registrerade tid?
- Kan du avbryta redigeringen utan att uppgiften ändras?
- Kan du skapa en ny uppgift efter att du har redigerat en?

---

## Del 9 – Testa din applikation

När du är klar ska du testa både dagens funktionalitet
och funktionaliteten från tidigare lektioner.

### Formulärhantering

- [ ] New task öppnar formuläret.
- [ ] Formuläret är dolt när applikationen startar.
- [ ] Sidan laddas inte om när formuläret skickas.
- [ ] En giltig uppgift kan skapas.
- [ ] En uppgift utan beskrivning kan skapas.
- [ ] En tom titel godkänns inte.
- [ ] En titel med endast blanksteg godkänns inte.
- [ ] Negativ uppskattad tid godkänns inte.
- [ ] Uppskattad tid på noll godkänns inte.
- [ ] Uppskattad tid med decimaler godkänns inte.
- [ ] Felmeddelanden visas när det behövs.
- [ ] Formuläret återställs efter att en uppgift skapats.
- [ ] Cancel stänger och återställer formuläret.

### Redigering

- [ ] Edit öppnar formuläret med rätt information.
- [ ] Formulärets rubrik ändras till Edit task.
- [ ] En befintlig uppgift kan uppdateras.
- [ ] Ingen extra uppgift skapas vid redigering.
- [ ] Uppgiftens ID förändras inte.
- [ ] Uppgiftens status förändras inte.
- [ ] Uppgiftens registrerade tid förändras inte.
- [ ] Uppgiftens skapelsedatum förändras inte.
- [ ] Cancel avbryter redigeringen.
- [ ] New task öppnar ett återställt formulär efter redigering.

### Tidigare funktionalitet

- [ ] Det går fortfarande att ta bort uppgifter.
- [ ] Det går fortfarande att ändra status.
- [ ] Sökningen fungerar.
- [ ] Statusfiltret fungerar.
- [ ] Prioritetsfiltret fungerar.
- [ ] Statistiken uppdateras korrekt.
- [ ] Eventuell tidigare extrafunktionalitet fungerar.

### Kodkvalitet

- [ ] Applikationen kompilerar utan TypeScript-fel.
- [ ] Det finns inga oväntade fel i webbläsarens Console.
- [ ] Funktioner har tydliga namn och ansvarsområden.
- [ ] Befintlig applikationslogik återanvänds.
- [ ] Valideringsregler dupliceras inte.
- [ ] Tillfälliga console.log-anrop för felsökning är borttagna.

---

## Extrauppgifter (frivilliga)

Gör endast dessa uppgifter om du är klar med grunduppgiften.

### Extra 1 – Automatiskt fokus

När formuläret öppnas ska markören automatiskt placeras
i titelfältet.

Undersök metoden:

```ts
element.focus();
```

Funktionen ska fungera både när en ny uppgift skapas
och när en befintlig uppgift redigeras.

### Extra 2 – Stäng formuläret med Escape

Gör det möjligt att stänga formuläret genom att trycka
på Escape.

Använd ett `keydown`-event och undersök egenskapen
`event.key`.

Återanvänd din befintliga funktion `closeTaskForm()`.

Formuläret ska endast stängas om det är öppet.

### Extra 3 – Begränsa längden på textfält

Inför följande begränsningar:

- Titel: maximalt 80 tecken.
- Beskrivning: maximalt 300 tecken.

Implementera lämplig validering i både HTML och TypeScript.

Se till att samma regler gäller när uppgifter skapas
och när de uppdateras.

### Extra 4 – Teckenräknare

Visa hur många tecken användaren har skrivit i titel-
och beskrivningsfältet.

Exempel:

```text
24 / 80 characters
```

Teckenräknaren ska uppdateras när:

- Användaren skriver i fältet.
- Formuläret återställs.
- En befintlig uppgift öppnas för redigering.

### Extra 5 – Bekräftelsemeddelande

Visa ett meddelande när en uppgift har skapats
eller uppdaterats.

Exempel:

```text
Task created successfully!
```

```text
Task updated successfully!
```

Meddelandet ska visas i gränssnittet och vara
tillgängligt för användare med skärmläsare.

---

## Avslutning

Kontrollera att din applikation kompilerar:

```bash
npm run build
```

Spara dagens arbete i Git:

```bash
git add .
git commit -m "Add task forms and validation"
git push
```

## Inför nästa lektion

Vi har nu en fungerande CRUD-applikation där användaren
kan skapa, läsa, uppdatera och ta bort uppgifter.

Det finns dock fortfarande ett problem: när vi laddar
om sidan försvinner alla förändringar vi har gjort.

Under nästa lektion ska vi arbeta med JSON och
localStorage för att göra det möjligt att spara
informationen mellan olika besök.

Du behöver inte implementera localStorage idag.