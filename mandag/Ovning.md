# Task Tracker – Del 6: TypeScripts typsystem

## Introduktion

Under förra veckan byggde vi grunden till vår Task Tracker.

Vi har nu en fungerande applikation där vi kan skapa, läsa, uppdatera, ta bort, söka efter och filtrera uppgifter.

Idag ska vi förbättra vår befintliga applikation genom att använda TypeScripts typsystem på ett bättre sätt.

Vi ska framför allt arbeta med:

- Type aliases
- Interfaces
- Union types
- Literal types
- Optional properties
- Optional chaining
- Nullish coalescing
- Type narrowing
- Återanvändbara funktioner

Målet är inte att bygga en större applikation, utan att förbättra den kod vi redan har.

---

## 1. Starta projektet

Fortsätt arbeta i ditt befintliga Task Tracker-projekt.

Utgå från fredagens referenslösning och de förändringar som vi gjorde under dagens föreläsning.

Starta TypeScript i watch mode:

```bash
npm run watch
```

Öppna ytterligare en terminal där du kan köra applikationen:

```bash
npm start
```

Vi fortsätter att arbeta i `src/main.ts`.

---

## 2. Förbättra datamodellen

Vår tidigare datamodell använde `number` för prioritet och `boolean` för att representera uppgiftens status.

Detta innebär bland annat att TypeScript accepterar ogiltiga prioriteter och att en uppgift endast kan vara slutförd eller inte slutförd.

Skapa följande typer:

```ts
type Priority = "low" | "medium" | "high";

type TaskStatus = "todo" | "in-progress" | "completed";
```

Ersätt sedan vår tidigare `Task`-typ med följande interface:

```ts
interface Task {
    id: string;
    title: string;
    description?: string;
    priority: Priority;
    status: TaskStatus;
    estimatedMinutes: number;
    spentMinutes: number;
    createdAt: string;
}
```

### Prioriteter

| Värde | Betydelse |
|---|---|
| `low` | Låg prioritet |
| `medium` | Medelhög prioritet |
| `high` | Hög prioritet |

### Status

| Värde | Betydelse |
|---|---|
| `todo` | Uppgiften har inte påbörjats |
| `in-progress` | Arbete med uppgiften pågår |
| `completed` | Uppgiften är slutförd |

När du förändrar datamodellen kommer TypeScript att visa fel i delar av din befintliga kod.

Använd dessa fel som hjälp för att identifiera vilka funktioner som behöver uppdateras.

---

## 3. Uppdatera valideringen

Anpassa din befintliga funktion `validateTask()`.

Funktionen ska nu ha följande signatur:

```ts
function validateTask(
    title: string,
    estimatedMinutes: number
): boolean
```

Funktionen ska kontrollera att:

- Titeln inte är tom.
- Titeln inte enbart innehåller blanksteg.
- Den uppskattade tiden är ett giltigt, ändligt nummer.
- Den uppskattade tiden är större än noll.

Om informationen är ogiltig ska ett felmeddelande visas och funktionen returnera `false`.

Om informationen är giltig ska funktionen returnera `true`.

Vi behöver inte längre kontrollera numeriska prioriteter i denna funktion, eftersom vi nu använder typen `Priority` i våra typade funktionsanrop.

Observera att TypeScript inte validerar externa värden vid runtime. När vi senare arbetar med formulär och externa API:er kommer vi att behöva kontrollera sådana värden separat.

---

## 4. Uppdatera addTask()

Anpassa din befintliga funktion `addTask()` så att den använder den nya datamodellen.

Funktionen ska ha följande signatur:

```ts
function addTask(
    title: string,
    priority: Priority,
    estimatedMinutes: number,
    description?: string
): Task | undefined
```

Funktionen ska:

- Använda `validateTask()` för att validera informationen.
- Skapa ett unikt ID med `crypto.randomUUID()`.
- Ta bort onödiga blanksteg från titeln.
- Hantera den valfria beskrivningen.
- Använda den nya typen `Priority`.
- Sätta status till `"todo"`.
- Sätta `spentMinutes` till `0`.
- Spara datumet då uppgiften skapades.
- Lägga till uppgiften i arrayen.
- Returnera den skapade uppgiften.

Om informationen är ogiltig ska funktionen returnera `undefined` utan att lägga till någon uppgift.

### Optional chaining

Använd optional chaining för att hantera beskrivningen:

```ts
description: description?.trim() || undefined
```

Detta innebär att en beskrivning som saknas eller endast innehåller blanksteg sparas som `undefined`.

### Testa funktionen

```ts
const firstTask = addTask(
    "Learn TypeScript",
    "high",
    60,
    "Practice TypeScript fundamentals"
);

const secondTask = addTask(
    "Practice CSS",
    "medium",
    45
);
```

