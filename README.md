
# Forum – aplikacja dyskusyjna

## 1. Opis projektu

Forum to aplikacja internetowa umożliwiająca użytkownikom przeglądanie, tworzenie i komentowanie dyskusji. Użytkownicy mogą zakładać konta, zarządzać własnymi postami i komentarzami oraz przeglądać swój profil.

## 2. Funkcje aplikacji

- Rejestracja i logowanie użytkowników.
- Wylogowywanie.
- Wyświetlanie listy dyskusji.
- Wyszukiwanie postów po tytule i treści.
- Wyświetlanie szczegółów posta.
- Tworzenie własnych postów.
- Usuwanie własnych postów z poziomu szczegółów posta lub profilu.
- Dodawanie i usuwanie własnych komentarzy.
- Wyświetlanie profilu użytkownika.
- Wyświetlanie postów i komentarzy użytkownika na profilu.
- Tryb jasny i ciemny.
- Zapisywanie danych w localStorage.
- Pobieranie przykładowych danych z API JSONPlaceholder.

## 3. Instalacja i uruchomienie

### Wymagania

- Node.js
- npm
- Edytor kodu

Node.js można pobrać ze strony: https://nodejs.org/


### Krok 1 – pobranie projektu

Projekt można pobrać na dwa sposoby:

**Sposób 1 – pobranie ZIP**

1. Wejdź na stronę repozytorium GitHub.
2. Kliknij przycisk `Code`.
3. Wybierz `Download ZIP`.
4. Rozpakuj pobrane archiwum na komputerze.

**Sposób 2 – użycie Git**

Jeżeli masz zainstalowany Git, otwórz terminal i wpisz:

```bash
git clone https://github.com/Kamfloq/Forum
```

Polecenie pobierze całe repozytorium na komputer.

Jeżeli projekt został już wcześniej sklonowany i chcesz pobrać najnowsze zmiany, przejdź w terminalu do folderu projektu i wpisz:

```bash
git pull
```

### Krok 2 – otwarcie projektu

Otwórz folder projektu w wybranym edytorze kodu.

### Krok 3 – uruchomienie terminala

Otwórz terminal w głównym folderze projektu, w którym znajduje się plik package.json.

### Krok 4 – instalacja bibliotek

Wpisz polecenie:

```bash
npm install
```

Polecenie automatycznie pobierze wszystkie biblioteki wymienione w package.json oraz ich zależności.

### Krok 5 – uruchomienie aplikacji

Wpisz:

```bash
npm run dev
```

Po uruchomieniu Vite wyświetli adres lokalnej strony, zazwyczaj:

http://localhost:5173/

Otwórz ten adres w przeglądarce.

### Krok 6 – zatrzymanie aplikacji

Aby zatrzymać serwer, naciśnij Ctrl + C w terminalu.

## 4. Konfiguracja

Aplikacja nie wymaga dodatkowej konfiguracji ani kluczy API.

Do pobierania przykładowych postów, użytkowników i komentarzy wykorzystywane jest publiczne API JSONPlaceholder:

https://jsonplaceholder.typicode.com/

Konta użytkowników, własne posty, komentarze i ustawienia są przechowywane lokalnie w przeglądarce za pomocą localStorage.

## 5. Zrzuty ekranu

### Strona główna

![Strona główna](./screenshots/main.png)

Lista dyskusji i wyszukiwarka.

### Rejestracja

![Szczegóły posta](./screenshots/register.png)

Formularz rejestracyjny.

## 6. Struktura folderów

```text
aplikacjaforum/
├── public/
├── src/
│   ├── components/
│   │   ├── Comment.jsx
│   │   ├── Navbar.jsx
│   │   ├── PostCard.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── CreatePost.jsx
│   │   ├── PostDetails.jsx
│   │   └── Profile.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── Main.jsx
│   └── index.css
├── screenshots/
├── index.html
├── package.json
└── README.md
```

## 7. Wykorzystane biblioteki i technologie

### Biblioteki

