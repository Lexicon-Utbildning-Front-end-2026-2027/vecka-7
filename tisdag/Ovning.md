# Task Tracker – Dag 7: DOM och rendering

## Introduktion

Hittills har vi byggt en Task Tracker där vi hanterar uppgifter med TypeScript och presenterar informationen i terminalen.

Under dagens lektion har vi börjat flytta presentationen till webbläsaren genom att arbeta med DOM (Document Object Model).

Vi ska nu fortsätta utveckla vår applikation så att all information presenteras dynamiskt på webbsidan.

Vi ska återanvända vår befintliga datamodell och applikationslogik. Fokus ligger på presentationen av informationen, inte på att skapa ny applikationslogik.

## Lärandemål

Efter övningen ska du kunna:

- Hitta HTML-element med TypeScript.
- Skapa HTML-element dynamiskt.
- Förändra innehåll, klasser och attribut.
- Hantera olika typer av DOM-element.
- Hantera null-värden på ett säkert sätt.
- Rendera information från en array av objekt.
- Skapa återanvändbara renderingsfunktioner.
- Hantera en tom uppgiftslista.
- Rendera om information utan att skapa duplicerade element.

---

## 1. Förbered projektet

Fortsätt arbeta i ditt befintliga Task Tracker-projekt.

Kontrollera att du har lagt till de HTML- och CSS-filer som tillhandahållits under lektionen.

Din projektstruktur bör se ut ungefär så här:

```text
task-tracker/
├── css/
│   └── style.css
├── src/
│   └── main.ts
├── dist/
│   ├── main.js
│   └── main.js.map
├── index.html
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

Starta TypeScript i watch mode:

```bash
npm run watch
```

Starta därefter Live Server och öppna applikationen i webbläsaren.

Kontrollera att:

- HTML och CSS laddas korrekt.
- TypeScript kompileras utan fel.
- JavaScript körs i webbläsaren.
- Det inte finns några felmeddelanden i Console.

Du behöver inte installera några nya npm-paket.

---

## 2. Kontrollera din befintliga rendering

Utgå från de funktioner vi skapade under dagens lektion:

```ts
function createTaskCard(task: Task): HTMLLIElement
```

```ts
function renderTasks(taskList: Task[] = tasks): void
```

```ts
function renderStatistics(): void
```

Kontrollera att varje uppgiftskort redan visar:

- Titel.
- Beskrivning.
- Prioritet.
- Status.

Varje uppgiftskort ska också ha ett `data-task-id`-attribut som innehåller uppgiftens unika ID.

Exempel på genererad HTML:

```html
<li class="task-card" data-task-id="example-id">
    <!-- Task content -->
</li>
```

Om en uppgift saknar beskrivning ska följande text visas:

```text
No description provided
```

Använd `textContent` för att presentera information från dina Task-objekt.

---

## 3. Lägg till tidsinformation

Utöka funktionen `createTaskCard()` så att varje uppgiftskort även presenterar uppgiftens tidsinformation.

Följande information ska visas:

- Estimated time.
- Spent time.
- Remaining time.

Exempel:

```text
Estimated: 90 min
Spent: 20 min
Remaining: 70 min
```

Använd en container med CSS-klassen `task-time`.

Den genererade HTML-strukturen kan exempelvis se ut så här:

```html
<div class="task-time">
    <span>Estimated: 90 min</span>
    <span>Spent: 20 min</span>
    <span>Remaining: 70 min</span>