Testa även att skapa en uppgift utan titel:

```ts
addTask("", "low", 30);
```

Kontrollera att den ogiltiga uppgiften inte läggs till.

---

## 5. Uppdatera updateTask()

Anpassa din befintliga funktion `updateTask()`.

Funktionen ska ha följande signatur:

```ts
function updateTask(
    id: string,
    title: string,
    priority: Priority,
    estimatedMinutes: number,
    description?: string
): void
```

Funktionen ska:

- Hitta uppgiften med hjälp av `getTaskById()`.
- Kontrollera att uppgiften finns.
- Validera informationen med `validateTask()`.
- Uppdatera titeln.
- Uppdatera beskrivningen.
- Uppdatera prioriteten.
- Uppdatera den uppskattade tiden.

Om ingen beskrivning anges ska den tidigare beskrivningen tas bort.

Följande egenskaper ska inte förändras:

- `id`
- `createdAt`
- `status`
- `spentMinutes`

Om uppgiften inte finns eller informationen är ogiltig ska ett felmeddelande visas.

Ingen information ska förändras om valideringen misslyckas.

### Testa funktionen

```ts
if (secondTask) {
    updateTask(
        secondTask.id,
        "Practice modern CSS",
        "high",
        90,
        "Practice Flexbox and Grid"
    );
}
```

---

## 6. Hantera uppgiftens status

Tidigare hade vi två separata funktioner för att hantera status:

- `completeTask()`
- `reopenTask()`

Eftersom vi nu har tre möjliga statusvärden ska vi ersätta dessa funktioner med en mer generell funktion.

Ta bort `completeTask()` och `reopenTask()`.

Skapa istället följande funktion:

```ts
function updateTaskStatus(
    id: string,
    status: TaskStatus
): void
```

Funktionen ska:

1. Hitta uppgiften med hjälp av `getTaskById()`.
2. Kontrollera att uppgiften finns.
3. Uppdatera uppgiftens status.
4. Visa ett meddelande i terminalen.

Om uppgiften inte finns ska ett felmeddelande visas.

Använd type narrowing och early return för att hantera situationen där uppgiften inte finns.

### Testa funktionen

```ts
if (firstTask) {
    updateTaskStatus(firstTask.id, "in-progress");
    updateTaskStatus(firstTask.id, "completed");
    updateTaskStatus(firstTask.id, "todo");
}
```

Kontrollera att samma funktion kan hantera samtliga tre statusvärden.

---

## 7. Uppdatera filtreringen

### Filtrera efter status

Skapa en generell funktion som returnerar alla uppgifter med en viss status.

```ts
function getTasksByStatus(status: TaskStatus): Task[]
```

Använd arraymetoden `filter()`.

Funktionen ska inte förändra den ursprungliga arrayen.

Exempel på användning:

```ts
const todoTasks = getTasksByStatus("todo");

const inProgressTasks = getTasksByStatus("in-progress");

const completedTasks = getTasksByStatus("completed");
```

### Slutförda uppgifter

Anpassa din befintliga funktion:

```ts
function getCompletedTasks(): Task[]
```

Återanvänd den nya funktionen `getTasksByStatus()` för att returnera alla slutförda uppgifter.

### Ej slutförda uppgifter

Anpassa även:

```ts
function getPendingTasks(): Task[]
```

Funktionen ska returnera alla uppgifter som ännu inte är slutförda.

Det innebär att både `"todo"` och `"in-progress"` ska inkluderas.

| Status | Completed | Pending |
|---|---|---|
| `todo` | Nej | Ja |
| `in-progress` | Nej | Ja |
| `completed` | Ja | Nej |

---

## 8. Uppdatera presentationen

Våra befintliga presentationsfunktioner behöver anpassas till de nya typerna.

### Prioritet

Uppdatera funktionen:

```ts
function getPriorityLabel(priority: Priority): string
```

Använd en `switch` för att returnera rätt text.

| Prioritet | Returnerat värde |
|---|---|
| `low` | `Low` |
| `medium` | `Medium` |
| `high` | `High` |

### Status

Uppdatera funktionen:

```ts
function getStatusLabel(status: TaskStatus): string
```

Använd en `switch` för att returnera rätt text.

| Status | Returnerat värde |
|---|---|
| `todo` | `To do` |
| `in-progress` | `In progress` |
| `completed` | `Completed` |

### Visa uppgifter

Anpassa din befintliga funktion:

```ts
function displayTasks(taskList: Task[] = tasks): void
```

Du behöver bland annat:

- Ersätta `isCompleted` med `status`.
- Använda den uppdaterade funktionen `getPriorityLabel()`.
- Använda den uppdaterade funktionen `getStatusLabel()`.
- Behålla den befintliga informationen om tidsregistrering.
- Behålla hanteringen av tomma listor.
- Behålla antalet uppgifter.

