# Il ritorno di Leonardo – dataviz Radar QN

Dataviz interattive per il pezzo «Il ritorno di Leonardo», nello stile Radar di Quotidiano Nazionale. Pagine HTML statiche pubblicate su GitHub Pages e incorporate nel CMS con un iframe che si adatta in altezza e segue il tema del sito.

Indice con anteprime e snippet: https://antoniodelprete10-cloud.github.io/ritorno-leonardo/

| Dataviz | Indirizzo | Dati | Fonti principali |
|---|---|---|---|
| Il lungo viaggio dalla fatica alla libertà (globo) | https://antoniodelprete10-cloud.github.io/ritorno-leonardo/viaggio/ | data/globo.csv | indicate tappa per tappa nel CSV |
| Le macchine e i diritti. Diecimila anni di intrecci (timeline) | https://antoniodelprete10-cloud.github.io/ritorno-leonardo/timeline/ | data/timeline.csv | le stesse dodici tappe verificate del globo (fonti in data/globo.csv) |
| Dalle 300 ore di fatica alle 3 della mietitrebbia | https://antoniodelprete10-cloud.github.io/ritorno-leonardo/grano/ | data/grano.csv | Usda |
| Da una donna su tre a tre su cinque nel mondo del lavoro | https://antoniodelprete10-cloud.github.io/ritorno-leonardo/donne-lavoro/ | data/donne-lavoro.csv, data/donne-svolte.csv | Bureau of Labor Statistics |
| Chi nasce ricco ha dieci volte più probabilità di diventare inventore | https://antoniodelprete10-cloud.github.io/ritorno-leonardo/einstein-perduti/ | data/inventori.csv | Bell, Chetty e altri, QJE 2019 |
| Da soli con l'IA si lavora come in coppia | https://antoniodelprete10-cloud.github.io/ritorno-leonardo/collega-ia/ | data/collega-ia.csv | Dell'Acqua e altri, Organization Science |

## Aggiornare
I CSV in `data/` usano il punto e virgola come separatore e la virgola decimale (UTF-8). Per aggiornare un grafico basta modificare il CSV.

## Incorporare nel CMS
Per ogni dataviz si incolla l'iframe seguito dallo script di `assets/embed.min.js` (con `ACCOUNT` sostituito da `antoniodelprete10-cloud`), sempre inline. Gli snippet pronti sono nell'indice.

Elaborazione Radar – QN
