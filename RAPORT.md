## Eroarea 1: linkul „Ghid” nu deschide ghidul

- Pași de reproducere și date folosite: deschid `/`, apoi apăs „Ghid” din meniu.
- Rezultat observat: se deschide `/ajutor`, cu mesajul „Pagină inexistentă”.
- Rezultat așteptat: se deschide `/ghid`, cu „Ghid de utilizare”.
- Fișier, componentă și cauză: `src/App.jsx`, componenta `App`. `NavLink` avea `to="/ajutor"`, iar ruta definită este `/ghid`.
- Modificare efectuată: `to="/ajutor"` înlocuit cu `to="/ghid"`.
- Retestare și rezultat: linkul „Ghid” deschide ghidul la `/ghid`.

## Eroarea 2: resetarea nu șterge categoria

- Pași de reproducere și date folosite: scriu „PERMIS”, aleg „Transport”, apăs „Resetează”.
- Rezultat observat: căutarea se golește, dar categoria rămâne selectată.
- Rezultat așteptat: căutare goală, „Toate categoriile”, 6 rezultate.
- Fișier, componentă și cauză: `src/Catalog.jsx`, componenta `Catalog`. `reset()` apela doar `setQuery('')`.
- Modificare efectuată: am adăugat `setCategory('')`.
- Retestare și rezultat: ambele filtre se golesc și apar 6 rezultate.

## Eroarea 3: taxa zero afișată greșit în fișă

- Pași de reproducere și date folosite: deschid fișa „Confirmarea domiciliului”.
- Rezultat observat: pe card apare „Gratuit”, iar în fișă „Nespecificată”.
- Rezultat așteptat: „Gratuit” în ambele locuri.
- Fișier, componentă și cauză: `src/Details.jsx`, componenta `Details`. Condiția `service.fee ? ...` trata 0 ca fals.
- Modificare efectuată: condiția verifică `service.fee === 0`.
- Retestare și rezultat: fișa afișează „Gratuit”; serviciile cu taxă afișează suma în lei.

## Servicii favorite
- Componente create sau modificate: create `Favorites.jsx` și `FavoriteButton.jsx`; modificate `App.jsx` și `Catalog.jsx`. Am reutilizat `ServiceCard`.
- Unde se păstrează starea și cum se actualizează: în `App`, în starea `favorites`. `toggleFavorite(id)` adaugă sau elimină id-ul. Datele ajung la pagini prin props, iar lista se salvează în `localStorage`.
- Teste efectuate și rezultate: am salvat două favorite (contor 2), lista s-a păstrat după reîncărcare, apoi le-am eliminat și a apărut mesajul de listă goală cu link spre catalog.