### Nullish coalescing

Använd nullish coalescing för att visa ett standardvärde om beskrivningen saknas:

```ts
const displayDescription =
    description ?? "No description provided";
```

### Exempel på resultat

```text
================================
          TASK TRACKER
================================

1. Learn TypeScript
--------------------------------
Description: Practice TypeScript fundamentals
Priority: High
Status: Completed
Estimated time: 60 minutes
Spent time: 70 minutes
Remaining time: 0 minutes
Exceeded time: 10 minutes
Created: 2026-12-14

2. Practice CSS
--------------------------------
Description: No description provided
Priority: Medium
Status: In progress
Estimated time: 45 minutes
Spent time: 20 minutes
Remaining time: 25 minutes
Created: 2026-12-14

================================
Total tasks: 2
================================
```

---

## 9. Kontrollera statistiken

Kontrollera att din befintliga funktion fortfarande fungerar:

```ts
function displayStatistics(): void
```

Statistiken ska visa:

- Totalt antal uppgifter.
- Antal slutförda uppgifter.
- Antal ej slutförda uppgifter.
- Andelen slutförda uppgifter i procent.

Eftersom vi redan återanvänder våra funktioner för filtrering och räkning behöver vi inte nödvändigtvis förändra själva statistikfunktionen.

Kontrollera att uppgifter med status `"in-progress"` räknas som ej slutförda.

Kontrollera även att statistiken fungerar när det inte finns några uppgifter.

---

## 10. Testa applikationen

Uppdatera dina befintliga funktionsanrop i Application-sektionen längst ned i filen.

Alla funktionsanrop ska använda den nya datamodellen.

Skapa minst tre uppgifter med olika prioriteter.

Exempel:

```ts
const firstTask = addTask(
    "Learn TypeScript",
    "high",
    60,
    "Practice TypeScript fundamentals"
);

const secondTask = addTask(
    "Practice CSS",
    "medium",
    45
);

const thirdTask = addTask(
    "Learn Git",
    "low",
    30
);
```

Använd dessa uppgifter för att testa applikationen.

### Testa följande

- Skapa en uppgift.
- Skapa en uppgift utan beskrivning.
- Uppdatera en uppgift.
- Hitta en uppgift med hjälp av dess ID.
- Ändra status till `"todo"`.
- Ändra status till `"in-progress"`.
- Ändra status till `"completed"`.
- Registrera nedlagd tid.
- Ta bort en uppgift.
- Söka efter uppgifter.
- Filtrera efter status.
- Sortera uppgifter.
- Visa statistik.
- Skapa en backup.

Du behöver inte skriva om funktioner som redan fungerar med den nya datamodellen.

### Testa ogiltiga värden

Kontrollera att applikationen hanterar:

- En tom titel.
- En titel som endast innehåller blanksteg.
- En negativ uppskattad tid.
- En uppskattad tid på noll minuter.
- En negativ nedlagd tid.
- Ett ID som inte finns.
- En sökning som inte ger några resultat.
- En tom lista.

### Testa TypeScripts typkontroll

Prova tillfälligt följande funktionsanrop:

```ts
addTask("Invalid priority", "urgent", 30);
```

Prova även:

```ts
updateTaskStatus("some-id", "finished");
```

Kontrollera att TypeScript markerar dessa som fel.

Fundera över varför TypeScript kan upptäcka dessa fel redan innan applikationen körs.

Ta sedan bort de felaktiga funktionsanropen.

---

## 11. Kontrollera kodens struktur

Vi fortsätter att använda samma filstruktur som tidigare.

```text
task-tracker/
├── src/
│   └── main.ts
├── dist/
├── node_modules/
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

Din `main.ts` ska fortfarande vara uppdelad i fyra huvudsakliga sektioner:

```ts
// ========================================
// Types
// ========================================


// ========================================
// Data
// ========================================


// ========================================
// Functions
// ========================================


