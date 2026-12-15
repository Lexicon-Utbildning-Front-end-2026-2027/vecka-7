# Task Tracker – Dag 8: DOM-events och interaktivitet

## Introduktion

Under dagens lektion har vi arbetat med DOM-events och gjort vår Task Tracker interaktiv.

Vi har lärt oss att reagera på användarens handlingar, förändra applikationens data och uppdatera gränssnittet.

Under eftermiddagens övning ska ni fortsätta arbeta med den funktionalitet vi har byggt tillsammans.

Fokusera på att förstå koden och kontrollera att allting fungerar innan ni går vidare till extrauppgifterna.

## Lärandemål

Efter övningen ska du kunna:

- Registrera event listeners med `addEventListener()`.
- Använda `click`, `input` och `change`.
- Hantera events på dynamiskt skapade element.
- Koppla användarinteraktioner till applikationslogik.
- Uppdatera applikationens data.
- Rendera om gränssnittet.
- Kombinera sökning och filtrering.

---

## 1. Förberedelser

Fortsätt arbeta i ditt befintliga Task Tracker-projekt.

Starta TypeScript i watch mode:

```bash
npm run watch
```

Starta därefter Live Server och öppna applikationen i webbläsaren.

Kontrollera att funktionaliteten från gårdagens övning fungerar innan du fortsätter.

Du behöver inte installera några nya paket.

---

## 2. Ta bort uppgifter

Varje uppgiftskort ska ha en Delete-knapp.

När användaren klickar på knappen ska:

1. Rätt uppgift tas bort från arrayen.
2. Uppgiftslistan uppdateras.
3. Statistiken uppdateras.
4. Progress bar uppdateras.

Använd våra befintliga funktioner:

- `removeTask()`
- `renderApp()`

### Testa

- Ta bort en uppgift.
- Ta bort flera uppgifter.
- Ta bort samtliga uppgifter.
- Kontrollera att rätt uppgifter försvinner.
- Kontrollera att statistiken uppdateras.

När samtliga uppgifter har tagits bort ska applikationen visa sitt empty state.

---

## 3. Ändra status

Varje uppgiftskort ska innehålla ett select-element där användaren kan ändra uppgiftens status.

Följande alternativ ska finnas:

- To do
- In progress
- Completed

Uppgiftens aktuella status ska vara vald när kortet renderas.

När användaren ändrar status ska:

1. Värdet från select-elementet kontrolleras.
2. Uppgiftens status uppdateras.
3. Applikationen renderas om.

Använd våra befintliga funktioner:

- `updateTaskStatus()`
- `getStatusLabel()`
- `renderApp()`

### Testa

- Ändra en uppgift från To do till In progress.
- Ändra en uppgift till Completed.
- Ändra en slutförd uppgift tillbaka till To do.
- Kontrollera att statusmarkeringen uppdateras.
- Kontrollera att statistiken och progress bar uppdateras.

---

## 4. Sökning

Det befintliga sökfältet ska vara aktivt och fungera.

När användaren skriver i sökfältet ska uppgiftslistan uppdateras direkt.

Sökningen ska:

- Söka efter uppgiftens titel.
- Fungera oberoende av stora och små bokstäver.
- Visa samtliga uppgifter när sökfältet är tomt.
- Uppdatera antalet synliga uppgifter.

Använd `input`-eventet och vår befintliga funktion `searchTasks()`.

### Testa

Sök exempelvis efter:

```text
Learn
learn
CSS
Python
```

Kontrollera även att samtliga uppgifter visas igen när sökfältet töms.

---

## 5. Filtrering efter status

Aktivera det befintliga statusfiltret.

Användaren ska kunna välja mellan:

- All statuses
- To do
- In progress
- Completed

När användaren väljer ett alternativ ska uppgiftslistan uppdateras.

Använd `change`-eventet.

Kontrollera att sökning och statusfiltrering fungerar tillsammans.

### Exempel

Om användaren söker efter `Learn` och samtidigt väljer `Completed` ska endast slutförda uppgifter vars titel innehåller `Learn` visas.

---