</div>
```

Samtliga element ska skapas dynamiskt med TypeScript.

### Överskriden tidsåtgång

Om användaren har spenderat mer tid än den uppskattade tiden ska detta visas på uppgiftskortet.

Exempel:

```text
Estimated: 60 min
Spent: 70 min
Remaining: 0 min
Exceeded: 10 min
```

Den återstående tiden får aldrig visas som ett negativt värde.

Använd CSS-klassen `time-exceeded` för information om överskriden tidsåtgång.

```html
<span class="time-exceeded">Exceeded: 10 min</span>
```

Visa endast detta element om den uppskattade tiden har överskridits.

**Tips:** Vi har redan arbetat med dessa beräkningar i vår tidigare terminalbaserade Task Tracker.

---

## 4. Slutför statistiken

Utöka funktionen `renderStatistics()` så att samtliga statistikkort uppdateras dynamiskt.

Följande information ska visas:

| Statistik | Elementets ID |
| --- | --- |
| Total tasks | `total-tasks` |
| To do | `todo-tasks` |
| In progress | `in-progress-tasks` |
| Completed | `completed-tasks` |

Återanvänd dina befintliga funktioner där det är möjligt.

Exempel:

```ts
const todoTasks = getTasksByStatus("todo").length;
```

Statistiken ska alltid baseras på samtliga uppgifter i applikationen.

Du ska inte hårdkoda några statistiska värden.

Med fyra uppgifter, varav två är slutförda, en pågående och en ännu inte påbörjad, ska statistiken visa:

```text
Total tasks: 4
To do: 1
In progress: 1
Completed: 2
```

---

## 5. Visa hur många uppgifter som presenteras

Ovanför uppgiftslistan finns ett element med ID:t `task-count`.

Uppdatera detta element i funktionen `renderTasks()` så att det visar hur många uppgifter som för närvarande presenteras.

Exempel:

```text
4 tasks
```

Om endast en uppgift presenteras ska texten vara:

```text
1 task
```

Om inga uppgifter presenteras ska texten vara:

```text
0 tasks
```

Tänk på att antalet presenterade uppgifter inte alltid behöver vara samma som det totala antalet uppgifter i applikationen.

Exempel:

```ts
renderTasks(getCompletedTasks());
```

Om två uppgifter är slutförda ska texten ovanför uppgiftslistan visa:

```text
2 tasks
```

Statistiken högst upp på sidan ska däremot fortfarande visa information om samtliga uppgifter.

---

## 6. Hantera en tom uppgiftslista

Kontrollera att din funktion `renderTasks()` hanterar situationer där det inte finns några uppgifter att presentera.

I HTML-dokumentet finns ett element med ID:t `empty-state`.

När listan är tom ska följande meddelande visas:

```text
No tasks available.
```

När listan innehåller en eller flera uppgifter ska meddelandet döljas.

Använd elementets `hidden`-egenskap.

Testa din implementation genom att tillfälligt anropa:

```ts
renderTasks([]);
```

Kontrollera att:

- Inga uppgiftskort visas.
- Meddelandet visas.
- Antalet presenterade uppgifter är `0 tasks`.
- Inga fel uppstår i Console.

Återställ därefter den vanliga renderingen.

```ts
renderTasks();
```

---

## 7. Undvik duplicerade uppgiftskort

Vår renderingsfunktion ska kunna anropas flera gånger utan att uppgiftskort dupliceras.

Testa följande:

```ts
renderTasks();
renderTasks();
renderTasks();
```

Om din array innehåller fyra uppgifter ska fortfarande endast fyra uppgiftskort visas.

Använd `replaceChildren()` för att tömma uppgiftslistan innan du skapar nya element.

Fundera på varför detta kommer att vara viktigt när användaren senare kan skapa, uppdatera och ta bort uppgifter.

---

## 8. Testa applikationen

Använd minst fyra uppgifter med olika egenskaper för att testa din applikation.

Testa att du har:

- Uppgifter med olika prioriteter.
- Uppgifter med samtliga tre statusvärden.
- En uppgift som saknar beskrivning.
- En uppgift där den uppskattade tiden har överskridits.
- En uppgift där ingen tid har spenderats.

Testa även följande funktionsanrop, ett i taget:

```ts
renderTasks();
```

```ts
renderTasks(getCompletedTasks());
```

```ts
renderTasks(getPendingTasks());
```

```ts
renderTasks(getSortedTasks());
```

```ts
renderTasks(searchTasks("learn"));
```

```ts
renderTasks([]);
```

Kontrollera att rätt uppgifter presenteras och att antalet presenterade uppgifter uppdateras korrekt.

När du är färdig med testningen ska din Application-sektion avslutas med:

```ts
renderTasks();
renderStatistics();
```

Behåll exempeldata i Application-sektionen. Vi kommer att ersätta delar av denna kod när vi börjar arbeta med formulär och lagring.

---

## 9. Kodstruktur och kodkvalitet

Kontrollera att din kod är tydligt organiserad.

Du kan exempelvis använda följande sektioner i `main.ts`:

```ts
// ========================================
// Types
// ========================================

// ========================================
// Data
// ========================================

// ========================================
// Application logic
// ========================================

// ========================================
// Rendering
// ========================================

// ========================================
// Application
// ========================================
```

Tänk på följande:

- Använd tydliga variabel- och funktionsnamn.
- Återanvänd befintliga funktioner.
- Undvik onödig duplicering av kod.
- Hantera null-värden på ett säkert sätt.
- Använd rätt typer för DOM-element.
- Använd `textContent` för dynamiskt textinnehåll.
- Undvik att använda `any`.
- Ta bort tillfällig demonstrationskod.
- Ta bort gamla funktioner för presentation i terminalen.

Vi fortsätter tills vidare att arbeta i `main.ts`.

Vi kommer att dela upp applikationen i flera filer under en senare lektion.

---

# Extrauppgifter

Extrauppgifterna är frivilliga.

Slutför först samtliga obligatoriska uppgifter.

## Extra 1 – Completion rate

Beräkna hur stor andel av samtliga uppgifter som är slutförda.

Exempel:

```text
Total tasks: 4
Completed: 2
Completion rate: 50%
```

Uppdatera elementet med ID:t `completion-rate`.

Tänk på att hantera situationen där det inte finns några uppgifter, så att du inte dividerar med noll.

Avrunda resultatet till ett heltal.

---

## Extra 2 – Progress bar

Använd den beräknade completion rate från föregående extrauppgift för att uppdatera applikationens progress bar.

I HTML-dokumentet finns följande element:

```html
<progress id="completion-progress" max="100" value="0">
    0%