- **React** – tworzenie interfejsu aplikacji za pomocą komponentów i zarządzanie stanem.
- **React DOM** – renderowanie komponentów React w przeglądarce.
- **React Router DOM** – obsługa nawigacji między podstronami i zabezpieczanie wybranych tras.
- **Vite** – uruchamianie projektu i tworzenie wersji produkcyjnej.
- **@vitejs/plugin-react** – dodatek umożliwiający obsługę React w Vite.
- **oxlint** – sprawdzanie kodu pod kątem błędów.
- **@types/react** – definicje typów dla React.
- **@types/react-dom** – definicje typów dla React DOM.

### Pozostałe technologie

- **JavaScript** – główny język programowania.
- **JSX** – składnia umożliwiająca zapisywanie interfejsu w komponentach React.
- **CSS** – stylowanie aplikacji.
- **localStorage** – lokalne przechowywanie danych w przeglądarce.
- **JSONPlaceholder** – publiczne API dostarczające przykładowe dane.

Wszystkie wymagane biblioteki można zainstalować poleceniem:

```bash
npm install
```

## 8. Najważniejsze funkcje zdefiniowane w kodzie

### App.jsx

- **toggleDarkMode()** – zmienia tryb jasny i ciemny.
- **register(username, email, password)** – rejestruje nowego użytkownika. Sprawdza, czy podany adres e-mail nie jest już zajęty, zapisuje konto w localStorage i ustawia użytkownika jako zalogowanego.
- **login(email, password)** – sprawdza poprawność adresu e-mail i hasła. W przypadku powodzenia ustawia użytkownika jako zalogowanego.
- **logout()** – wylogowuje użytkownika i usuwa zapis aktualnej sesji z localStorage.
- **addPost(title, body)** – tworzy post przypisany do zalogowanego użytkownika.
- **deletePost(postId)** – usuwa post należący do zalogowanego użytkownika.
- **addComment(postId, body)** – dodaje komentarz do wybranego posta.
- **deleteComment(commentId)** – usuwa komentarz należący do zalogowanego użytkownika.

### Home.jsx

- **fetchData()** – pobiera przykładowe posty i użytkowników z API JSONPlaceholder. Przygotowuje dane i zapisuje je w stanie komponentu.

### PostDetails.jsx

- **fetchData()** – pobiera szczegóły posta, dane autora i komentarze. Najpierw sprawdza, czy post istnieje lokalnie. Jeśli tak, korzysta z danych zapisanych w aplikacji.

### CreatePost.jsx

- **handleSubmit(event)** – obsługuje wysłanie formularza tworzenia posta. Sprawdza, czy tytuł i treść nie są puste, a następnie wywołuje addPost().

### Login.jsx

- **handleSubmit(event)** – obsługuje formularz logowania. Wywołuje login() i sprawdza, czy logowanie zakończyło się powodzeniem.

### Register.jsx

- **handleSubmit(event)** – obsługuje formularz rejestracji. Sprawdza wypełnienie pól i wywołuje register().

### Profile.jsx

- **deletePost()** – wywołuje funkcję usuwania wybranego posta użytkownika.
- **deleteComment()** – wywołuje funkcję usuwania wybranego komentarza użytkownika.

### Parametr event w funkcjach handleSubmit()

Parametr event to obiekt zdarzenia przekazywany automatycznie przez React w momencie wysłania formularza.

Pozwala on między innymi kontrolować domyślne zachowanie przeglądarki.

W projekcie wykorzystywana jest metoda:

```jsx
event.preventDefault();
```

Zapobiega ona domyślnemu przeładowaniu strony po wysłaniu formularza.

Przykład:

```jsx
function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !body.trim()) {
        setError("Please fill in all fields.");
        return;
    }

    addPost(title, body);
}
```
## 9. Schemat komponentów

```text
Main.jsx
└── App.jsx
    ├── Navbar.jsx
    └── Outlet
        ├── Home.jsx
        │   └── PostCard.jsx
        ├── Login.jsx
        ├── Register.jsx
        ├── ProtectedRoute.jsx
        │   ├── CreatePost.jsx
        │   └── Profile.jsx
        └── PostDetails.jsx
            └── Comment.jsx
```