// ========================================
// Application
// ========================================
```

Tänk på att:

- Använda engelska namn på variabler och funktioner.
- Använda camelCase för variabler och funktioner.
- Använda PascalCase för egna typer och interfaces.
- Ange tydliga parameter- och returtyper.
- Använda `const` när det är möjligt.
- Återanvända befintliga funktioner.
- Undvika duplicerad kod.
- Använda early return när det förbättrar läsbarheten.
- Undvika `any`.
- Inte använda type assertions för att dölja TypeScript-fel.

---

## Frivilliga extrauppgifter

Följande uppgifter är frivilliga.

Gör dem endast om du är färdig med de obligatoriska momenten och din applikation fungerar.

### Extra 1 – Filtrera efter prioritet

Skapa följande funktion:

```ts
function getTasksByPriority(priority: Priority): Task[]
```

Funktionen ska returnera alla uppgifter med den angivna prioriteten.

Exempel:

```ts
displayTasks(getTasksByPriority("high"));
```

---

### Extra 2 – Sortera efter prioritet

Skapa följande funktion:

```ts
function getTasksSortedByPriority(): Task[]
```

Uppgifterna ska sorteras i följande ordning:

1. High
2. Medium
3. Low

Den ursprungliga arrayen får inte förändras.

---

### Extra 3 – Utökad statistik

Utöka `displayStatistics()` så att den visar hur många uppgifter som finns inom varje status.

Exempel:

```text
================================
          STATISTICS
================================

Total tasks: 5

To do: 2
In progress: 1
Completed: 2

Completion rate: 40%

================================
```

Återanvänd dina befintliga funktioner så mycket som möjligt.

---

### Extra 4 – Förfallodatum

Lägg till en valfri egenskap i ditt `Task`-interface:

```ts
dueDate?: string;
```

Anpassa `addTask()` och `updateTask()` så att det går att ange ett förfallodatum.

Visa förfallodatumet i `displayTasks()`.

Om inget förfallodatum finns ska följande text visas:

```text
No due date
```

Använd nullish coalescing för att hantera det saknade värdet.

---

### Extra 5 – Funktionstyper

Skapa en återanvändbar funktionstyp för filtrering av uppgifter:

```ts
type TaskFilter = (task: Task) => boolean;
```

Skapa sedan följande funktion:

```ts
function filterTasks(filter: TaskFilter): Task[]
```

Funktionen ska använda arraymetoden `filter()` och den callback som skickas in som argument.

Exempel på användning:

```ts
const completedTasks = filterTasks(
    (task) => task.status === "completed"
);

const highPriorityTasks = filterTasks(
    (task) => task.priority === "high"
);

displayTasks(completedTasks);

displayTasks(highPriorityTasks);
```

Fundera över hur denna funktion skulle kunna återanvändas för olika typer av filtrering.

---

## Slutkontroll

Kompilera applikationen:

```bash
npm run build
```

Kör applikationen:

```bash
npm start
```

Kontrollera att samtliga obligatoriska funktioner fungerar.

---

## Checklista

- [ ] Jag har skapat typen `Priority`.
- [ ] Jag har skapat typen `TaskStatus`.
- [ ] Jag har ersatt min tidigare Task-typ med ett interface.
- [ ] Jag har uppdaterat valideringen.
- [ ] Jag har uppdaterat `addTask()`.
- [ ] Jag har uppdaterat `updateTask()`.
- [ ] Jag har implementerat `updateTaskStatus()`.
- [ ] Jag har tagit bort de gamla statusfunktionerna.
- [ ] Jag har implementerat `getTasksByStatus()`.
- [ ] Jag har uppdaterat mina befintliga statusfilter.
- [ ] Jag har uppdaterat presentationen av prioritet och status.
- [ ] Jag har använt optional chaining.
- [ ] Jag har använt nullish coalescing.
- [ ] Jag har kontrollerat att statistiken fungerar.
- [ ] Jag har testat giltiga och ogiltiga värden.
- [ ] Mina tidigare funktioner fungerar fortfarande.
- [ ] Projektet kompilerar utan TypeScript-fel.
- [ ] Jag har sparat mina förändringar på GitHub.

---

## Spara ditt arbete

När du är färdig ska du göra en commit och ladda upp dina förändringar till GitHub.

```bash
git add .
git commit -m "refactor: improve task tracker type safety"
git push
```

---

## Reflektionsfrågor

Fundera över följande frågor när du är färdig:

1. Vad är skillnaden mellan en type alias och ett interface?
2. Vad är skillnaden mellan en union type och en literal type?
3. Varför är vår nya typ `Priority` bättre än `number`?
4. Varför använder vi `TaskStatus` istället för `boolean`?
5. Vad innebär type narrowing?
6. Vad är skillnaden mellan `||` och `??`?
7. Varför är `unknown` säkrare än `any`?
8. Varför behöver vi fortfarande validera information trots att vi använder TypeScript?

Du behöver inte lämna in skriftliga svar på frågorna.

---

## Nästa steg

Vi har nu en fungerande applikationslogik med en mer exakt och typsäker datamodell.

Under nästa lektion ska vi börja arbeta med DOM och flytta vår Task Tracker från terminalen till webbläsaren.

Vi kommer att återanvända stora delar av den kod vi redan har skrivit, men istället för att presentera information med `console.log()` ska vi börja skapa och uppdatera HTML-element med TypeScript.