## 6. Filtrering efter prioritet

Nu ska du själv implementera prioritetsfiltret enligt samma princip som vi använde för statusfiltret under lektionen.

Det finns redan ett select-element i HTML-filen med följande ID:

```text
priority-filter
```

Användaren ska kunna välja mellan:

- All priorities
- Low
- Medium
- High

### Steg 1 – Hitta elementet

Hitta select-elementet med hjälp av `document.querySelector()`.

Använd rätt DOM-typ.

### Steg 2 – Registrera en event listener

Utöka funktionen `initializeEvents()` så att:

- Prioritetsfiltret aktiveras.
- Ett `change`-event registreras.
- Applikationen renderas om när användaren väljer en prioritet.

### Steg 3 – Utöka filtreringen

Utöka funktionen `getVisibleTasks()` så att den även tar hänsyn till den valda prioriteten.

Om användaren har valt `all` ska ingen ytterligare filtrering efter prioritet ske.

Använd array-metoden `filter()`.

### Tips

Titta på hur vi implementerade statusfiltret under lektionen.

Du behöver inte skapa en helt ny lösning. Återanvänd samma princip.

---

## 7. Kombinera sökning och filtrering

Sökfältet, statusfiltret och prioritetsfiltret ska fungera tillsammans.

Samtliga aktiva filter ska påverka vilka uppgifter som visas.

### Exempel

Användaren väljer:

| Inställning | Värde |
|---|---|
| Search | Learn |
| Status | Completed |
| Priority | High |

Endast uppgifter som uppfyller samtliga villkor ska visas.

Kontrollera även att sökning och filtrering behålls när användaren:

- Tar bort en uppgift.
- Ändrar status på en uppgift.

Den ursprungliga arrayen ska inte förändras av sökning eller filtrering.

---

## 8. Statistik och empty state

Kontrollera att funktionaliteten från gårdagens övning fortfarande fungerar.

### Statistik

Den övergripande statistiken ska alltid baseras på samtliga uppgifter i applikationen.

Den ska inte påverkas av sökning eller filtrering.

Statistiken ska däremot uppdateras när en uppgift tas bort eller ändrar status.

### Antal synliga uppgifter

Antalet uppgifter ovanför uppgiftslistan ska baseras på de uppgifter som faktiskt visas.

Exempel:

```text
4 tasks
2 tasks
1 task
0 tasks
```

### Empty state

Om inga uppgifter matchar användarens sökning eller filtrering ska ett empty state-meddelande visas.

När det finns uppgifter att visa ska meddelandet döljas.

---

## 9. Kodstruktur

Fortsätt arbeta i `src/main.ts`.

Vi delar ännu inte upp koden i flera filer.

Strukturera koden i följande sektioner:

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
// Event handling
// ========================================