</progress>
```

Använd rätt DOM-typ för att komma åt elementets `value`-egenskap.

```ts
HTMLProgressElement
```

Kontrollera att både procenttexten och progress bar visar samma värde.

Testa följande situationer:

- Inga uppgifter: 0%.
- Inga slutförda uppgifter: 0%.
- Hälften av uppgifterna är slutförda: 50%.
- Samtliga uppgifter är slutförda: 100%.

---

## Extra 3 – Visa skapandedatum

Varje uppgift har redan egenskapen `createdAt`.

Utöka funktionen `createTaskCard()` så att uppgiftens skapandedatum visas.

Exempel:

```text
Created: 2026-12-15
```

Använd CSS-klassen `task-date`.

Den genererade HTML-strukturen kan exempelvis se ut så här:

```html
<p class="task-date">Created: 2026-12-15</p>
```

Använd dina tidigare kunskaper om `Date` för att formatera datumet.

---

## Extra 4 – Återanvändbar funktion för textinnehåll

I `renderStatistics()` upprepar vi liknande kod flera gånger.

Skapa en återanvändbar funktion som tar emot en CSS-selector och ett textvärde.

Exempel på funktionssignatur:

```ts
function setElementText(
    selector: string,
    text: string
): void
```

Funktionen ska:

1. Hitta elementet.
2. Kontrollera att elementet finns.
3. Uppdatera elementets textinnehåll.

Funktionen ska sedan kunna användas på följande sätt:

```ts
setElementText("#total-tasks", String(totalTasks));
```

Använd funktionen för att förenkla din befintliga kod.

---

# Avgränsningar

Under dagens övning ska vi endast arbeta med rendering och presentation av information.

Du ska ännu inte implementera:

- Event listeners.
- Klickbara uppgiftsknappar.
- Fungerande sökfält.
- Interaktiva filter.
- Interaktiv sortering.
- Formulärhantering.
- LocalStorage.
- API-anrop.

Sökfält, filter och knappar ska därför fortfarande vara inaktiverade.

Vi kommer att implementera dessa funktioner stegvis under kommande lektioner.

---

# Checklista

Innan du avslutar dagens övning, kontrollera följande:

- [ ] Applikationen körs i webbläsaren.
- [ ] TypeScript kompileras utan fel.
- [ ] Samtliga uppgifter renderas dynamiskt.
- [ ] Varje uppgiftskort har ett unikt Task-ID.
- [ ] Titel och beskrivning visas.
- [ ] Prioritet och status visas.
- [ ] Uppskattad tid visas.
- [ ] Spenderad tid visas.
- [ ] Återstående tid visas.
- [ ] Överskriden tidsåtgång hanteras korrekt.
- [ ] Samtliga fyra statistikkort uppdateras.
- [ ] Antalet presenterade uppgifter visas korrekt.
- [ ] En tom uppgiftslista hanteras korrekt.
- [ ] Uppgiftskort dupliceras inte vid omrendering.
- [ ] Inga felmeddelanden visas i webbläsarens Console.
- [ ] Tillfällig demonstrationskod har tagits bort.
- [ ] Koden är tydligt organiserad.

---

# Spara ditt arbete

Kontrollera att projektet inte innehåller några TypeScript-fel:

```bash
npm run typecheck
```

Kontrollera därefter dina förändringar med Git:

```bash
git status
```

Skapa en commit:

```bash
git add .
git commit -m "feat: render tasks and statistics in the browser"
git push
```

Kontrollera att dina förändringar finns på GitHub.

---

# Reflektion

Fundera på följande frågor när du är färdig:

1. Vad är skillnaden mellan HTML-källkoden och DOM?
2. Varför behöver vi ibland kontrollera om ett element är null?
3. Varför använder vi textContent istället för innerHTML när vi presenterar användarens information?
4. Vad är fördelen med att separera createTaskCard från renderTasks?
5. Varför behöver vi tömma uppgiftslistan innan vi renderar den på nytt?
6. Varför ska vår tasks-array vara applikationens huvudsakliga informationskälla?

---

# Nästa steg

Vi har nu en Task Tracker som kan presentera information dynamiskt i webbläsaren.

Under nästa lektion kommer vi att arbeta med DOM-events och börja göra applikationen interaktiv.

Användaren kommer då att kunna påverka applikationens information genom att använda knappar, sökfält och filter.