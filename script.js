// Czekaj na załadowanie całej zawartości strony
document.addEventListener("DOMContentLoaded", function() {

    // Znajdź formularz rezerwacji w dokumencie
    const bookingForm = document.getElementById('booking-form');
    
    // Znajdź element do wyświetlania statusu formularza
    const formStatus = document.getElementById('form-status');

    // Dodaj "słuchacza" zdarzeń, który zareaguje na próbę wysłania formularza
    bookingForm.addEventListener('submit', function(event) {
        
        // 1. Zatrzymaj domyślną akcję wysyłania formularza (przeładowanie strony)
        event.preventDefault();

        // 2. Zbierz wartości z wymaganych pól
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;

        // 3. Prosta walidacja (sprawdzenie, czy pola nie są puste)
        if (name === '' || phone === '' || date === '') {
            formStatus.textContent = 'Proszę wypełnić wszystkie wymagane pola.';
            formStatus.style.color = '#ff6600'; // Kolor pomarańczowy (błąd)
            return; // Przerwij dalsze wykonywanie
        }

        // 4. Jeśli walidacja się powiodła (symulacja wysyłki)
        // W prawdziwej aplikacji tutaj nastąpiłoby wysłanie danych (np. przez fetch) na serwer
        
        console.log('Formularz wysłany (symulacja):');
        console.log(`Imię: ${name}`);
        console.log(`Telefon: ${phone}`);
        console.log(`Data: ${date}`);
        
        // 5. Poinformuj użytkownika o sukcesie
        formStatus.textContent = 'Dziękujemy! Skontaktujemy się, aby potwierdzić termin.';
        formStatus.style.color = '#28a745'; // Kolor zielony (sukces)

        // 6. Wyczyść formularz po "wysłaniu"
        bookingForm.reset();

        // Opcjonalnie: schowaj komunikat po kilku sekundach
        setTimeout(() => {
            formStatus.textContent = '';
        }, 5000);
    });

});