## 10. Opis najważniejszych komponentów

### App.jsx

Główny komponent aplikacji. Zarządza stanem użytkownika, postami, komentarzami i trybem kolorystycznym. Przekazuje dane i funkcje do podstron za pomocą Outlet context.

### Navbar.jsx

Wyświetla pasek nawigacyjny. Umożliwia przechodzenie na stronę główną, otwieranie profilu, tworzenie postów oraz logowanie i wylogowywanie.

Przykład użycia:

```jsx
<Navbar
    darkMode={darkMode}
    toggleDarkMode={toggleDarkMode}
    currentUser={currentUser}
    logout={logout}
/>
```

### Home.jsx

Wyświetla listę dyskusji pobranych z API oraz postów utworzonych przez użytkowników. Zawiera wyszukiwarkę.

### PostCard.jsx

Wyświetla pojedynczy post na stronie głównej i umożliwia przejście do jego szczegółów.

Przykład użycia:

```jsx
<PostCard
    key={post.id}
    post={post}
    user={user}
/>
```

### PostDetails.jsx

Wyświetla szczegóły wybranego posta, jego autora i komentarze. Umożliwia dodawanie komentarzy oraz usuwanie własnego posta.

### Comment.jsx

Wyświetla pojedynczy komentarz. Jest wykorzystywany wielokrotnie do prezentowania listy komentarzy.

### Profile.jsx

Wyświetla informacje o zalogowanym użytkowniku, jego posty i komentarze. Umożliwia zarządzanie własnymi postami i komentarzami.

### ProtectedRoute.jsx

Chroni wybrane podstrony przed dostępem niezalogowanych użytkowników. W przypadku braku zalogowanego użytkownika przekierowuje na stronę logowania.

### Login.jsx i Register.jsx

Odpowiadają za formularze logowania i rejestracji. Sprawdzają wprowadzone dane i wyświetlają komunikaty o błędach.

### CreatePost.jsx

Zawiera formularz umożliwiający utworzenie nowej dyskusji.

## 11. Najtrudniejsze elementy projektu

Jednym z trudniejszych elementów było zarządzanie danymi użytkowników, postami i komentarzami. Rozwiązałem ten problem za pomocą hooka useState oraz localStorage, dzięki czemu dane utworzone przez użytkowników nie znikają po odświeżeniu strony.

Kolejnym wyzwaniem było sprawdzanie, czy użytkownik może usunąć dany post lub komentarz. Rozwiązałem to poprzez porównywanie identyfikatora zalogowanego użytkownika z identyfikatorem autora posta lub komentarza.

Trudność sprawiało również połączenie danych pobieranych z zewnętrznego API z danymi tworzonymi lokalnie. Wykorzystałem do tego metody tablicowe takie jak map(), filter() i find().

## 12. Znane błędy i ograniczenia

- Dane użytkowników, postów i komentarzy są przechowywane lokalnie w localStorage, więc nie są współdzielone pomiędzy różnymi urządzeniami.
- Hasła są przechowywane lokalnie bez szyfrowania. Aplikacja nie jest przeznaczona do prawdziwego uwierzytelniania użytkowników.
- Posty i komentarze pobierane z JSONPlaceholder są przykładowymi danymi i nie są zapisywane na stałe.
- Działanie API zależy od połączenia internetowego i dostępności serwisu.
- Aplikacja nie posiada własnego backendu ani bazy danych.

## 13. Możliwości rozwoju

W przyszłości chciałbym:

- Dodać backend i bazę danych.
- Zaimplementować bezpieczne logowanie i przechowywanie haseł.
- Dodać możliwość edytowania postów i komentarzy.
- Dodać zdjęcia profilowe.
- Dodać system polubień postów.
- Dodać sortowanie dyskusji według daty i popularności.
- Dodać powiadomienia o nowych komentarzach.