// ========================================
// Application
// ========================================
```

Tänk på att:

- Återanvända befintliga funktioner.
- Använda tydliga variabel- och funktionsnamn.
- Använda rätt TypeScript-typer.
- Kontrollera att DOM-element finns innan du använder dem.
- Undvika `any`.
- Undvika onödig duplicering av kod.
- Förändra applikationens data innan du renderar om gränssnittet.
- Ta bort tillfällig demonstrationskod.

Funktionen `initializeEvents()` ska endast anropas en gång när applikationen startar.

---

## 10. Frivilliga extrauppgifter

Följande uppgifter är frivilliga.

Börja inte med extrauppgifterna förrän den obligatoriska funktionaliteten fungerar.

### Extrauppgift 1 – Sortera efter titel

Aktivera det befintliga sorteringsfältet med ID `sort-order`.

Användaren ska kunna välja mellan:

- Default
- Title

När användaren väljer Title ska de synliga uppgifterna sorteras alfabetiskt efter titel.

Använd gärna `toSorted()` för att undvika att förändra den ursprungliga arrayen.

Sorteringen ska fungera tillsammans med sökning och filtrering.

### Extrauppgift 2 – Sortera efter prioritet

Utöka sorteringsfunktionen så att användaren även kan sortera efter prioritet.

Uppgifterna ska visas i följande ordning:

1. High
2. Medium
3. Low

Sorteringen ska inte förändra den ursprungliga arrayen.

### Extrauppgift 3 – Återställ sökning och filter

Lägg till en knapp med texten `Reset filters`.

När användaren klickar på knappen ska:

- Sökfältet tömmas.
- Statusfiltret återställas.
- Prioritetsfiltret återställas.
- Sorteringen återställas, om den är implementerad.
- Applikationen renderas om.

### Extrauppgift 4 – Bekräfta borttagning

Innan en uppgift tas bort ska användaren få möjlighet att bekräfta borttagningen.

Du kan använda webbläsarens inbyggda `confirm()`.

Om användaren avbryter ska uppgiften inte tas bort.

### Extrauppgift 5 – Förbättra empty state

Visa olika meddelanden beroende på varför uppgiftslistan är tom.

Om det inte finns några uppgifter i applikationen:

```text
No tasks available.
```

Om det finns uppgifter, men inga matchar sökningen eller filtreringen:

```text
No tasks match your search or filters.
```

### Extrauppgift 6 – Registrera spenderad tid

Lägg till en knapp på varje uppgiftskort med texten:

```text
+15 min
```

När användaren klickar på knappen ska uppgiftens spenderade tid öka med 15 minuter.

Använd vår befintliga funktion `addSpentTime()`.

Kontrollera att återstående tid och eventuell överskriden tid uppdateras korrekt.

---

## 11. Avgränsningar

Vi ska ännu inte implementera:

- Formulär för att skapa uppgifter.
- Redigering av uppgifter.
- LocalStorage.
- API-anrop.
- Moduluppdelning.

Knappen New task ska fortfarande vara inaktiverad.

Sorteringsfältet ska också vara inaktiverat om du inte har implementerat sortering.

Vi kommer att arbeta vidare med dessa områden under kommande lektioner.

---

## 12. Checklista

Kontrollera följande innan du avslutar dagens övning.

### Funktionalitet

- [ ] Det går att ta bort uppgifter.
- [ ] Det går att ändra status.
- [ ] Sökfältet fungerar.
- [ ] Statusfiltret fungerar.
- [ ] Prioritetsfiltret fungerar.
- [ ] Sökning och filtrering fungerar tillsammans.
- [ ] Aktiva filter behålls när data förändras.
- [ ] Antalet synliga uppgifter visas korrekt.
- [ ] Statistiken uppdateras korrekt.
- [ ] Progress bar uppdateras korrekt.
- [ ] Empty state visas när det inte finns några uppgifter att visa.
- [ ] Inga duplicerade uppgiftskort skapas vid omrendering.

### Kodkvalitet

- [ ] Jag använder TypeScript-typer.
- [ ] Jag kontrollerar att DOM-element finns.
- [ ] Jag återanvänder befintliga funktioner.
- [ ] Jag har tagit bort tillfällig demonstrationskod.
- [ ] Jag har inga TypeScript-fel.
- [ ] Jag har inga fel i webbläsarens Console.

---

## 13. Versionshantering

Kontrollera att projektet inte innehåller några TypeScript-fel:

```bash
npm run typecheck
```

Kontrollera sedan vilka filer som har förändrats:

```bash
git status
```

Spara dagens arbete i Git:

```bash
git add .
git commit -m "feat: add task interactions and filtering"
git push
```

---

## 14. Reflektion

Fundera över följande frågor:

1. Vad är skillnaden mellan ett event och en event listener?
2. Varför använder vi `input` för sökfältet och `change` för våra select-element?
3. Varför behöver vi anropa `renderApp()` när en uppgift har tagits bort?
4. Varför ska sökning och filtrering inte förändra vår ursprungliga array?
5. Vad är skillnaden mellan antalet synliga uppgifter och det totala antalet uppgifter?

Försök att förklara svaren med egna ord.

---

## Nästa lektion

Under nästa lektion kommer vi att arbeta med formulär och validering.

Då ska vi göra det möjligt för användaren att skapa nya uppgifter och redigera befintliga uppgifter direkt i webbläsaren.