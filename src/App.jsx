import './App.css'

function App() {
  return (
    <div className="something">
      <h1>Połowiczny czas rozpadu (t1/2)</h1>
    <p>Połowiczny czas rozpadu (<strong>t1/2</strong>) to określony i mierzalny czas, po którym liczba jąder promieniotwórczych w zamkniętej próbce spada do połowy wartości początkowej; jest to wielkość charakterystyczna dla danego izotopu i nie zależy od warunków zewnętrznych takich jak temperatura czy ciśnienie.</p>

    <h2>Losowość pojedynczych rozpadów i wykładniczy spadek</h2>
    <p>Proces rozpadu jest przypadkowy dla pojedynczych jąder, ale dla dużej liczby jąder daje przewidywalny wykładniczy spadek opisany wzorem:</p>
    <p><code>N(t) = N0·e<sup>−λt</sup></code></p>
    <p>gdzie <strong>N0</strong> to liczba początkowa, <strong>N(t)</strong> to liczba jąder w chwili t, a <strong>λ</strong> to stała rozpadu.</p>

    <h2>Powiązanie λ i t1/2</h2>
    <p>Stała rozpadu <strong>λ</strong> i połowiczny czas <strong>t1/2</strong> są powiązane wzorem:</p>
    <p><code>t1/2 = ln(2) / λ</code></p>

    <h2>Prawdopodobieństwo rozpadu</h2>
    <p>Prawdopodobieństwo rozpadu pojedynczego jądra w jednostce czasu jest stałe i niezależne od "wieku" jądra — jądro nie „starzeje się” w sensie zwiększenia skłonności do rozpadu.</p>

    <h2>Aktywność próbki</h2>
    <p>Aktywność <strong>A(t)</strong> definiuje liczbę rozpadów na jednostkę czasu i wynosi:</p>
    <p><code>A(t) = λ·N(t)</code></p>
    <p>Aktywność mierzy się w bekerelach (<strong>Bq</strong>), gdzie 1 Bq = 1 rozpad/s.</p>

    <h2>Zakres t1/2 i przykłady</h2>
    <p>Różne izotopy mają bardzo rozmaite <strong>t1/2</strong> — od mikrosekund do miliardów lat. Przykłady:</p>
    <ul>
      <li><strong>Węgiel-14:</strong> t1/2 ≈ 5730 lat — datowanie organicznych próbek.</li>
      <li><strong>Uran-238:</strong> t1/2 ≈ 4,5×10<sup>9</sup> lat — datowanie geologiczne i kontekst paliw jądrowych.</li>
    </ul>

    <h2>Wyprowadzenie równania rozpadu</h2>
    <p>Przyjmując, że ubytek jąder w krótkim przedziale czasu dt jest proporcjonalny do aktualnej liczby jąder:</p>
    <p><code>dN = −λ·N·dt</code></p>
    <p>po całkowaniu otrzymujemy <code>N(t) = N0·e<sup>−λt</sup></code>.</p>

    <h2>Pomiar t1/2 i aktywności</h2>
    <p>Pomiar wymaga długich serii pomiarów, detektorów promieniowania (np. liczniki Geigera–Müllera, detektory scyntylacyjne, półprzewodnikowe), kalibracji sprzętu oraz uwzględnienia tła promieniowania i niepewności statystycznych.</p>

    <h2>Datowanie radiometryczne</h2>
    <p>Datowanie wykorzystuje proporcję izotopu rodzicielskiego do produktów rozpadu lub absolutną aktywność; dokładność zależy od znajomości początkowych warunków, zamkniętego układu oraz błędów systematycznych i losowych.</p>

    <h2>Zastosowania praktyczne</h2>
    <ul>
      <li>Datowanie archeologiczne i geologiczne</li>
      <li>Dobór izotopów i planowanie dawek w medycynie nuklearnej (diagnostyka i terapia)</li>
      <li>Kontrola jakości i monitorowanie środowiska</li>
      <li>Zarządzanie odpadami radioaktywnymi i oceny bezpieczeństwa radiacyjnego</li>
    </ul>
    </div>
  )
}

export default App
